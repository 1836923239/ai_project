import { useState } from 'react';
import {
  Layout,
  Typography,
  Button,
  Input,
  Select,
  Tag,
  Checkbox,
  Divider,
  Tooltip,
  Empty,
  Space,
} from 'antd';
import {
  CloseOutlined,
  CalendarOutlined,
  FlagOutlined,
  TagsOutlined,
  PlusOutlined,
  DeleteOutlined,
  AlignLeftOutlined,
  CheckSquareOutlined,
} from '@ant-design/icons';
import classNames from 'classnames';
import type { Task } from './TaskItem';
import './TaskDetailPanel.less';

const { Sider } = Layout;
const { Title, Text } = Typography;
const { TextArea } = Input;

interface TaskDetailPanelProps {
  task: Task | null;
  onClose: () => void;
  onUpdate: (taskId: string, updates: Partial<Task>) => void;
  onDelete: (taskId: string) => void;
}

const priorityOptions = [
  { label: '低优先级', value: 'low' },
  { label: '中优先级', value: 'medium' },
  { label: '高优先级', value: 'high' },
];

export function TaskDetailPanel({ task, onClose, onUpdate, onDelete }: TaskDetailPanelProps) {
  const [newSubtask, setNewSubtask] = useState('');

  if (!task) {
    return (
      <Sider
        width={384}
        theme="light"
        className={classNames('todo-detail-panel', 'todo-detail-panel-empty')}
      >
        <Empty description="选择一个任务查看详情" />
      </Sider>
    );
  }

  const handleAddSubtask = () => {
    if (newSubtask.trim()) {
      const subtasks = task.subtasks || [];
      onUpdate(task.id, {
        subtasks: [
          ...subtasks,
          { id: Date.now().toString(), title: newSubtask, completed: false },
        ],
      });
      setNewSubtask('');
    }
  };

  const handleToggleSubtask = (subtaskId: string) => {
    const subtasks = task.subtasks?.map((st) =>
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );
    onUpdate(task.id, { subtasks });
  };

  const handleDeleteSubtask = (subtaskId: string) => {
    const subtasks = task.subtasks?.filter((st) => st.id !== subtaskId);
    onUpdate(task.id, { subtasks });
  };

  return (
    <Sider
      width={384}
      theme="light"
      className={classNames('todo-detail-panel')}
    >
      {/* Header */}
      <div className={classNames('todo-detail-panel-header')}>
        <Title level={5} style={{ margin: 0 }}>
          任务详情
        </Title>
        <Tooltip title="关闭">
          <Button type="text" icon={<CloseOutlined />} onClick={onClose} />
        </Tooltip>
      </div>

      {/* Content */}
      <div className={classNames('todo-detail-panel-content')}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* Title */}
          <div className={classNames('todo-detail-panel-section')}>
            <Input
              value={task.title}
              onChange={(e) => onUpdate(task.id, { title: e.target.value })}
              placeholder="任务标题"
              size="large"
              className={classNames('todo-detail-panel-title-input')}
              bordered={false}
            />
          </div>

          <Divider className={classNames('todo-detail-panel-divider')} />

          {/* Properties */}
          <div className={classNames('todo-detail-panel-section')}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              {/* Due Date */}
              <div className={classNames('todo-detail-panel-property-row')}>
                <CalendarOutlined className={classNames('todo-detail-panel-property-row-icon')} />
                <Input
                  type="date"
                  value={task.dueDate || ''}
                  onChange={(e) => onUpdate(task.id, { dueDate: e.target.value })}
                  className={classNames('todo-detail-panel-property-row-content')}
                />
              </div>

              {/* Priority */}
              <div className={classNames('todo-detail-panel-property-row')}>
                <FlagOutlined className={classNames('todo-detail-panel-property-row-icon')} />
                <Select
                  value={task.priority || 'low'}
                  onChange={(value) =>
                    onUpdate(task.id, {
                      priority: value as 'low' | 'medium' | 'high',
                    })
                  }
                  options={priorityOptions}
                  className={classNames('todo-detail-panel-property-row-content')}
                />
              </div>

              {/* Tags */}
              <div className={classNames('todo-detail-panel-property-row')}>
                <TagsOutlined className={classNames('todo-detail-panel-property-row-icon', 'todo-detail-panel-property-row-icon-top')} />
                <div className={classNames('todo-detail-panel-property-row-tags')}>
                  <Space wrap size={[4, 4]}>
                    {task.tags?.map((tag) => (
                      <Tag key={tag} color="blue">
                        {tag}
                      </Tag>
                    ))}
                    <Button type="text" size="small" icon={<PlusOutlined />}>
                      添加标签
                    </Button>
                  </Space>
                </div>
              </div>
            </Space>
          </div>

          <Divider className={classNames('todo-detail-panel-divider')} />

          {/* Description */}
          <div className={classNames('todo-detail-panel-section')}>
            <div className={classNames('todo-detail-panel-subheader')}>
              <AlignLeftOutlined style={{ color: '#8c8c8c' }} />
              <Text type="secondary">描述</Text>
            </div>
            <TextArea
              value={task.description || ''}
              onChange={(e) => onUpdate(task.id, { description: e.target.value })}
              placeholder="添加描述..."
              autoSize={{ minRows: 4, maxRows: 8 }}
            />
          </div>

          {/* Subtasks */}
          <div className={classNames('todo-detail-panel-section')}>
            <div className={classNames('todo-detail-panel-subheader')}>
              <CheckSquareOutlined style={{ color: '#8c8c8c' }} />
              <Text type="secondary">子任务</Text>
            </div>

            <Space direction="vertical" size="small" className={classNames('todo-detail-panel-subtask-list')}>
              {task.subtasks?.map((subtask) => (
                <div
                  key={subtask.id}
                  className={classNames('todo-detail-panel-subtask-row')}
                >
                  <Checkbox
                    checked={subtask.completed}
                    onChange={() => handleToggleSubtask(subtask.id)}
                  />
                  <span
                    className={classNames('todo-detail-panel-subtask-row-text', {
                      'todo-detail-panel-subtask-row-text-completed': subtask.completed,
                    })}
                  >
                    {subtask.title}
                  </span>
                  <Tooltip title="删除">
                    <Button
                      type="text"
                      danger
                      size="small"
                      icon={<DeleteOutlined />}
                      onClick={() => handleDeleteSubtask(subtask.id)}
                    />
                  </Tooltip>
                </div>
              ))}
            </Space>

            <div className={classNames('todo-detail-panel-subtask-add')}>
              <Input
                value={newSubtask}
                onChange={(e) => setNewSubtask(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSubtask()}
                placeholder="添加子任务..."
              />
              <Button type="primary" icon={<PlusOutlined />} onClick={handleAddSubtask} />
            </div>
          </div>
        </Space>
      </div>

      {/* Footer */}
      <div className={classNames('todo-detail-panel-footer')}>
        <Button
          danger
          block
          icon={<DeleteOutlined />}
          onClick={() => onDelete(task.id)}
        >
          删除任务
        </Button>
      </div>
    </Sider>
  );
}
