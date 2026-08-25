import api from './axios';

export const getSummary = () => api.get('/reports/summary');
export const getCategoryBreakdown = () => api.get('/reports/category-breakdown');