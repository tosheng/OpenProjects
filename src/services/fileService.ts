/**
 * 文件服务 - 处理文件系统相关操作
 */

import { statSync, readdirSync } from "fs";
import { join } from "path";

/**
 * 获取目录的最后修改时间
 */
export function getLastModified(path: string): Date | undefined {
  try {
    const stats = statSync(path);
    return stats.mtime;
  } catch {
    return undefined;
  }
}

/**
 * 计算目录大小（简化版，只计算直接文件大小）
 */
export function getDirectorySize(path: string): number | undefined {
  try {
    let totalSize = 0;
    const entries = readdirSync(path, { withFileTypes: true });

    for (const entry of entries) {
      const entryPath = join(path, entry.name);
      try {
        if (entry.isFile()) {
          const stats = statSync(entryPath);
          totalSize += stats.size;
        } else if (entry.isDirectory() && entry.name !== ".git" && entry.name !== "node_modules") {
          // 递归计算子目录大小（限制深度避免性能问题）
          const subSize = getDirectorySize(entryPath);
          if (subSize !== undefined) {
            totalSize += subSize;
          }
        }
      } catch {
        // 忽略无法访问的文件
        continue;
      }
    }

    return totalSize;
  } catch {
    return undefined;
  }
}

/**
 * 格式化文件大小
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
}

/**
 * 格式化相对时间
 */
export function formatRelativeTime(date: Date | undefined): string {
  if (!date) return "";

  try {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "刚刚";
    if (diffMins < 60) return `${diffMins} 分钟前`;
    if (diffHours < 24) return `${diffHours} 小时前`;
    if (diffDays < 7) return `${diffDays} 天前`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} 周前`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} 个月前`;
    return `${Math.floor(diffDays / 365)} 年前`;
  } catch {
    return "";
  }
}
