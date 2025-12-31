# 快速开始指南

## 1. 安装扩展

### 方法一：开发模式（推荐用于测试）

```bash
cd /Users/toadmin/workspace/backup/raycast/extension/OpenProjects
npm install
npm run dev
```

### 方法二：导入到 Raycast

1. 打开 Raycast（`Cmd + Space`）
2. 输入 "Import Extension"
3. 选择扩展目录：`/Users/toadmin/workspace/backup/raycast/extension/OpenProjects`
4. 点击 "Import"

## 2. 设置快捷键 Option+P

快捷键需要在 Raycast 设置中手动配置：

1. 打开 Raycast 设置（`Cmd + ,`）
2. 进入 "Extensions" 标签
3. 找到 "Open Projects" 扩展
4. 点击 "Open Projects" 命令
5. 在右侧设置面板中找到 "Keyboard Shortcut" 或 "Hotkey"
6. 点击设置按钮，按下 `Option + P`
7. 保存设置

## 3. 使用

1. 按 `Option + P` 唤起插件
2. 输入项目名称进行搜索（支持模糊匹配）
3. 使用方向键选择项目
4. 按回车键在 Cursor 中打开项目
5. 最近打开的项目会自动显示在列表顶部

## 4. 功能说明

- **模糊搜索**：输入项目名称的任何部分即可搜索
- **最近项目**：最近打开的项目会显示在"最近打开"区域
- **快速打开**：回车键直接打开，`Cmd + Enter` 在 Finder 中显示
- **自动排序**：最近打开的项目会自动排到列表顶部

## 5. 故障排除

### 如果找不到项目
- 检查 `/Users/toadmin/src` 目录是否存在
- 确保目录下有子文件夹

### 如果无法打开 Cursor
- 确保已安装 Cursor 应用
- 如果没有 Cursor，会自动尝试使用 Visual Studio Code

### 如果快捷键不生效
- 检查快捷键是否与其他应用冲突
- 尝试重新设置快捷键

