import React, { useEffect, useState } from 'react';
import TodoItem from './TodoItem';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
  onToggle: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
  onDelete: (id: number) => void;
  translations?: {
    emptyState: string;
    save: string;
    cancel: string;
  };
}

const TodoList: React.FC<TodoListProps> = ({ todos, filter, onToggle, onEdit, onDelete, translations = { emptyState: '暂无待办事项', save: '保存', cancel: '取消' } }) => {
  const [displayTodos, setDisplayTodos] = useState<Todo[]>([]);
  const [prevFilter, setPrevFilter] = useState<'all' | 'active' | 'completed'>(filter);

  useEffect(() => {
    const newFilteredTodos = todos.filter(todo => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });

    if (filter !== prevFilter) {
      // Animate out old todos
      setDisplayTodos([]);
      setTimeout(() => {
        setDisplayTodos(newFilteredTodos);
        setPrevFilter(filter);
      }, 300);
    } else {
      setDisplayTodos(newFilteredTodos);
    }
  }, [todos, filter]);

  if (displayTodos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="9" y1="14" x2="15" y2="14" stroke="currentColor" strokeWidth="2"/>
            <line x1="9" y1="18" x2="15" y2="18" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
        <div className="empty-text">{translations.emptyState}</div>
      </div>
    );
  }

  return (
    <div className="todo-list-container">
      {displayTodos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          id={todo.id}
          text={todo.text}
          completed={todo.completed}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          translations={{
            save: translations.save,
            cancel: translations.cancel
          }}
          index={index}
          total={displayTodos.length}
        />
      ))}
    </div>
  );
};

export default TodoList;