// @ts-nocheck
/**
 * 项目列表项组件
 */

import { List, ActionPanel, Action, Icon, showToast, Toast, Clipboard } from "@raycast/api";
import { useMemo, useState, useEffect } from "react";
import { execSync } from "child_process";
import { Project, Preferences } from "../types";
import { formatRelativeTime } from "../services/fileService";
import {
  openInTerminal,
  copyProjectPath,
  copyProjectName,
  copyGitUrl,
} from "../services/appService";
import { getGitRemoteUrl } from "../services/gitService";

interface ProjectListItemProps {
  project: Project;
  onOpen: (project: Project) => void;
  preferences: Preferences;
}

export function ProjectListItem({ project, onOpen, preferences }: ProjectListItemProps) {
  const accessories: List.Item.Accessory[] = useMemo(() => {
    const acc: List.Item.Accessory[] = [];

    // 添加最近标识
    if (project.isRecent) {
      acc.push({
        icon: Icon.Clock,
        text: "最近",
      });
    }

    // 添加 Git 分支信息
    if (preferences.showGitBranch && project.gitBranch && project.gitBranch.trim()) {
      acc.push({
        icon: Icon.Code,
        text: project.gitBranch,
      });
    }

    // 添加最后修改时间
    if (preferences.showLastModified && project.lastModified) {
      const timeText = formatRelativeTime(project.lastModified);
      if (timeText && timeText.trim()) {
        acc.push({
          icon: Icon.Calendar,
          text: timeText,
        });
      }
    }

    return acc;
  }, [project.isRecent, project.gitBranch, project.lastModified, preferences]);

  // 延迟检查 Git remote，避免阻塞渲染
  const [hasGitRemote, setHasGitRemote] = useState(false);

  useEffect(() => {
    // 异步检查，避免阻塞渲染
    let cancelled = false;
    try {
      const url = getGitRemoteUrl(project.path);
      if (!cancelled) {
        setHasGitRemote(url !== undefined && url !== null && url !== "");
      }
    } catch {
      if (!cancelled) {
        setHasGitRemote(false);
      }
    }
    return () => {
      cancelled = true;
    };
  }, [project.path]);

  // 使用 displayPath 或 path 作为 subtitle
  const subtitle = project.displayPath || project.path;

  return (
    <List.Item
      key={project.path}
      icon={Icon.Folder}
      title={project.name || "未命名项目"}
      subtitle={subtitle}
      accessories={accessories.length > 0 ? accessories : undefined}
      actions={
        <ActionPanel>
          <Action title="在编辑器中打开" icon={Icon.Code} onAction={() => onOpen(project)} />
          <Action
            title="在 Finder 中显示"
            icon={Icon.Finder}
            onAction={() => {
              try {
                execSync(`open "${project.path}"`);
              } catch (error) {
                // 静默失败
              }
            }}
          />
          <Action
            title="复制项目路径"
            icon={Icon.Clipboard}
            shortcut={{ modifiers: ["cmd"], key: "c" }}
            onAction={async () => {
              try {
                await copyProjectPath(project.path);
              } catch (error) {
                await showToast({
                  style: Toast.Style.Failure,
                  title: "复制失败",
                  message: error instanceof Error ? error.message : "未知错误",
                });
              }
            }}
          />
          <Action
            title="复制项目名称"
            icon={Icon.Clipboard}
            shortcut={{ modifiers: ["cmd", "shift"], key: "c" }}
            onAction={async () => {
              try {
                await copyProjectName(project.name);
              } catch (error) {
                await showToast({
                  style: Toast.Style.Failure,
                  title: "复制失败",
                  message: error instanceof Error ? error.message : "未知错误",
                });
              }
            }}
          />
          {hasGitRemote && (
            <Action
              title="复制 Git URL"
              icon={Icon.Link}
              shortcut={{ modifiers: ["cmd"], key: "g" }}
              onAction={async () => {
                try {
                  await copyGitUrl(project.path);
                } catch (error) {
                  await showToast({
                    style: Toast.Style.Failure,
                    title: "复制失败",
                    message: error instanceof Error ? error.message : "未知错误",
                  });
                }
              }}
            />
          )}
          <Action
            title="在终端中打开"
            icon={Icon.Terminal}
            shortcut={{ modifiers: ["cmd"], key: "t" }}
            onAction={async () => {
              try {
                await openInTerminal(project.path);
              } catch (error) {
                await showToast({
                  style: Toast.Style.Failure,
                  title: "打开失败",
                  message: error instanceof Error ? error.message : "未知错误",
                });
              }
            }}
          />
        </ActionPanel>
      }
    />
  );
}
