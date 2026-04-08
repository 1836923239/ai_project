import { Checkbox, Tag, Card, Tooltip } from 'antd';
import { CalendarOutlined, FlagOutlined } from '@ant-design/icons';
import classNames from 'classnames';
import './TaskItem.less';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
  priority?: 'low' | 'medium' | 'high';
  subtasks?: { id: string; title: string; completed: boolean }[];
  tags?: string[];
}

interface TaskItemProps {
  task: Task;
  isSelected: boolean;
  onSelect: () => void;
  onToggle: () => void;
}

const priorityIcons: Record<string, React.ReactNode> = {
  low: <FlagOutlined style={{ color: '#bfbfbf' }} />,
  medium: <FlagOutlined style={{ color: '#faad14' }} />,
  high: <FlagOutlined style={{ color: '#ff4d4f' }} />,
};

export function TaskItem({ task, isSelected, onSelect, onToggle }: TaskItemProps) {
  return (
    <Card
      size="small"
      hoverable
      onClick={onSelect}
      className={classNames('todo-task-item', {
        'todo-task-item-selected': isSelected,
      })}
      bodyStyle={{ padding: '12px 16px' }}
    >
      <div className={classNames('todo-task-item-content')}>
        <Checkbox
          checked={task.completed}
          onChange={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          className={classNames('todo-task-item-checkbox')}
        />

        <div className={classNames('todo-task-item-main')}>
          <div className={classNames('todo-task-item-title-row')}>
            <span
              className={classNames('todo-task-item-title', {
                'todo-task-item-completed': task.completed,
              })}
            >
              {task.title}
            </span>
            {task.priority && (
              <Tooltip title={`${task.priority}优先级`}>
                {priorityIcons[task.priority]}
              </Tooltip>
            )}
          </div>

          <div className={classNames('todo-task-item-meta-row')}>
            {task.dueDate && (
              <div className={classNames('todo-task-item-due-date')}>
                <CalendarOutlined />
                <span>{task.dueDate}</span>
              </div>
            )}

            {task.subtasks && task.subtasks.length > 0 && (
              <span>
                {task.subtasks.filter((st) => st.completed).length}/{task.subtasks.length} 子任务
              </span>
            )}

            {task.tags && task.tags.length > 0 && (
              <div className={classNames('todo-task-item-tags')}>
                {task.tags.map((tag) => (
                  <Tag key={tag} color="blue">
                    {tag}
                  </Tag>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
