// @ts-nocheck
import { List, Icon, getPreferenceValues } from "@raycast/api";
import { useState, useMemo } from "react";
import { useProjects } from "./hooks/useProjects";
import { ProjectListItem } from "./components/ProjectListItem";
import { Preferences, Project } from "./types";

export default function Command() {
  const [searchText, setSearchText] = useState("");
  const preferences = getPreferenceValues<Preferences>();
  const { isLoading, getFilteredProjects, handleOpenProject } = useProjects();

  const filteredProjects = useMemo(
    () => getFilteredProjects(searchText),
    [getFilteredProjects, searchText]
  );

  const recentProjects = useMemo(
    () => filteredProjects.filter((p) => p.isRecent),
    [filteredProjects]
  );

  // 按分类分组项目（包含所有项目，包括最近打开的）
  const groupedProjects = useMemo(() => {
    const groups: Record<string, Project[]> = {};
    const otherProjects: Project[] = [];

    filteredProjects.forEach((project) => {
      if (project.category) {
        if (!groups[project.category]) {
          groups[project.category] = [];
        }
        groups[project.category].push(project);
      } else {
        otherProjects.push(project);
      }
    });

    return { groups, otherProjects };
  }, [filteredProjects]);

  const displayMode = preferences.displayMode || "flat";

  return (
    <List
      isLoading={isLoading}
      searchBarPlaceholder="搜索项目..."
      onSearchTextChange={setSearchText}
      throttle
    >
      {/* 最近打开的项目（仅在无搜索内容时显示） */}
      {!searchText.trim() && recentProjects.length > 0 && (
        <List.Section title="最近打开" subtitle={`${recentProjects.length} 个项目`}>
          {recentProjects.map((project) => (
            <ProjectListItem
              key={project.path}
              project={project}
              onOpen={handleOpenProject}
              preferences={preferences}
            />
          ))}
        </List.Section>
      )}

      {/* 扁平化显示模式 */}
      {displayMode === "flat" && filteredProjects.length > 0 && (
        <List.Section title="所有项目" subtitle={`${filteredProjects.length} 个项目`}>
          {filteredProjects.map((project) => (
            <ProjectListItem
              key={project.path}
              project={project}
              onOpen={handleOpenProject}
              preferences={preferences}
            />
          ))}
        </List.Section>
      )}

      {/* 分组显示模式 */}
      {displayMode === "grouped" && (
        <>
          {/* 按分类显示 */}
          {Object.entries(groupedProjects.groups)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([category, projects]) => (
              <List.Section key={category} title={category} subtitle={`${projects.length} 个项目`}>
                {projects.map((project) => (
                  <ProjectListItem
                    key={project.path}
                    project={project}
                    onOpen={handleOpenProject}
                    preferences={preferences}
                  />
                ))}
              </List.Section>
            ))}

          {/* 未分类的项目 */}
          {groupedProjects.otherProjects.length > 0 && (
            <List.Section title="其他" subtitle={`${groupedProjects.otherProjects.length} 个项目`}>
              {groupedProjects.otherProjects.map((project) => (
                <ProjectListItem
                  key={project.path}
                  project={project}
                  onOpen={handleOpenProject}
                  preferences={preferences}
                />
              ))}
            </List.Section>
          )}
        </>
      )}

      {/* 空状态 */}
      {!isLoading && filteredProjects.length === 0 && (
        <List.EmptyView
          icon={Icon.MagnifyingGlass}
          title="未找到项目"
          description={`没有找到匹配 "${searchText}" 的项目`}
        />
      )}
    </List>
  );
}
