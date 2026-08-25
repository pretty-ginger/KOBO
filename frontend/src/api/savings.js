import api from './axios';

export const getSavingsGoals = () => api.get('/savings-goals');
export const createSavingsGoal = (data) => api.post('/savings-goals', data);
export const updateSavingsGoal = (id, data) => api.put(`/savings-goals/${id}`, data);
export const deleteSavingsGoal = (id) => api.delete(`/savings-goals/${id}`);
