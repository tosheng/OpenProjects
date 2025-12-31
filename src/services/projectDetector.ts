/**
 * 项目检测服务 - 检测目录是否为项目（严格模式）
 */

import { existsSync, readdirSync } from "fs";
import { join } from "path";

/**
 * 项目标识文件列表
 */
const PROJECT_MARKERS = [
  ".git", // Git 仓库
  "package.json", // Node.js
  "Cargo.toml", // Rust
  "go.mod", // Go
  "requirements.txt", // Python
  "setup.py", // Python
  "pom.xml", // Java/Maven
  "build.gradle", // Java/Gradle
  ".idea", // IntelliJ IDEA
  ".vscode", // VS Code
  "Makefile", // Make
  "CMakeLists.txt", // CMake
  "pubspec.yaml", // Flutter/Dart
  "composer.json", // PHP
  "Gemfile", // Ruby
  "Rakefile", // Ruby
  "mix.exs", // Elixir
  "project.clj", // Clojure
  "dune-project", // OCaml
  "stack.yaml", // Haskell
  "Cargo.lock", // Rust (lock file)
  "yarn.lock", // Yarn
  "pnpm-lock.yaml", // pnpm
  "Pipfile", // Python (pipenv)
  "pyproject.toml", // Python (modern)
  "tsconfig.json", // TypeScript
  "webpack.config.js", // Webpack
  "vite.config.js", // Vite
  "next.config.js", // Next.js
  "nuxt.config.js", // Nuxt.js
  "angular.json", // Angular
  "vue.config.js", // Vue CLI
  "svelte.config.js", // Svelte
] as const;

/**
 * 检查目录是否为项目（严格模式）
 * 通过检测项目标识文件来判断
 */
export function isProjectDirectory(dirPath: string): boolean {
  try {
    // 检查是否包含项目标识文件
    return PROJECT_MARKERS.some((marker) => {
      const markerPath = join(dirPath, marker);
      return existsSync(markerPath);
    });
  } catch {
    return false;
  }
}

/**
 * 获取项目类型（根据标识文件）
 */
export function getProjectType(dirPath: string): string | undefined {
  try {
    if (existsSync(join(dirPath, ".git"))) return "Git";
    if (existsSync(join(dirPath, "package.json"))) return "Node.js";
    if (existsSync(join(dirPath, "Cargo.toml"))) return "Rust";
    if (existsSync(join(dirPath, "go.mod"))) return "Go";
    if (existsSync(join(dirPath, "requirements.txt")) || existsSync(join(dirPath, "setup.py"))) return "Python";
    if (existsSync(join(dirPath, "pom.xml"))) return "Java";
    if (existsSync(join(dirPath, "pubspec.yaml"))) return "Flutter";
    return "项目";
  } catch {
    return undefined;
  }
}

