const API_URL = 'http://localhost:4000/api/tasks';

// Fetch all tasks from the server
export async function fetchTasks() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch tasks');
  }
  return response.json();
}

// Create a new task
export async function createTask(taskData) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(taskData)
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to create task');
  }
  return response.json();
}

// Update an existing task
export async function updateTask(id, taskData) {
  const response = await fetch(API_URL + '/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(taskData)
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to update task');
  }
  return response.json();
}

// Delete a task
export async function deleteTask(id) {
  const response = await fetch(API_URL + '/' + id, {
    method: 'DELETE'
  });
  if (!response.ok) {
    throw new Error('Failed to delete task');
  }
  return response.json();
}

// Toggle a task's completed status
export async function toggleTask(id) {
  const response = await fetch(API_URL + '/' + id + '/toggle', {
    method: 'PATCH'
  });
  if (!response.ok) {
    throw new Error('Failed to toggle task');
  }
  return response.json();
}
