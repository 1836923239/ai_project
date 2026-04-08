import { Plus, Search, MoreHorizontal } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { TaskItem } from './TaskItem';
import type { Task } from './TaskItem';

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
    <div className="flex-1 bg-gray-50 flex flex-col h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl text-gray-900">{listTitle}</h2>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="size-5" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜索任务..."
            className="pl-10 bg-gray-50"
          />
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="space-y-2">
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
        <button
          onClick={onAddTask}
          className="flex items-center gap-2 px-4 py-3 mt-2 rounded-lg text-gray-500 hover:bg-white hover:text-gray-700 transition-colors w-full"
        >
          <Plus className="size-5" />
          <span className="text-sm">添加任务</span>
        </button>
      </div>
    </div>
  );
}
