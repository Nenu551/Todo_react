import React, { useState, useRef, useEffect } from 'react';

/**
 * TodoItem Component
 * Renders a single todo list row. Supports toggle completion, 
 * inline editing (with double-click or edit button, autofocus, Escape and Enter handlers),
 * and individual deletion.
 * Styled with Tailwind CSS.
 * 
 * @param {object} todo - The todo object { id, text, completed }
 * @param {function} onToggleTodo - Callback to check/uncheck this todo
 * @param {function} onUpdateTodo - Callback to update the todo text
 * @param {function} onDeleteTodo - Callback to delete this todo
 */
const TodoItem = ({ todo, onToggleTodo, onUpdateTodo, onDeleteTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const editInputRef = useRef(null);

  // Focus the input element automatically when entering edit mode
  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      const length = editInputRef.current.value.length;
      editInputRef.current.setSelectionRange(length, length);
    }
  }, [isEditing]);

  const handleEditStart = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  const handleSave = () => {
    const trimmedText = editText.trim();
    if (trimmedText && trimmedText !== todo.text) {
      const success = onUpdateTodo(todo.id, trimmedText);
      if (success !== false) {
        setIsEditing(false);
      }
    } else if (!trimmedText) {
      setEditText(todo.text);
      setIsEditing(false);
    } else {
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className="group flex items-center justify-between py-3.5 px-4 bg-white/2 border border-white/5 rounded-xl transition-all duration-300 hover:bg-white/4 hover:border-white/10 hover:-translate-y-[1px]">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {/* Custom Checkbox */}
        <div
          className={`relative inline-block w-5 h-5 bg-white/5 border-2 border-white/20 rounded-[6px] cursor-pointer transition-all duration-300 shrink-0 ${
            todo.completed ? 'bg-brand-primary border-brand-primary shadow-[0_0_8px_rgba(157,78,221,0.4)] after:content-[""] after:absolute after:left-[5px] after:top-[2px] after:w-[5px] after:h-[9px] after:border-r-2 after:border-b-2 after:border-white after:rotate-45' : ''
          }`}
          onClick={() => onToggleTodo(todo.id)}
          role="checkbox"
          aria-checked={todo.completed}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              onToggleTodo(todo.id);
            }
          }}
          title="Toggle completion status"
        />

        {/* Todo Text / Inline Edit Input */}
        {isEditing ? (
          <input
            ref={editInputRef}
            type="text"
            className="flex-1 bg-white/6 border border-brand-primary rounded-lg text-white font-sans text-[0.95rem] py-1 px-2 focus:outline-none focus:shadow-[0_0_8px_rgba(157,78,221,0.4)]"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            maxLength={120}
          />
        ) : (
          <span
            className={`text-[0.95rem] text-white break-words transition-all duration-300 select-none ${
              todo.completed ? 'line-through text-slate-500 opacity-70' : ''
            }`}
            onDoubleClick={handleEditStart}
            title="Double click to edit task"
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Action Buttons */}
      <div className={`flex items-center gap-2 ml-3 transition-opacity duration-200 shrink-0 ${
        isEditing ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto'
      }`}>
        {isEditing ? (
          <>
            {/* Save Button */}
            <button
              className="bg-transparent border-none cursor-pointer p-1.5 rounded-lg flex items-center justify-center text-slate-500 transition-all duration-300 hover:text-brand-success hover:bg-brand-success/10"
              onClick={handleSave}
              title="Save changes"
              aria-label="Save changes"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </button>
            {/* Cancel Button */}
            <button
              className="bg-transparent border-none cursor-pointer p-1.5 rounded-lg flex items-center justify-center text-slate-500 transition-all duration-300 hover:text-white hover:bg-white/10"
              onClick={handleCancel}
              title="Cancel editing"
              aria-label="Cancel editing"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </>
        ) : (
          <>
            {/* Edit Button */}
            <button
              className="bg-transparent border-none cursor-pointer p-1.5 rounded-lg flex items-center justify-center text-slate-500 transition-all duration-300 hover:text-brand-primary hover:bg-brand-primary/10"
              onClick={handleEditStart}
              title="Edit task"
              aria-label="Edit task"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                />
              </svg>
            </button>
            {/* Delete Button */}
            <button
              className="bg-transparent border-none cursor-pointer p-1.5 rounded-lg flex items-center justify-center text-slate-500 transition-all duration-300 hover:text-brand-danger hover:bg-brand-danger/10"
              onClick={() => onDeleteTodo(todo.id)}
              title="Delete task"
              aria-label="Delete task"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;
