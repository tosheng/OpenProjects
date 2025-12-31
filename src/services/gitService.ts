/**
 * Git 服务 - 处理 Git 相关信息
 */

import { execSync } from "child_process";
import { existsSync } from "fs";
import { join } from "path";

/**
 * 检查目录是否是 Git 仓库
 */
export function isGitRepository(projectPath: string): boolean {
  return existsSync(join(projectPath, ".git"));
}

/**
 * 获取 Git 当前分支
 */
export function getGitBranch(projectPath: string): string | undefined {
  try {
    if (!isGitRepository(projectPath)) {
      return undefined;
    }
    const branch = execSync("git rev-parse --abbrev-ref HEAD", {
      cwd: projectPath,
      stdio: "pipe",
    })
      .toString()
      .trim();
    return branch || undefined;
  } catch {
    return undefined;
  }
}

/**
 * 获取 Git 远程 URL
 */
export function getGitRemoteUrl(projectPath: string): string | undefined {
  try {
    if (!isGitRepository(projectPath)) {
      return undefined;
    }
    const url = execSync("git config --get remote.origin.url", {
      cwd: projectPath,
      stdio: "pipe",
      maxBuffer: 1024 * 1024, // 1MB buffer
    })
      .toString()
      .trim();
    return url || undefined;
  } catch {
    return undefined;
  }
}
