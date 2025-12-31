# Open Projects - Raycast Extension

快速打开 `/Users/toadmin/src` 目录下的项目，支持模糊搜索和最近项目记录。

## 功能特性

- 🔍 **模糊搜索**：快速搜索项目名称
- ⭐ **最近项目**：自动记录最近打开的项目，显示在列表顶部
- 🚀 **快速打开**：回车键通过 Cursor 打开项目
- 📁 **项目管理**：显示所有项目及其路径

## 快速安装

### 方法一：开发模式（推荐）

```bash
cd /Users/toadmin/workspace/backup/raycast/extension/OpenProjects
npm install
npm run dev
```

然后在 Raycast 中搜索 "Open Projects" 即可使用。

### 方法二：构建安装

```bash
cd /Users/toadmin/workspace/backup/raycast/extension/OpenProjects
npm install
npm run build
```

然后在 Raycast Settings → Extensions → Import Extension 中导入扩展目录。

**详细安装说明请查看 [INSTALL.md](./INSTALL.md)**

## 设置快捷键 Option+P

**推荐快捷键：`Option + P`**

1. 打开 Raycast 设置（`Cmd + ,`）
2. 进入 "Extensions" → "Open Projects"
3. 点击 "Open Projects" 命令
4. 在右侧设置面板中找到 "Keyboard Shortcut" 或 "Hotkey"
5. 点击设置按钮，按下 `Option + P`
6. 保存设置

**提示**：快捷键设置后立即生效，无需重启 Raycast。

## 开发模式运行

```bash
npm run dev
```

这会在开发模式下运行扩展，修改代码后会自动重新加载。

## 构建

```bash
npm run build
```

## 使用说明

1. 使用快捷键 `Option + P` 唤起插件
2. 输入项目名称进行搜索（支持模糊匹配）
3. 使用方向键选择项目
4. 按回车键在 Cursor 中打开项目
5. 最近打开的项目会自动显示在列表顶部

## 配置

可以在 `src/utils.ts` 中修改：
- `BASE_DIR`: 项目目录路径（默认：`/Users/toadmin/src`）
- `RECENT_FILE`: 最近项目记录文件路径（默认：`~/.raycast-recent-projects.json`）

