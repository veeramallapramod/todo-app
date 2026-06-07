import axios from 'axios';

const api = axios.create({ baseURL: 'https://todo-app-kuc0.onrender.com/api' });

export const getTasks = (filter = 'all') =>
  api.get(`/tasks${filter !== 'all' ? `?filter=${filter}` : ''}`);

export const createTask = (title) => api.post('/tasks', { title });

export const updateTask = (id, data) => api.put(`/tasks/${id}`, data);

export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export const clearCompleted = () => api.delete('/tasks');
