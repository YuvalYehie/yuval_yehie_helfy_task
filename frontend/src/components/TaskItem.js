import React from 'react';

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  // Color mapping for priorities
  var priorityColors = {
    high: '#e74c3c',
    medium: '#f39c12',
    low: '#27ae60'
  };

  function handleDelete() {
    var confirmed = window.confirm('Are you sure you want to delete "' + task.title + '"?');
    if (confirmed) {
      onDelete(task.id);
    }
  }

  // Format the date 
  var dateStr = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className={'task-item' + (task.completed ? ' completed' : '')}>
      <div className="task-header">
        <span
          className="priority-badge"
          style={{ backgroundColor: priorityColors[task.priority] }}
        >
          {task.priority}
        </span>
        <span className="task-date">{dateStr}</span>
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-actions">
        <button
          className={'btn btn-toggle' + (task.completed ? ' done' : '')}
          onClick={function () { onToggle(task.id); }}
        >
          {task.completed ? 'Undo' : 'Complete'}
        </button>
        <button
          className="btn btn-edit"
          onClick={function () { onEdit(task); }}
        >
          Edit
        </button>
        <button
          className="btn btn-delete"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
