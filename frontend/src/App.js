import React, { useState, useEffect, useCallback } from 'react';
import TaskItem from './components/TaskItem';
import { getTasks, createTask, updateTask, deleteTask, clearCompleted } from './api';
import './App.css';

const FILTERS = ['all', 'active', 'completed'];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await getTasks(filter);
      setTasks(data);
    } catch {
      setError('Could not connect to server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleAdd = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    try {
      const { data } = await createTask(trimmed);
      setInput('');
      if (filter === 'completed') {
        setFilter('all');
      } else {
        setTasks((prev) => [data, ...prev]);
      }
    } catch {
      setError('Failed to add task.');
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      const { data } = await updateTask(id, { completed });
      if (filter === 'all') {
        setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
      } else {
        setTasks((prev) => prev.filter((t) => t._id !== id));
      }
    } catch {
      setError('Failed to update task.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setError('Failed to delete task.');
    }
  };

  const handleEdit = async (id, title) => {
    try {
      const { data } = await updateTask(id, { title });
      setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    } catch {
      setError('Failed to update task.');
    }
  };

  const handleClearCompleted = async () => {
    try {
      await clearCompleted();
      setTasks((prev) => prev.filter((t) => !t.completed));
    } catch {
      setError('Failed to clear completed tasks.');
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const activeCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="logo">
            <span className="logo-dot" />
            TaskFlow
          </div>
          <p className="header-sub">Stay focused. Ship things.</p>
        </header>

        {/* Add Task Form */}
        <form className="add-form" onSubmit={handleAdd}>
          <input
            className="add-input"
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={200}
          />
          <button className="add-btn" type="submit" disabled={!input.trim()}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            Add
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="error-banner">
            ⚠ {error}
            <button onClick={() => setError('')}>✕</button>
          </div>
        )}

        {/* Stats + Filter */}
        <div className="toolbar">
          <div className="stats">
            <span className="stat"><strong>{activeCount}</strong> left</span>
            {completedCount > 0 && (
              <span className="stat completed-stat"><strong>{completedCount}</strong> done</span>
            )}
          </div>
          <div className="filters">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`filter-btn ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Task List */}
        <div className="task-list">
          {loading ? (
            <div className="empty-state">
              <div className="spinner" />
              <p>Loading tasks…</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                {filter === 'completed' ? '🎉' : filter === 'active' ? '✨' : '📋'}
              </div>
              <p>
                {filter === 'completed'
                  ? 'No completed tasks yet'
                  : filter === 'active'
                  ? "Nothing active — you're all caught up!"
                  : 'No tasks yet. Add one above!'}
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))
          )}
        </div>

        {/* Footer */}
        {completedCount > 0 && filter !== 'active' && (
          <div className="footer">
            <button className="clear-btn" onClick={handleClearCompleted}>
              Clear {completedCount} completed
            </button>
          </div>
        )}

        <p className="hint">Double-click a task to edit it</p>
      </div>
    </div>
  );
}
