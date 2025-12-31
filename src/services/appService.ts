/**
 * 应用服务 - 处理应用检测和打开
 */

import { execSync } from "child_process";
import { Clipboard, showToast, Toast } from "@raycast/api";
import { getGitRemoteUrl } from "./gitService";

const EDITOR_APPS = ["Cursor", "Visual Studio Code"] as const;

/**
 * 检查应用是否存在
 */
export function hasApp(appName: string): boolean {
  try {
    execSync(`open -Ra "${appName}"`, { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

/**
 * 通过编辑器打开项目
 * 优先使用 Cursor，如果没有则使用 Visual Studio Code
 */
export function openProjectWithEditor(projectPath: string): string {
  for (const appName of EDITOR_APPS) {
    if (hasApp(appName)) {
      execSync(`open -a "${appName}" "${projectPath}"`);
      return appName;
    }
  }
  throw new Error(`未找到 ${EDITOR_APPS.join(" 或 ")}，请确保已安装其中一个编辑器`);
}

/**
 * 在终端中打开项目
 */
export async function openInTerminal(projectPath: string): Promise<void> {
  try {
    // 尝试使用 iTerm（如果安装）
    if (hasApp("iTerm")) {
      execSync(`open -a iTerm "${projectPath}"`);
    } else {
      // 使用默认终端
      execSync(`open -a Terminal "${projectPath}"`);
    }
    await showToast({
      style: Toast.Style.Success,
      title: "已在终端中打开",
    });
  } catch (error) {
    throw new Error("无法在终端中打开项目");
  }
}

/**
 * 复制项目路径到剪贴板
 */
export async function copyProjectPath(projectPath: string): Promise<void> {
  await Clipboard.copy(projectPath);
  await showToast({
    style: Toast.Style.Success,
    title: "路径已复制",
    message: projectPath,
  });
}

/**
 * 复制项目名称到剪贴板
 */
export async function copyProjectName(projectName: string): Promise<void> {
  await Clipboard.copy(projectName);
  await showToast({
    style: Toast.Style.Success,
    title: "项目名已复制",
    message: projectName,
  });
}

/**
 * 复制 Git URL 到剪贴板
 */
export async function copyGitUrl(projectPath: string): Promise<void> {
  const gitUrl = getGitRemoteUrl(projectPath);
  if (!gitUrl) {
    throw new Error("该项目不是 Git 仓库或没有配置远程地址");
  }
  await Clipboard.copy(gitUrl);
  await showToast({
    style: Toast.Style.Success,
    title: "Git URL 已复制",
    message: gitUrl,
  });
}
