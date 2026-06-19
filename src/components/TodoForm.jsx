import React, { useState } from 'react';

/**
 * TodoForm Component
 * Renders an input field and submit button to add a new todo.
 * Styled with Tailwind CSS.
 * 
 * @param {function} onAddTodo - Callback function to add a todo to the main state
 */
const TodoForm = ({ onAddTodo }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const success = onAddTodo(text.trim());
    if (success !== false) {
      setText('');
    }
  };

  return (
    <form className="flex gap-3 mb-6" onSubmit={handleSubmit}>
      <input
        type="text"
        className="flex-1 py-3.5 px-4 bg-white/4 border border-white/8 rounded-xl text-white text-[0.95rem] transition-all duration-300 focus:outline-none focus:border-brand-primary focus:bg-white/7 focus:shadow-[0_0_15px_rgba(157,78,221,0.4)]"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={120}
      />
      <button
        type="submit"
        className="bg-brand-primary text-white border-none rounded-xl px-5 font-semibold text-[0.95rem] cursor-pointer flex items-center gap-2 transition-all duration-300 shadow-[0_4px_12px_rgba(157,78,221,0.4)] hover:bg-brand-primary-hover hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(157,78,221,0.4)] active:translate-y-0.5"
        aria-label="Add todo"
      >
        {/* SVG Plus Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        <span>Add Task</span>
      </button>
    </form>
  );
};

export default TodoForm;
