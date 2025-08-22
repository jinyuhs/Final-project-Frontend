import api from './api';

export const getFaculties = () => api.get('/faculties');
export const getFacultyById = (id) => api.get(`/faculties/${id}`);
export const createFaculty = (faculty) => api.post('/faculties', faculty);
export const updateFaculty = (id, faculty) => api.put(`/faculties/${id}`, faculty);
export const deleteFaculty = (id) => api.delete(`/faculties/${id}`);
