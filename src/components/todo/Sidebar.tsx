import { Inbox, Calendar, Star, Trash2, Plus } from 'lucide-react';
import { Button } from './ui/button';

interface SidebarProps {
  selectedList: string;
  onSelectList: (list: string) => void;
  customLists: string[];
  onAddList: () => void;
}

export function Sidebar({ selectedList, onSelectList, customLists, onAddList }: SidebarProps) {
  const smartLists = [
    { id: 'inbox', label: '收件箱', icon: Inbox, count: 8 },
    { id: 'today', label: '今天', icon: Calendar, count: 3 },
    { id: 'important', label: '重要', icon: Star, count: 2 },
    { id: 'trash', label: '回收站', icon: Trash2, count: 0 },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl text-gray-900">待办清单</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Smart Lists */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2 px-2">
            <span className="text-xs text-gray-500 uppercase tracking-wider">智能列表</span>
          </div>
          <div className="space-y-1">
            {smartLists.map((list) => (
              <button
                key={list.id}
                onClick={() => onSelectList(list.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  selectedList === list.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <list.icon className="size-5" />
                <span className="flex-1 text-left text-sm">{list.label}</span>
                {list.count > 0 && (
                  <span className="text-xs text-gray-500">{list.count}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Lists */}
        <div>
          <div className="flex items-center justify-between mb-2 px-2">
            <span className="text-xs text-gray-500 uppercase tracking-wider">我的列表</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={onAddList}
              className="h-6 w-6 p-0"
            >
              <Plus className="size-4" />
            </Button>
          </div>
          <div className="space-y-1">
            {customLists.map((list) => (
              <button
                key={list}
                onClick={() => onSelectList(list)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  selectedList === list
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div className="size-2 rounded-full bg-blue-500" />
                <span className="flex-1 text-left text-sm">{list}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
