import React from 'react';
import TodoItem from './TodoItem';

/**
 * TodoList Component
 * Controls bulk operations (Select All, Delete Selected) and maps active/filtered todo items.
 * Styled with Tailwind CSS.
 * 
 * @param {array} todos - Full list of todos
 * @param {array} filteredTodos - Filtered list of todos based on search query
 * @param {string} searchQuery - Current search filter text
 * @param {function} onToggleTodo - Toggle completion handler
 * @param {function} onUpdateTodo - Update todo text handler
 * @param {function} onDeleteTodo - Delete single todo handler
 * @param {function} onToggleSelectAll - Toggle select/complete all handler
 * @param {function} onDeleteSelected - Bulk delete selected handler
 */
const TodoList = ({
  todos,
  filteredTodos,
  searchQuery,
  onToggleTodo,
  onUpdateTodo,
  onDeleteTodo,
  onToggleSelectAll,
  onDeleteSelected,
}) => {
  const totalCount = todos.length;
  const filteredCount = filteredTodos.length;
  
  // Calculate selection states for the current filtered list
  const completedFilteredCount = filteredTodos.filter(t => t.completed).length;
  const isAllSelected = filteredCount > 0 && completedFilteredCount === filteredCount;
  const isIndeterminate = filteredCount > 0 && completedFilteredCount > 0 && completedFilteredCount < filteredCount;
  
  // Selected items count across the entire todo list (for enabling/disabling "Delete Selected" button)
  const totalSelectedCount = todos.filter(t => t.completed).length;

  // Render empty state if there are no todos in the system at all
  if (totalCount === 0) {
    return (
      <div className="text-center py-10 px-5 text-slate-400 animate-[fadeIn_0.4s_ease-out]">
        <svg
          className="mx-auto mb-4 text-slate-500 opacity-60 w-16 h-16"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          />
        </svg>
        <h3 className="text-[1.1rem] font-semibold text-white mb-1">Your list is empty</h3>
        <p className="text-[0.85rem] text-slate-500">Add a task above to get started!</p>
      </div>
    );
  }

  // Render search-specific empty state if search returned 0 items
  if (filteredCount === 0) {
    return (
      <div className="text-center py-10 px-5 text-slate-400 animate-[fadeIn_0.4s_ease-out]">
        <svg
          className="mx-auto mb-4 text-slate-500 opacity-60 w-16 h-16"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <h3 className="text-[1.1rem] font-semibold text-white mb-1">No matching todos found</h3>
        <p className="text-[0.85rem] text-slate-500">We couldn't find anything matching "{searchQuery}"</p>
      </div>
    );
  }

  return (
    <div className="mt-4">
      {/* Controls Bar for Select All & Bulk Actions */}
      <div className="flex justify-between items-center py-3 px-1.5 mb-3 border-b border-white/6">
        {/* Toggle Select All Checkbox */}
        <div 
          className="flex items-center gap-2.5 text-[0.9rem] font-medium text-slate-400 cursor-pointer select-none transition-all duration-300 hover:text-white" 
          onClick={() => onToggleSelectAll(!isAllSelected)}
        >
          <div
            className={`relative inline-block w-5 h-5 bg-white/5 border-2 border-white/20 rounded-[6px] cursor-pointer transition-all duration-300 ${
              isAllSelected ? 'bg-brand-primary border-brand-primary shadow-[0_0_8px_rgba(157,78,221,0.4)] after:content-[""] after:absolute after:left-[5px] after:top-[2px] after:w-[5px] after:h-[9px] after:border-r-2 after:border-b-2 after:border-white after:rotate-45' : ''
            } ${
              isIndeterminate ? 'border-brand-primary after:content-[""] after:absolute after:left-[4px] after:top-[7px] after:w-[8px] after:h-[2px] after:bg-brand-primary after:rounded-[1px]' : ''
            }`}
            role="checkbox"
            aria-checked={isAllSelected}
            tabIndex={0}
            title="Toggle selection for all visible tasks"
          />
          <span>Select All ({filteredCount} visible)</span>
        </div>

        {/* Delete Selected Button */}
        {totalSelectedCount > 0 && (
          <button
            className="bg-brand-danger/10 border border-brand-danger/20 text-brand-danger py-2 px-3.5 rounded-lg text-[0.85rem] font-semibold cursor-pointer flex items-center gap-1.5 transition-all duration-300 hover:bg-brand-danger hover:text-white hover:border-brand-danger-hover hover:shadow-[0_4px_12px_rgba(239,35,60,0.3)]"
            onClick={onDeleteSelected}
            title="Delete all completed tasks"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            <span>Delete Selected ({totalSelectedCount})</span>
          </button>
        )}
      </div>

      {/* Renders filtered list of items */}
      <div className="flex flex-col gap-2.5 max-h-[480px] overflow-y-auto pr-1">
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggleTodo={onToggleTodo}
            onUpdateTodo={onUpdateTodo}
            onDeleteTodo={onDeleteTodo}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;
