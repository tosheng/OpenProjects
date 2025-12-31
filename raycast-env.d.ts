/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `index` command */
  export type Index = ExtensionPreferences & {
  /** 项目目录 - 项目所在的目录路径 */
  "projectDirectory": string,
  /** 显示模式 - 选择项目的显示方式 */
  "displayMode": "flat" | "grouped",
  /** 最大递归深度 - 递归搜索项目的最大深度（默认：3） */
  "maxDepth": string,
  /** 分类目录 - 分类目录名称，逗号分隔（如：个人代码,公司代码）。留空则自动获取第一层目录作为分类 */
  "categoryDirs": string,
  /** undefined - 在项目列表中显示 Git 分支信息 */
  "showGitBranch": boolean,
  /** undefined - 在项目列表中显示最后修改时间 */
  "showLastModified": boolean
}
}

declare namespace Arguments {
  /** Arguments passed to the `index` command */
  export type Index = {}
}

