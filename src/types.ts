/**
 * 类型定义
 */

export interface Project {
  name: string;
  path: string;
  isRecent: boolean;
  lastModified?: Date;
  gitBranch?: string;
  size?: number;
  category?: string; // 分类目录（如"个人代码"、"公司代码"）
  displayPath?: string; // 显示路径（如"个人代码/project1"）
}

export interface ProjectListItemProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export interface Preferences {
  projectDirectory: string;
  showGitBranch: boolean;
  showLastModified: boolean;
  displayMode: "flat" | "grouped"; // 显示模式：flat=扁平化，grouped=分组
  maxDepth: number; // 最大递归深度
  categoryDirs: string; // 分类目录名称（逗号分隔，如"个人代码,公司代码"）
}
