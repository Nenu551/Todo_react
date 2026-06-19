import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import CustomConfirm from './components/CustomConfirm';

/**
 * Main App Component
 * Manages the state of the Todo application including localStorage integration,
 * filtered list computation, and deletion confirmation modal toggles.
 * Styled using Tailwind CSS classes.
 */
function App() {
  // 1. Core Application State
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('taskflow_todos');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Failed to parse todos from localStorage:', error);
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // 2. LocalStorage Persistence Sync
  useEffect(() => {
    localStorage.setItem('taskflow_todos', JSON.stringify(todos));
  }, [todos]);

  // 3. Todo Management Handlers
  const handleAddTodo = (text) => {
    const isDuplicate = todos.some(
      (todo) => todo.text.toLowerCase().trim() === text.toLowerCase().trim()
    );
    if (isDuplicate) {
      alert(`"${text}" is already in your tasks list!`);
      return false;
    }

    const newTodo = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).substring(2, 5),
      text,
      completed: false,
      createdAt: Date.now()
    };
    // Prepend new todos so they appear at the top of the list
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
    return true;
  };

  const handleToggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleUpdateTodo = (id, newText) => {
    const isDuplicate = todos.some(
      (todo) => todo.id !== id && todo.text.toLowerCase().trim() === newText.toLowerCase().trim()
    );
    if (isDuplicate) {
      alert(`"${newText}" is already in your tasks list!`);
      return false;
    }

    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
    return true;
  };

  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  // 4. Select All / Bulk Actions Handlers
  const handleToggleSelectAll = (checked) => {
    const visibleTodoIds = new Set(filteredTodos.map((todo) => todo.id));
    
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        if (visibleTodoIds.has(todo.id)) {
          return { ...todo, completed: checked };
        }
        return todo;
      })
    );
  };

  const handleDeleteSelected = () => {
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
    setIsConfirmOpen(false);
  };

  const handleCancelDelete = () => {
    setIsConfirmOpen(false);
  };

  // 5. Real-Time Search Filtering Logic
  const query = searchQuery.trim().toLowerCase();
  const filteredTodos = query
    ? todos.filter((todo) => {
        const todoText = todo.text.toLowerCase();
        if (query.length === 1) {
          return todoText.startsWith(query);
        }
        return todoText.includes(query);
      })
    : todos;

  return (
    <div className="max-w-[680px] mx-auto my-[60px] px-5">
      {/* Visual Header */}
      <header className="text-center mb-6">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-violet-300 to-blue-300 bg-clip-text text-transparent inline-block">
          TaskFlow
        </h1>
        <p className="text-sm text-slate-400 mt-1.5">Stay organized and get things done</p>
      </header>

      {/* Main Todo Container Card */}
      <main className="p-[30px] mt-6 bg-[#161621]/65 backdrop-blur-md border border-white/8 rounded-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
        {/* Todo Form Input */}
        <TodoForm onAddTodo={handleAddTodo} />

        {/* Search Bar */}
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        {/* Todo List and Bulk Controls */}
        <TodoList
          todos={todos}
          filteredTodos={filteredTodos}
          searchQuery={searchQuery}
          onToggleTodo={handleToggleTodo}
          onUpdateTodo={handleUpdateTodo}
          onDeleteTodo={handleDeleteTodo}
          onToggleSelectAll={handleToggleSelectAll}
          onDeleteSelected={handleDeleteSelected}
        />
      </main>

      {/* Custom Confirmation Modal */}
      <CustomConfirm
        isOpen={isConfirmOpen}
        title="Delete Selected Tasks?"
        message="Are you sure you want to permanently delete all completed tasks? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default App;
