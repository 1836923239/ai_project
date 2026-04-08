import { useState } from 'react';
import type { Task } from './TaskItem';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import {
  X,
  Calendar,
  Flag,
  Tag,
  Plus,
  Trash2,
  AlignLeft,
  CheckSquare,
} from 'lucide-react';

interface TaskDetailPanelProps {
  task: Task | null;
  onClose: () => void;
  onUpdate: (taskId: string, updates: Partial<Task>) => void;
  onDelete: (taskId: string) => void;
}

export function TaskDetailPanel({ task, onClose, onUpdate, onDelete }: TaskDetailPanelProps) {
  const [newSubtask, setNewSubtask] = useState('');

  if (!task) {
    return (
      <div className="w-96 bg-white border-l border-gray-200 flex items-center justify-center h-screen">
        <p className="text-gray-400 text-sm">选择一个任务查看详情</p>
      </div>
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
    <div className="w-96 bg-white border-l border-gray-200 flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-lg text-gray-900">任务详情</h3>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="size-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Title */}
        <div>
          <Input
            value={task.title}
            onChange={(e) => onUpdate(task.id, { title: e.target.value })}
            className="text-base border-0 px-0 focus-visible:ring-0"
            placeholder="任务标题"
          />
        </div>

        {/* Properties */}
        <div className="space-y-3">
          {/* Due Date */}
          <div className="flex items-center gap-3">
            <Calendar className="size-5 text-gray-400" />
            <Input
              type="date"
              value={task.dueDate || ''}
              onChange={(e) => onUpdate(task.id, { dueDate: e.target.value })}
              className="text-sm"
            />
          </div>

          {/* Priority */}
          <div className="flex items-center gap-3">
            <Flag className="size-5 text-gray-400" />
            <select
              value={task.priority || 'low'}
              onChange={(e) =>
                onUpdate(task.id, {
                  priority: e.target.value as 'low' | 'medium' | 'high',
                })
              }
              className="flex-1 text-sm border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="low">低优先级</option>
              <option value="medium">中优先级</option>
              <option value="high">高优先级</option>
            </select>
          </div>

          {/* Tags */}
          <div className="flex items-center gap-3">
            <Tag className="size-5 text-gray-400" />
            <div className="flex-1 flex flex-wrap gap-2">
              {task.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs"
                >
                  {tag}
                </span>
              ))}
              <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                <Plus className="size-3 mr-1" />
                添加标签
              </Button>
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <AlignLeft className="size-5 text-gray-400" />
            <span className="text-sm text-gray-700">描述</span>
          </div>
          <Textarea
            value={task.description || ''}
            onChange={(e) => onUpdate(task.id, { description: e.target.value })}
            placeholder="添加描述..."
            className="min-h-32 text-sm"
          />
        </div>

        {/* Subtasks */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <CheckSquare className="size-5 text-gray-400" />
            <span className="text-sm text-gray-700">子任务</span>
          </div>

          <div className="space-y-2 mb-3">
            {task.subtasks?.map((subtask) => (
              <div
                key={subtask.id}
                className="flex items-center gap-2 group"
              >
                <Checkbox
                  checked={subtask.completed}
                  onCheckedChange={() => handleToggleSubtask(subtask.id)}
                />
                <span
                  className={`flex-1 text-sm ${
                    subtask.completed ? 'line-through text-gray-400' : 'text-gray-700'
                  }`}
                >
                  {subtask.title}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                  onClick={() => handleDeleteSubtask(subtask.id)}
                >
                  <Trash2 className="size-3 text-red-500" />
                </Button>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Input
              value={newSubtask}
              onChange={(e) => setNewSubtask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddSubtask()}
              placeholder="添加子任务..."
              className="text-sm"
            />
            <Button size="sm" onClick={handleAddSubtask}>
              <Plus className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-gray-200">
        <Button
          variant="ghost"
          className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={() => onDelete(task.id)}
        >
          <Trash2 className="size-4 mr-2" />
          删除任务
        </Button>
      </div>
    </div>
  );
}
