/**
 * 项目相关的自定义 Hook
 */

import { useState, useEffect, useCallback } from "react";
import { showToast, Toast, closeMainWindow } from "@raycast/api";
import { Project } from "../types";
import { getAllProjects, filterProjects } from "../services/projectService";
import { writeRecentProject } from "../services/storageService";
import { openProjectWithEditor } from "../services/appService";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadProjects() {
      try {
        const allProjects = getAllProjects();
        setProjects(allProjects);
      } catch (error) {
        await showToast({
          style: Toast.Style.Failure,
          title: "加载项目失败",
          message: error instanceof Error ? error.message : "未知错误",
        });
      } finally {
        setIsLoading(false);
      }
    }
    loadProjects();
  }, []);

  const getFilteredProjects = useCallback(
    (searchText: string) => {
      return filterProjects(projects, searchText);
    },
    [projects]
  );

  const handleOpenProject = async (project: Project) => {
    try {
      writeRecentProject(project.name);
      const editorName = openProjectWithEditor(project.path);

      // 更新本地状态，将项目移到最近列表
      setProjects((prev) => {
        const updated = prev.map((p) => (p.name === project.name ? { ...p, isRecent: true } : p));
        const projectIndex = updated.findIndex((p) => p.name === project.name);
        if (projectIndex > 0) {
          const [project] = updated.splice(projectIndex, 1);
          updated.unshift(project);
        }
        return updated;
      });

      await showToast({
        style: Toast.Style.Success,
        title: "项目已打开",
        message: `已在 ${editorName} 中打开 ${project.name}`,
      });
      
      // 成功打开后关闭 Raycast 窗口
      await closeMainWindow();
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "打开项目失败",
        message: error instanceof Error ? error.message : "未知错误",
      });
      // 失败时不关闭面板，让用户看到错误信息
    }
  };

  return {
    projects,
    isLoading,
    getFilteredProjects,
    handleOpenProject,
  };
}
