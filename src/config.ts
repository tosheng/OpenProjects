/**
 * 配置常量
 */

import { join } from "path";
import { homedir } from "os";
import { getPreferenceValues } from "@raycast/api";
import { Preferences } from "./types";

export function getPreferences(): Preferences {
  return getPreferenceValues<Preferences>();
}

export function getBaseDir(): string {
  return getPreferences().projectDirectory;
}

export const RECENT_FILE = join(homedir(), ".raycast-recent-projects.json");
export const MAX_RECENT_PROJECTS = 20;

export const EDITOR_APPS = ["Cursor", "Visual Studio Code"] as const;
