import { Checkbox } from './ui/checkbox';
import { Calendar, Flag } from 'lucide-react';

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

export function TaskItem({ task, isSelected, onSelect, onToggle }: TaskItemProps) {
  const priorityColors = {
    low: 'text-gray-400',
    medium: 'text-yellow-500',
    high: 'text-red-500',
  };

  return (
    <div
      onClick={onSelect}
      className={`flex items-start gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all ${
        isSelected
          ? 'bg-white shadow-md ring-2 ring-blue-500 ring-opacity-50'
          : 'bg-white hover:shadow-sm'
      }`}
    >
      <Checkbox
        checked={task.completed}
        onCheckedChange={onToggle}
        onClick={(e) => e.stopPropagation()}
        className="mt-1"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span
            className={`text-sm ${
              task.completed ? 'line-through text-gray-400' : 'text-gray-900'
            }`}
          >
            {task.title}
          </span>
          {task.priority && (
            <Flag className={`size-3 ${priorityColors[task.priority]}`} />
          )}
        </div>

        <div className="flex items-center gap-3 text-xs">
          {task.dueDate && (
            <div className="flex items-center gap-1 text-gray-500">
              <Calendar className="size-3" />
              <span>{task.dueDate}</span>
            </div>
          )}

          {task.subtasks && task.subtasks.length > 0 && (
            <span className="text-gray-500">
              {task.subtasks.filter((st) => st.completed).length}/{task.subtasks.length} 子任务
            </span>
          )}

          {task.tags && task.tags.length > 0 && (
            <div className="flex gap-1">
              {task.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded"
              >
                {tag}
              </span>
            ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
