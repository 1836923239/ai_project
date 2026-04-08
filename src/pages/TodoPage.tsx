import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout, Button } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import classNames from 'classnames';
import { Sidebar } from '../components/todo-antd/Sidebar';
import { TaskList } from '../components/todo-antd/TaskList';
import { TaskDetailPanel } from '../components/todo-antd/TaskDetailPanel';
import type { Task } from '../components/todo-antd/TaskItem';
import './TodoPage.less';

export default function TodoPage() {
  const [selectedList, setSelectedList] = useState('inbox');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [customLists] = useState(['工作项目', '个人计划', '学习清单']);

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: '完成项目提案文档',
      description: '准备Q2项目提案，包括预算和时间线',
      completed: false,
      dueDate: '2026-04-10',
      priority: 'high',
      subtasks: [
        { id: '1-1', title: '收集数据', completed: true },
        { id: '1-2', title: '编写文档', completed: false },
        { id: '1-3', title: '审核校对', completed: false },
      ],
      tags: ['工作', '重要'],
    },
    {
      id: '2',
      title: '团队会议准备',
      description: '准备周会议程和材料',
      completed: false,
      dueDate: '2026-04-07',
      priority: 'high',
      tags: ['工作'],
    },
    {
      id: '3',
      title: '回复客户邮件',
      completed: true,
      dueDate: '2026-04-06',
      priority: 'medium',
      tags: ['邮件'],
    },
    {
      id: '4',
      title: '更新产品路线图',
      description: '根据最新反馈更新Q2路线图',
      completed: false,
      dueDate: '2026-04-12',
      priority: 'medium',
      subtasks: [
        { id: '4-1', title: '收集用户反馈', completed: true },
        { id: '4-2', title: '优先级排序', completed: false },
      ],
      tags: ['产品'],
    },
    {
      id: '5',
      title: '代码审查',
      completed: false,
      dueDate: '2026-04-08',
      priority: 'low',
      tags: ['开发'],
    },
    {
      id: '6',
      title: '预约医生',
      completed: false,
      dueDate: '2026-04-09',
      priority: 'medium',
      tags: ['个人'],
    },
    {
      id: '7',
      title: '学习React新特性',
      description: '研究React 19的新功能',
      completed: false,
      priority: 'low',
      subtasks: [
        { id: '7-1', title: '阅读文档', completed: false },
        { id: '7-2', title: '编写示例', completed: false },
      ],
      tags: ['学习'],
    },
    {
      id: '8',
      title: '整理工作笔记',
      completed: false,
      dueDate: '2026-04-15',
      priority: 'low',
      tags: ['整理'],
    },
  ]);

  const filteredTasks = tasks.filter((task) => {
    if (selectedList === 'today') {
      return task.dueDate === '2026-04-07';
    }
    if (selectedList === 'important') {
      return task.priority === 'high';
    }
    if (searchQuery) {
      return task.title.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const selectedTask = tasks.find((t) => t.id === selectedTaskId) || null;

  const handleToggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleUpdateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks(
      tasks.map((task) => (task.id === taskId ? { ...task, ...updates } : task))
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
    setSelectedTaskId(null);
  };

  const handleAddTask = () => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: '新任务',
      completed: false,
      priority: 'low',
    };
    setTasks([newTask, ...tasks]);
    setSelectedTaskId(newTask.id);
  };

  const handleAddList = () => {
    alert('添加自定义列表功能');
  };

  const getListTitle = () => {
    const titles: Record<string, string> = {
      inbox: '收件箱',
      today: '今天',
      important: '重要',
      trash: '回收站',
    };
    return titles[selectedList] || selectedList;
  };

  return (
    <Layout className={classNames('todo-page')}>
      <Sidebar
        selectedList={selectedList}
        onSelectList={setSelectedList}
        customLists={customLists}
        onAddList={handleAddList}
      />

      <Layout className={classNames('todo-page-main')}>
        {/* Header with back button */}
        <div className={classNames('todo-page-header')}>
          <Link to="/">
            <Button type="text" icon={<ArrowLeftOutlined />}>
              返回首页
            </Button>
          </Link>
        </div>

        <Layout className={classNames('todo-page-content')}>
          <TaskList
            listTitle={getListTitle()}
            tasks={filteredTasks}
            selectedTaskId={selectedTaskId}
            onSelectTask={setSelectedTaskId}
            onToggleTask={handleToggleTask}
            onAddTask={handleAddTask}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <TaskDetailPanel
            task={selectedTask}
            onClose={() => setSelectedTaskId(null)}
            onUpdate={handleUpdateTask}
            onDelete={handleDeleteTask}
          />
        </Layout>
      </Layout>
    </Layout>
  );
}
