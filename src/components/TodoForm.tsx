import React, { useState } from 'react';
import type { FormEvent } from 'react';

interface TodoFormProps {
  onAdd: (text: string) => void;
  placeholder?: string;
  buttonText?: string;
}

const TodoForm: React.FC<TodoFormProps> = ({ onAdd, placeholder = "添加新的待办事项...", buttonText = "添加" }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <form className="input-group" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input
          type="text"
          id="todo-input"
          placeholder={placeholder}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="todo-input"
        />
        <button
          id="add-btn"
          type="submit"
          disabled={!text.trim()}
          className={text.trim() ? 'has-text' : ''}
        >
          <span className="button-text">{buttonText}</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </form>
  );
};

export default TodoForm;