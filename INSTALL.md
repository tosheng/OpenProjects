# 安装指南

## 📦 安装步骤

### 方法一：开发模式安装（推荐，便于调试）

1. **进入扩展目录**
   ```bash
   cd /Users/toadmin/workspace/backup/raycast/extension/OpenProjects
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **启动开发模式**
   ```bash
   npm run dev
   ```
   
   这会：
   - 自动构建扩展
   - 在 Raycast 中注册扩展
   - 监听文件变化，自动重新加载

4. **在 Raycast 中使用**
   - 打开 Raycast（`Cmd + Space`）
   - 搜索 "Open Projects" 或使用快捷键 `Option + P`
   - 首次使用需要配置项目目录

### 方法二：构建后安装（生产模式）

1. **进入扩展目录**
   ```bash
   cd /Users/toadmin/workspace/backup/raycast/extension/OpenProjects
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **构建扩展**
   ```bash
   npm run build
   ```
   
   这会生成构建文件到 `dist` 目录

4. **在 Raycast 中导入**
   - 打开 Raycast
   - 进入 `Raycast Settings` → `Extensions`
   - 点击 `Import Extension`
   - 选择扩展目录（`/Users/toadmin/workspace/backup/raycast/extension/OpenProjects`）

## ⚙️ 首次配置

安装后，首次使用时需要配置：

1. **打开扩展设置**
   - 在 Raycast 中搜索 "Open Projects"
   - 按 `Cmd + ,` 或点击设置图标

2. **配置项目目录**
   - **项目目录**：设置项目所在的根目录（默认：`/Users/toadmin/src`）
   - **显示模式**：选择扁平化或分类分组（默认：扁平化）
   - **最大递归深度**：设置递归搜索深度（默认：3）
   - **分类目录**：留空则自动获取第一层目录
   - **显示 Git 分支**：是否显示 Git 分支信息
   - **显示最后修改时间**：是否显示最后修改时间

## 🚀 设置快捷键

推荐快捷键：`Option + P`

设置步骤：
1. 打开 Raycast Settings
2. 进入 Extensions → Open Projects
3. 点击命令右侧的快捷键设置
4. 设置自定义快捷键

## 🔧 常见问题

### 1. 扩展未显示在 Raycast 中

**解决方案：**
- 确保已运行 `npm run dev` 或 `npm run build`
- 重启 Raycast（完全退出后重新打开）
- 检查 Raycast 设置中是否启用了扩展

### 2. 找不到项目

**检查：**
- 项目目录路径是否正确
- 项目目录是否存在且有读取权限
- 项目是否包含项目标识文件（如 `.git`、`package.json` 等）

### 3. 无法打开项目

**检查：**
- 是否安装了 Cursor 或 VS Code
- 项目路径是否正确
- 查看 Raycast 的错误提示

### 4. 分类目录未显示

**解决方案：**
- 如果配置了分类目录，确保目录名称正确
- 如果留空，确保第一层目录存在
- 检查项目是否在分类目录下

## 📝 更新扩展

### 开发模式
```bash
cd /Users/toadmin/workspace/backup/raycast/extension/OpenProjects
npm run dev
```

### 生产模式
```bash
cd /Users/toadmin/workspace/backup/raycast/extension/OpenProjects
npm run build
```

然后重启 Raycast 或重新导入扩展。

## 🗑️ 卸载扩展

1. 打开 Raycast Settings
2. 进入 Extensions
3. 找到 "Open Projects" 扩展
4. 点击删除按钮

## 📚 更多信息

- 查看 `README.md` 了解功能说明
- 查看 `IMPLEMENTATION.md` 了解技术实现
- 查看 `CHANGELOG.md` 了解更新日志

