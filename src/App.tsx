import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import FilterButtons from './components/FilterButtons';
import Stats from './components/Stats';
import LanguageSwitcher from './components/LanguageSwitcher';
import './App.less';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  zh: {
    title: '待办事项',
    addPlaceholder: '添加新的待办事项...',
    add: '添加',
    all: '全部',
    active: '未完成',
    completed: '已完成',
    total: '总计',
    completedText: '已完成',
    activeText: '未完成',
    emptyState: '暂无待办事项',
    save: '保存',
    cancel: '取消'
  },
  en: {
    title: 'Todo List',
    addPlaceholder: 'Add a new todo...',
    add: 'Add',
    all: 'All',
    active: 'Active',
    completed: 'Completed',
    total: 'Total',
    completedText: 'Completed',
    activeText: 'Active',
    emptyState: 'No todos yet',
    save: 'Save',
    cancel: 'Cancel'
  }
};

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [language, setLanguage] = useState<'zh' | 'en'>('zh');

  useEffect(() => {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const editTodo = (id: number, newText: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  
  const total = todos.length;
  const completed = todos.filter(todo => todo.completed).length;
  const active = total - completed;

  const t = translations[language];

  return (
    <div className="container">
      <div className="header">
        <h1>{t.title}</h1>
        <LanguageSwitcher
          currentLanguage={language}
          onLanguageChange={setLanguage}
        />
      </div>
      <TodoForm onAdd={addTodo} placeholder={t.addPlaceholder} buttonText={t.add} />
      <FilterButtons
        activeFilter={filter}
        onFilterChange={setFilter}
        translations={{
          all: t.all,
          active: t.active,
          completed: t.completed
        }}
      />
      <TodoList
        todos={todos}
        filter={filter}
        onToggle={toggleTodo}
        onEdit={editTodo}
        onDelete={deleteTodo}
        translations={{
          emptyState: t.emptyState,
          save: t.save,
          cancel: t.cancel
        }}
      />
      <Stats
        total={total}
        completed={completed}
        active={active}
        translations={{
          total: t.total,
          completedText: t.completedText,
          activeText: t.activeText
        }}
      />
    </div>
  );
};

export default App;
