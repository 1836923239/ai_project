import { Input, Button, Typography, Tooltip } from 'antd';
import {
  SearchOutlined,
  MoreOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import classNames from 'classnames';
import { TaskItem } from './TaskItem';
import type { Task } from './TaskItem';
import './TaskList.less';

const { Title } = Typography;

interface TaskListProps {
  listTitle: string;
  tasks: Task[];
  selectedTaskId: string | null;
  onSelectTask: (id: string) => void;
  onToggleTask: (id: string) => void;
  onAddTask: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function TaskList({
  listTitle,
  tasks,
  selectedTaskId,
  onSelectTask,
  onToggleTask,
  onAddTask,
  searchQuery,
  onSearchChange,
}: TaskListProps) {
  return (
    <div className={classNames('todo-task-list')}>
      {/* Header */}
      <div className={classNames('todo-task-list-header')}>
        <div className={classNames('todo-task-list-header-top')}>
          <Title level={3} style={{ margin: 0 }}>
            {listTitle}
          </Title>
          <Tooltip title="更多操作">
            <Button type="text" icon={<MoreOutlined />} />
          </Tooltip>
        </div>
        <Input
          prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="搜索任务..."
          allowClear
        />
      </div>

      {/* Task List */}
      <div className={classNames('todo-task-list-content')}>
        <div className={classNames('todo-task-list-list')}>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              isSelected={selectedTaskId === task.id}
              onSelect={() => onSelectTask(task.id)}
              onToggle={() => onToggleTask(task.id)}
            />
          ))}
        </div>

        {/* Add Task Button */}
        <Button
          type="dashed"
          icon={<PlusOutlined />}
          onClick={onAddTask}
          block
          className={classNames('todo-task-list-add-btn')}
        >
          添加任务
        </Button>
      </div>
    </div>
  );
}
