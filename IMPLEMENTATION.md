# 方案三实现说明

## ✅ 已实现功能

### 1. 递归项目识别（方案三：混合方案）
- ✅ 递归遍历配置的项目目录
- ✅ 使用严格模式识别项目（检测项目标识文件）
- ✅ 支持分类目录识别（第一层目录）
- ✅ 可配置最大递归深度（默认：3）

### 2. 项目标识文件检测（严格模式）
支持检测以下项目标识文件：
- `.git` - Git 仓库
- `package.json` - Node.js
- `Cargo.toml` - Rust
- `go.mod` - Go
- `requirements.txt`, `setup.py`, `Pipfile`, `pyproject.toml` - Python
- `pom.xml`, `build.gradle` - Java
- `pubspec.yaml` - Flutter/Dart
- `composer.json` - PHP
- `Gemfile`, `Rakefile` - Ruby
- `mix.exs` - Elixir
- `tsconfig.json` - TypeScript
- `webpack.config.js`, `vite.config.js` - Webpack/Vite
- `next.config.js`, `nuxt.config.js`, `angular.json`, `vue.config.js`, `svelte.config.js` - 前端框架
- 以及其他常见项目配置文件

### 3. 显示模式切换
- ✅ **扁平化模式（默认）**：所有项目在一个列表中，subtitle 显示分类路径
- ✅ **分组模式**：按分类目录分组显示，每个分类独立 Section
- ✅ 支持通过配置切换显示模式

### 4. 分类目录支持
- ✅ 可配置分类目录名称（逗号分隔）
- ✅ **自动获取**：如果留空，自动获取第一层目录作为分类目录
- ✅ 分类目录只使用第一层目录
- ✅ 项目自动识别所属分类

### 5. 智能搜索
- ✅ 支持搜索项目名称
- ✅ 支持搜索分类名称
- ✅ 支持模糊匹配和首字母匹配
- ✅ 搜索结果按相关性排序

## 📋 配置项

在 Raycast 扩展设置中可以配置：

1. **项目目录** (`projectDirectory`)
   - 默认：`/Users/toadmin/src`
   - 项目所在的根目录

2. **显示模式** (`displayMode`)
   - 选项：`flat`（扁平化）或 `grouped`（分组）
   - 默认：`flat`

3. **最大递归深度** (`maxDepth`)
   - 默认：`3`
   - 递归搜索项目的最大深度

4. **分类目录** (`categoryDirs`)
   - 默认：留空（自动获取第一层目录）
   - 分类目录名称，逗号分隔（如：`个人代码,公司代码`）
   - **提示**：留空则自动获取第一层目录作为分类

5. **显示 Git 分支** (`showGitBranch`)
   - 默认：开启
   - 在项目列表中显示 Git 分支信息

6. **显示最后修改时间** (`showLastModified`)
   - 默认：开启
   - 在项目列表中显示最后修改时间

## 🎨 显示效果

### 扁平化模式（默认）

```
最近打开 (2 个项目)
  ⏰ project1
     个人代码/project1
  ⏰ project2
     公司代码/project2

所有项目 (4 个项目)
  📁 project1
     个人代码/project1
  📁 project2
     个人代码/project2
  📁 project3
     公司代码/project3
  📁 project4
     公司代码/project4
```

### 分组模式

```
最近打开 (2 个项目)
  ⏰ project1
  ⏰ project2

个人代码 (2 个项目)
  📁 project1
  📁 project2

公司代码 (2 个项目)
  📁 project3
  📁 project4
```

## 🔍 项目识别逻辑

1. **严格模式检测**：目录必须包含项目标识文件才会被识别为项目
2. **分类识别**：
   - 如果目录在第一层且名称匹配配置的分类目录，则继续递归
   - 如果目录是项目，则根据路径确定分类
3. **递归深度**：可配置最大递归深度，避免过深遍历

## 📁 目录结构示例

```
/Users/toadmin/src/
├── 个人代码/
│   ├── project1/          # 项目（有 package.json）
│   │   └── package.json
│   └── project2/          # 项目（有 .git）
│       └── .git
├── 公司代码/
│   ├── project3/          # 项目（有 Cargo.toml）
│   │   └── Cargo.toml
│   └── project4/          # 项目（有 go.mod）
│       └── go.mod
└── other-dir/             # 不是分类目录，会被跳过
    └── not-a-project/     # 没有项目标识文件，不会被识别
```

## 🚀 使用说明

1. 打开 Raycast
2. 输入 `Option + P`（或搜索 "Open Projects"）
3. 在设置中配置项目目录和显示模式
4. 开始搜索和打开项目

## 🔧 技术实现

- **项目检测**：`src/services/projectDetector.ts` - 严格模式项目识别
- **项目服务**：`src/services/projectService.ts` - 递归遍历和项目列表管理
- **UI 组件**：`src/index.tsx` - 主界面，支持两种显示模式
- **列表项**：`src/components/ProjectListItem.tsx` - 项目列表项组件

