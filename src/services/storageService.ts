/**
 * 存储服务 - 处理最近项目的读写
 */

import { readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { homedir } from "os";

const RECENT_FILE = join(homedir(), ".raycast-recent-projects.json");
const MAX_RECENT_PROJECTS = 20;

/**
 * 读取最近打开的项目列表（返回项目名称数组）
 */
export function readRecentProjects(): string[] {
  try {
    const content = readFileSync(RECENT_FILE, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

/**
 * 记录最近打开的项目（使用项目名称）
 */
export function writeRecentProject(projectName: string): void {
  const list = readRecentProjects().filter((n) => n !== projectName);
  list.unshift(projectName);
  writeFileSync(RECENT_FILE, JSON.stringify(list.slice(0, MAX_RECENT_PROJECTS), null, 2));
}
