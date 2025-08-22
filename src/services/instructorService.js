import api from './api';

export const getInstructors = () => api.get('/instructors');
export const getInstructorById = (id) => api.get(`/instructors/${id}`);
export const createInstructor = (instructor) => api.post('/instructors', instructor);
export const updateInstructor = (id, instructor) => api.put(`/instructors/${id}`, instructor);
export const deleteInstructor = (id) => api.delete(`/instructors/${id}`);
