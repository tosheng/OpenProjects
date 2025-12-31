# 递归识别项目方案

## 📋 需求分析

当前需求：
- `src` 目录下可能出现二级目录（如：个人代码、公司代码）
- 需要递归识别子文件夹中的项目
- 项目可能分布在不同的层级

## 🎯 方案设计

### 方案一：基于项目标识文件识别（推荐）

**核心思路：** 通过检测项目标识文件来判断是否为项目目录

**识别规则：**
- 包含 `.git` 目录 → Git 项目
- 包含 `package.json` → Node.js 项目
- 包含 `Cargo.toml` → Rust 项目
- 包含 `go.mod` → Go 项目
- 包含 `requirements.txt` 或 `setup.py` → Python 项目
- 包含 `pom.xml` → Java/Maven 项目
- 包含 `.idea` 或 `.vscode` → IDE 配置项目
- 包含 `Makefile` → 通用项目
- 自定义标识文件列表（可配置）

**优点：**
- ✅ 准确识别项目（避免把普通文件夹当项目）
- ✅ 性能好（只检查标识文件，不深度遍历）
- ✅ 可配置识别规则
- ✅ 支持多语言项目

**缺点：**
- ⚠️ 需要维护标识文件列表
- ⚠️ 简单项目可能无法识别

**实现示例：**
```typescript
const PROJECT_MARKERS = [
  '.git',
  'package.json',
  'Cargo.toml',
  'go.mod',
  'requirements.txt',
  'setup.py',
  'pom.xml',
  '.idea',
  '.vscode',
  'Makefile'
];

function isProjectDirectory(dirPath: string): boolean {
  // 检查是否包含项目标识文件
  return PROJECT_MARKERS.some(marker => 
    existsSync(join(dirPath, marker))
  );
}
```

---

### 方案二：基于目录深度限制

**核心思路：** 设置最大递归深度，在指定深度内查找所有目录

**识别规则：**
- 设置最大深度（如：3 层）
- 遍历所有目录，按深度分组
- 可选择：所有目录都作为项目，或结合方案一

**优点：**
- ✅ 实现简单
- ✅ 可以找到所有目录
- ✅ 性能可控（深度限制）

**缺点：**
- ⚠️ 可能把非项目目录也识别为项目
- ⚠️ 需要手动过滤

**实现示例：**
```typescript
function getAllProjectsRecursive(baseDir: string, maxDepth: number = 3): Project[] {
  const projects: Project[] = [];
  
  function traverse(currentPath: string, depth: number) {
    if (depth > maxDepth) return;
    
    const entries = readdirSync(currentPath, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith('.')) {
        const projectPath = join(currentPath, entry.name);
        // 可选：结合方案一判断是否为项目
        projects.push({
          name: entry.name,
          path: projectPath,
          depth: depth,
          category: getCategory(currentPath, baseDir)
        });
        
        traverse(projectPath, depth + 1);
      }
    }
  }
  
  traverse(baseDir, 0);
  return projects;
}
```

---

### 方案三：混合方案（推荐用于生产）

**核心思路：** 结合方案一和方案二，智能识别

**识别规则：**
1. **第一层**：直接子目录，全部识别为项目或分类目录
2. **第二层及以下**：
   - 如果包含项目标识文件 → 识别为项目
   - 如果目录名匹配特定模式（如：`个人代码`、`公司代码`）→ 继续递归
   - 否则跳过

**优点：**
- ✅ 兼顾准确性和灵活性
- ✅ 支持分类目录结构
- ✅ 性能可控

**缺点：**
- ⚠️ 实现相对复杂
- ⚠️ 需要配置分类目录规则

**实现示例：**
```typescript
const CATEGORY_DIRS = ['个人代码', '公司代码', '个人', '公司', 'personal', 'work'];

function getAllProjectsSmart(baseDir: string): Project[] {
  const projects: Project[] = [];
  
  function traverse(currentPath: string, depth: number, category?: string) {
    const entries = readdirSync(currentPath, { withFileTypes: true });
    
    for (const entry of entries) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      
      const projectPath = join(currentPath, entry.name);
      const isCategory = CATEGORY_DIRS.includes(entry.name);
      const isProject = isProjectDirectory(projectPath);
      
      if (isProject) {
        // 识别为项目
        projects.push({
          name: entry.name,
          path: projectPath,
          category: category || '根目录',
          depth: depth
        });
      } else if (isCategory || depth === 0) {
        // 分类目录或第一层，继续递归
        traverse(projectPath, depth + 1, entry.name);
      }
      // 其他情况跳过
    }
  }
  
  traverse(baseDir, 0);
  return projects;
}
```

---

### 方案四：配置化方案（最灵活）

**核心思路：** 完全可配置的识别规则

**配置项：**
```typescript
interface ProjectConfig {
  // 项目标识文件
  projectMarkers: string[];
  
  // 分类目录名称（这些目录会继续递归）
  categoryDirs: string[];
  
  // 忽略的目录名称
  ignoreDirs: string[];
  
  // 最大递归深度
  maxDepth: number;
  
  // 是否只识别有标识文件的项目
  strictMode: boolean;
  
  // 自定义识别函数
  customChecker?: (path: string) => boolean;
}
```

**优点：**
- ✅ 完全可配置
- ✅ 适应性强
- ✅ 用户可自定义规则

**缺点：**
- ⚠️ 配置复杂
- ⚠️ 需要 UI 配置界面

---

## 📊 方案对比

| 方案 | 准确性 | 性能 | 灵活性 | 实现难度 | 推荐度 |
|------|--------|------|--------|----------|--------|
| 方案一：标识文件 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ |
| 方案二：深度限制 | ⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐ | ⭐⭐ |
| 方案三：混合方案 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 方案四：配置化 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## 🎨 UI 显示方案

### 方案 A：扁平化显示（简单）

```
最近打开
  - project1
  - project2

所有项目
  - project1
  - project2
  - project3
  - project4
```

### 方案 B：按分类分组（推荐）

```
最近打开
  - project1
  - project2

个人代码
  - project1
  - project2

公司代码
  - project3
  - project4
```

### 方案 C：显示路径层级

```
所有项目
  - project1 (个人代码/project1)
  - project2 (个人代码/project2)
  - project3 (公司代码/project3)
```

---

## 💡 推荐方案

**建议采用：方案三（混合方案）+ 方案 B（按分类分组）**

**理由：**
1. 平衡了准确性和性能
2. 支持常见的目录结构
3. 实现难度适中
4. 用户体验好（分组显示）

**实现要点：**
1. 第一层目录：全部识别（可能是项目或分类）
2. 分类目录：继续递归查找项目
3. 项目识别：检查标识文件
4. UI 显示：按分类分组，最近项目置顶

---

## 🔧 实现建议

### 数据结构扩展

```typescript
interface Project {
  name: string;
  path: string;
  isRecent: boolean;
  category?: string;      // 新增：分类（如"个人代码"）
  depth?: number;         // 新增：深度层级
  displayName?: string;   // 新增：显示名称（如"个人代码/project1"）
  // ... 其他字段
}
```

### 配置项扩展

```typescript
interface Preferences {
  projectDirectory: string;
  showGitBranch: boolean;
  showLastModified: boolean;
  // 新增
  recursiveSearch: boolean;        // 是否递归搜索
  maxDepth: number;                // 最大深度
  categoryDirs: string;             // 分类目录（逗号分隔）
  projectMarkers: string;          // 项目标识文件（逗号分隔）
  strictMode: boolean;              // 严格模式（只识别有标识文件的项目）
}
```

---

## 📝 下一步

请选择：
1. **方案三（混合方案）** - 推荐，平衡性好
2. **方案一（标识文件）** - 最准确，但可能遗漏简单项目
3. **方案四（配置化）** - 最灵活，但配置复杂

选择后我可以开始实现。

