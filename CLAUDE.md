# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 在此代码仓库中工作时提供指导。

## 项目概述

这是一个使用 Ant Design 组件构建的 React + TypeScript + Vite 多语言待办事项应用程序，具有现代化 UI。应用程序支持中英文双语，并使用本地存储进行数据持久化。

## 开发命令

- `npm run dev`: 启动开发服务器，支持热模块替换
- `npm run build`: 构建生产环境应用程序（运行 TypeScript 编译 tsc -b 和 Vite 构建）
- `npm run lint`: 运行 ESLint 检查代码质量
- `npm run preview`: 预览生产构建

## 架构概述

### 状态管理

- **集中式状态**: 主要状态（todos 数组）和应用程序状态（过滤器、语言）在 App 组件中使用 React hooks 进行管理
- **本地存储**: 使用 useEffect 钩子自动将待办事项持久化到 localStorage，在挂载时加载，状态变化时保存
- **语言支持**: 全局语言切换状态（zh/en），通过翻译对象传递给所有组件

### 组件结构

- **App.tsx**: 主容器组件，管理所有状态并协调子组件。包含国际化翻译对象
- **TodoForm.tsx**: 处理待办事项创建，包含输入验证和添加功能
- **TodoList.tsx**: 渲染过滤后的待办事项，切换过滤器时带有动画过渡
- **TodoItem.tsx**: 单个待办事项组件，支持内联编辑、切换、编辑和删除功能
- **FilterButtons.tsx**: 提供过滤选项（全部/进行中/已完成），带有视觉反馈
- **Stats.tsx**: 显示待办事项统计信息（总数、已完成、进行中数量）
- **LanguageSwitcher.tsx**: 基于 Ant Design 的语言切换器，带有国旗图标

### 样式方法

- **CSS 模块**: 使用 .less 文件进行组件样式设计，全局 App.less 用于主要样式
- **Ant Design**: 集成 UI 组件（菜单、弹出框、按钮），带有自定义样式
- **响应式设计**: 移动优先方法，使用最大宽度容器和灵活布局
- **动画**: 自定义 CSS 动画，包括淡入、滑入和滑出效果

### 数据流

1. 用户与 TodoForm 交互来添加新的待办事项
2. App 组件管理 todos 数组状态和 localStorage 持久化
3. LanguageSwitcher 更新全局语言状态，触发使用新翻译的重新渲染
4. TodoList 根据当前过滤器过滤和渲染待办事项，带有动画过渡
5. 每个 TodoItem 处理单独的交互（切换、编辑、删除），支持内联编辑模式
6. Stats 组件显示实时摘要信息
7. 所有状态更改都会自动保存到 localStorage

### 主要特性

- TypeScript 提供类型安全，带有严格配置
- 双语支持（中文/英文），支持动态翻译切换
- 本地存储持久化，自动同步
- 过滤功能，带有动画过渡
- 待办事项内联编辑，支持保存/取消选项
- 实时统计信息显示
- 使用 CSS 模块和 Ant Design 的响应式设计
- 使用 hooks 和功能组件的现代 React 模式

## 配置说明

- **TypeScript**: 启用严格模式，集成 ESLint
- **Vite**: React 插件，使用 ESNext 模块
- **Ant Design**: 用于 UI 组件，带有自定义样式集成
- **无测试**: 当前未配置测试框架
- **无状态管理**: 使用纯 React 状态，不使用外部库

# 注意事项

每次回答的都用中文回复并且最后，必须追加下面一句：

> Happy Coding！
