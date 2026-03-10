import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskFilter from './components/TaskFilter';
import { fetchTasks, createTask, updateTask, deleteTask, toggleTask } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(function () {
    loadTasksFromServer();
  }, []);

  async function loadTasksFromServer() {
    try {
      setLoading(true);
      setError('');
      const data = await fetchTasks(); 
      setTasks(data);
    } catch (err) {
      setError('Could not load tasks. Make sure the backend is running on port 4000.'); 
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(taskData) {
    try {
      setError('');
      if (editingTask) {
        const updated = await updateTask(editingTask.id, taskData);
        setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
        setEditingTask(null);
      } else {
        const created = await createTask(taskData);
        setTasks(prev => [...prev, created]);
      }
    } catch (err) {
      setError('Failed to save task.');
    }
  }

  async function handleToggle(id) {
    try {
      const toggled = await toggleTask(id); 
      setTasks(prev => prev.map(t => t.id === toggled.id ? toggled : t));
    } catch (err) {
      setError('Failed to toggle status.');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure?")) return; 
    try {
      await deleteTask(id); 
      setTasks(prev => prev.filter(t => t.id !== id));
      if (editingTask?.id === id) setEditingTask(null);
    } catch (err) {
      setError('Failed to delete task.');
    }
  }

  // Helpers
  const filteredTasks = tasks.filter(t => {
    if (filter === 'completed') return t.completed;
    if (filter === 'pending') return !t.completed;
    return true; 
  });

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="task-summary">
          {tasks.length} total &middot; {completedCount} done &middot; {tasks.length - completedCount} pending
        </p>
      </header>

      <main className="app-main">
        <TaskForm
          onSubmit={handleSubmit}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        {error && <div className="error-message">{error}</div>}

        <div className="list-section">
          <TaskFilter currentFilter={filter} onFilterChange={setFilter} />

          {loading ? (
            <div className="loading">Loading...</div>
          ) : (
            <TaskList
              tasks={filteredTasks}
              onToggle={handleToggle}
              onEdit={setEditingTask}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;