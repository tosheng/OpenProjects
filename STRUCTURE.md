# 项目结构说明

## 📁 目录结构

```
extension/
├── src/
│   ├── components/          # UI 组件
│   │   └── ProjectListItem.tsx  # 项目列表项组件
│   ├── config.ts            # 配置常量
│   ├── hooks/               # 自定义 Hooks
│   │   └── useProjects.ts   # 项目相关的 Hook
│   ├── services/            # 业务逻辑服务
│   │   ├── appService.ts    # 应用相关服务（检测、打开应用）
│   │   ├── projectService.ts # 项目相关服务（获取、过滤项目）
│   │   └── storageService.ts # 存储服务（最近项目读写）
│   ├── types.ts             # TypeScript 类型定义
│   └── index.tsx            # 主入口文件
├── icon.png                 # 扩展图标
├── icon.svg                 # 图标源文件
├── package.json             # 项目配置
├── tsconfig.json            # TypeScript 配置
└── README.md                # 项目文档
```

## 🏗️ 架构设计

### 1. **类型定义** (`types.ts`)
- 集中管理所有 TypeScript 类型
- `Project` - 项目数据结构
- `ProjectListItemProps` - 组件 Props 类型

### 2. **配置管理** (`config.ts`)
- 集中管理所有配置常量
- `BASE_DIR` - 项目目录路径
- `RECENT_FILE` - 最近项目记录文件路径
- `MAX_RECENT_PROJECTS` - 最大最近项目数量
- `EDITOR_APPS` - 支持的编辑器列表

### 3. **服务层** (`services/`)
按功能模块划分，职责单一：

- **storageService.ts**: 处理最近项目的存储
  - `readRecentProjects()` - 读取最近项目
  - `writeRecentProject()` - 写入最近项目

- **appService.ts**: 处理应用相关操作
  - `hasApp()` - 检测应用是否存在
  - `openProjectWithEditor()` - 使用编辑器打开项目

- **projectService.ts**: 处理项目列表
  - `getAllProjects()` - 获取所有项目
  - `filterProjects()` - 过滤项目列表

### 4. **Hooks** (`hooks/`)
自定义 React Hooks，封装业务逻辑：

- **useProjects.ts**: 项目相关的状态和操作
  - 项目列表加载
  - 项目过滤
  - 项目打开处理
  - 状态更新

### 5. **组件** (`components/`)
可复用的 UI 组件：

- **ProjectListItem.tsx**: 项目列表项组件
  - 统一的列表项样式
  - 统一的交互逻辑

### 6. **主入口** (`index.tsx`)
- 简洁的组件代码
- 只负责 UI 渲染和用户交互
- 业务逻辑委托给 Hooks 和服务

## ✨ 优化亮点

1. **关注点分离**: 每个文件职责单一，易于维护
2. **可扩展性**: 新增功能只需添加对应的服务或组件
3. **可测试性**: 服务层函数易于单元测试
4. **类型安全**: 完整的 TypeScript 类型定义
5. **代码复用**: 组件和 Hooks 可在其他地方复用
6. **配置集中**: 所有配置在一个文件中，易于修改

## 🔄 数据流

```
用户输入搜索 → index.tsx
    ↓
useProjects Hook
    ↓
projectService (过滤项目)
    ↓
返回过滤后的项目列表
    ↓
渲染 ProjectListItem 组件
```

## 📝 添加新功能示例

### 添加新的编辑器支持

1. 修改 `config.ts`:
```typescript
export const EDITOR_APPS = ["Cursor", "Visual Studio Code", "新编辑器"] as const;
```

2. 编辑器检测和打开逻辑已在 `appService.ts` 中自动处理

### 添加项目筛选功能

1. 在 `projectService.ts` 中添加新的过滤函数
2. 在 `useProjects.ts` 中调用新函数
3. 在 `index.tsx` 中使用新的过滤结果

## 🎯 最佳实践

- ✅ 配置统一管理在 `config.ts`
- ✅ 业务逻辑放在 `services/` 目录
- ✅ UI 逻辑放在 `components/` 目录
- ✅ 状态管理使用自定义 Hooks
- ✅ 类型定义集中在 `types.ts`

