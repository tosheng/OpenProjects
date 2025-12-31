/**
 * 项目服务 - 处理项目列表的获取和排序
 */

import { readdirSync } from "fs";
import { join, relative } from "path";
import { getPreferenceValues } from "@raycast/api";
import { Project, Preferences } from "../types";
import { readRecentProjects } from "./storageService";
import { getLastModified } from "./fileService";
import { getGitBranch } from "./gitService";
import { isProjectDirectory } from "./projectDetector";

/**
 * 自动获取第一层目录作为分类目录
 */
function getFirstLevelDirectories(baseDir: string): string[] {
  try {
    const entries = readdirSync(baseDir, { withFileTypes: true });
    return entries
      .filter((entry: { isDirectory: () => boolean; name: string }) => entry.isDirectory() && !entry.name.startsWith("."))
      .map((entry: { name: string }) => entry.name);
  } catch {
    return [];
  }
}

/**
 * 获取所有项目列表（递归，方案三：混合方案）
 */
export function getAllProjects(): Project[] {
  try {
    const preferences = getPreferenceValues<Preferences>();
    const baseDir = preferences.projectDirectory;
    const recent = readRecentProjects();
    const maxDepth = parseInt(preferences.maxDepth?.toString() || "3", 10);
    
    // 如果未配置分类目录，自动获取第一层目录
    let categoryDirs: string[] = [];
    if (preferences.categoryDirs && preferences.categoryDirs.trim()) {
      categoryDirs = preferences.categoryDirs
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
    }
    
    // 如果分类目录为空，自动获取第一层目录
    if (categoryDirs.length === 0) {
      categoryDirs = getFirstLevelDirectories(baseDir);
    }

    const projects: Project[] = [];

    /**
     * 递归遍历目录
     */
    function traverse(currentPath: string, depth: number, category?: string): void {
      if (depth > maxDepth) return;

      try {
        const entries = readdirSync(currentPath, { withFileTypes: true });

        for (const entry of entries) {
          // 跳过隐藏目录和系统目录
          if (!entry.isDirectory() || entry.name.startsWith(".")) continue;

          const entryPath = join(currentPath, entry.name);
          const isCategory = categoryDirs.includes(entry.name);
          const isProject = isProjectDirectory(entryPath);

          if (isProject) {
            // 识别为项目
            const relativePath = relative(baseDir, entryPath);
            const pathParts = relativePath.split("/");
            const projectCategory = category || (pathParts.length > 1 ? pathParts[0] : undefined);
            const displayPath = projectCategory ? `${projectCategory}/${entry.name}` : entry.name;

            const project: Project = {
              name: entry.name,
              path: entryPath,
              isRecent: recent.includes(entry.name),
              category: projectCategory,
              displayPath: displayPath,
            };

            // 获取项目详细信息（如果启用）
            if (preferences.showLastModified) {
              project.lastModified = getLastModified(entryPath);
            }

            if (preferences.showGitBranch) {
              project.gitBranch = getGitBranch(entryPath);
            }

            projects.push(project);
          } else if (isCategory || depth === 0) {
            // 分类目录或第一层，继续递归
            const newCategory = category || entry.name;
            traverse(entryPath, depth + 1, newCategory);
          }
          // 其他情况跳过（不是项目也不是分类目录）
        }
      } catch (error) {
        // 忽略无法访问的目录
        console.error(`Error reading directory ${currentPath}:`, error);
      }
    }

    // 开始遍历
    traverse(baseDir, 0);

    // 排序：最近的项目在前，然后按分类和名称排序
    projects.sort((a, b) => {
      const aIndex = recent.indexOf(a.name);
      const bIndex = recent.indexOf(b.name);

      // 最近使用的项目优先
      if (aIndex !== -1 && bIndex !== -1) {
        return aIndex - bIndex;
      }
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;

      // 按分类排序
      if (a.category !== b.category) {
        if (!a.category) return 1;
        if (!b.category) return -1;
        return a.category.localeCompare(b.category);
      }

      // 最后按名称排序
      return a.name.localeCompare(b.name);
    });

    return projects;
  } catch (error) {
    console.error("Error reading projects:", error);
    return [];
  }
}

/**
 * 计算搜索相关性分数
 */
function calculateRelevanceScore(project: Project, searchText: string): number {
  const nameLower = project.name.toLowerCase();
  const categoryLower = project.category?.toLowerCase() || "";
  const displayPathLower = project.displayPath?.toLowerCase() || "";
  const searchLower = searchText.toLowerCase();

  // 项目名完全匹配
  if (nameLower === searchLower) return 100;

  // 项目名开头匹配
  if (nameLower.startsWith(searchLower)) return 80;

  // 项目名包含匹配
  if (nameLower.includes(searchLower)) return 60;

  // 分类名匹配（加分）
  let categoryScore = 0;
  if (categoryLower && categoryLower.includes(searchLower)) {
    categoryScore = 50;
  }

  // 显示路径匹配
  if (displayPathLower && displayPathLower.includes(searchLower)) {
    categoryScore = Math.max(categoryScore, 40);
  }

  // 首字母匹配（如 "ra" 匹配 "react-app"）
  const nameWords = nameLower.split(/[-_\s]/);
  const searchChars = searchLower.split("");
  let matchCount = 0;
  let searchIndex = 0;

  for (const word of nameWords) {
    if (searchIndex < searchChars.length && word.startsWith(searchChars[searchIndex])) {
      matchCount++;
      searchIndex++;
    }
  }

  if (matchCount === searchChars.length) {
    return Math.max(40, categoryScore);
  }

  // 字符包含（模糊匹配）
  let charIndex = 0;
  for (let i = 0; i < nameLower.length && charIndex < searchLower.length; i++) {
    if (nameLower[i] === searchLower[charIndex]) {
      charIndex++;
    }
  }

  if (charIndex === searchLower.length) {
    return Math.max(20, categoryScore);
  }

  // 如果只有分类匹配，返回分类分数
  return categoryScore;
}

/**
 * 过滤项目列表（智能搜索）
 */
export function filterProjects(projects: Project[], searchText: string): Project[] {
  if (!searchText.trim()) {
    return projects;
  }

  const searchLower = searchText.toLowerCase();

  // 计算相关性并过滤
  const projectsWithScore = projects
    .map((project) => ({
      project,
      score: calculateRelevanceScore(project, searchText),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => {
      // 先按相关性排序
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      // 再按最近使用排序
      if (a.project.isRecent !== b.project.isRecent) {
        return a.project.isRecent ? -1 : 1;
      }
      // 最后按名称排序
      return a.project.name.localeCompare(b.project.name);
    });

  return projectsWithScore.map((item) => item.project);
}
