# 待办事项应用 - React + TypeScript + Vite

这是一个使用React、TypeScript和Vite构建的待办事项应用，具有完整的CRUD功能。

## 功能特点

- ✅ 添加新的待办事项
- ✅ 标记待办事项为已完成/未完成
- ✅ 编辑待办事项内容
- ✅ 删除待办事项
- ✅ 按状态筛选（全部/未完成/已完成）
- ✅ 显示统计信息
- ✅ 数据持久化（使用localStorage）
- ✅ 响应式设计

## 项目结构

```
src/
├── components/
│   ├── TodoItem.tsx        # 待办事项组件
│   ├── TodoList.tsx        # 待办事项列表组件
│   ├── TodoForm.tsx        # 添加待办事项表单
│   ├── FilterButtons.tsx   # 筛选按钮组件
│   └── Stats.tsx          # 统计信息组件
├── App.tsx                # 主应用组件
└── App.css               # 样式文件
```

## 技术栈

- React 18
- TypeScript
- Vite
- CSS Modules

## 运行项目

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

## 使用说明

- 在输入框中输入待办事项内容，点击"添加"按钮或按回车键添加
- 使用复选框标记完成状态
- 点击编辑按钮（✏️）可以修改待办事项内容
- 点击删除按钮（🗑️）可以删除待办事项
- 使用筛选按钮查看不同状态的待办事项
- 统计信息显示总计、已完成和未完成的数量

## 数据持久化

应用使用localStorage保存数据，刷新页面后数据不会丢失。
