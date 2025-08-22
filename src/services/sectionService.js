import api from './api';

export const getSections = () => api.get('/sections');
export const getSectionById = (id) => api.get(`/sections/${id}`);
export const createSection = (section) => api.post('/sections', section);
export const updateSection = (id, section) => api.put(`/sections/${id}`, section);
export const deleteSection = (id) => api.delete(`/sections/${id}`);
