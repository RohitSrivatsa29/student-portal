/**
 * studentService.js
 * API service layer — all backend calls go through here.
 * Attaches Authorization header with JWT token on every request.
 */

import { getToken } from './authService';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/** Build Authorization header from stored token */
const authHeader = () => {
  const token = getToken();
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

/** Generic GET wrapper */
const apiFetch = async (endpoint) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { ...authHeader() },
  });
  if (!response.ok) throw new Error(`API Error ${response.status}: ${response.statusText}`);
  return response.json();
};

/** Generic POST wrapper */
const apiPost = async (endpoint, body) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `API Error ${response.status}`);
  }
  return response.json();
};

/** Generic DELETE wrapper */
const apiDelete = async (endpoint) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'DELETE',
    headers: { ...authHeader() },
  });
  if (!response.ok) throw new Error(`API Error ${response.status}: ${response.statusText}`);
  return response.json();
};

/** Fetch all students */
export const fetchAllStudents = () => apiFetch('/students');

/** Fetch a single student by ID */
export const fetchStudentById = (id) => apiFetch(`/students/${id}`);

/** Create a new student */
export const createStudent = (data) => apiPost('/students', data);

/** Delete a student by ID */
export const deleteStudent = (id) => apiDelete(`/students/${id}`);
