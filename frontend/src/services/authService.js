/**
 * authService.js
 * Handles login, logout, and token management.
 */

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'sp_token';
const USER_KEY = 'sp_user';

/** Store token and user after successful login */
export const saveAuth = (token, user) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
};

/** Get stored JWT token */
export const getToken = () => localStorage.getItem(TOKEN_KEY);

/** Get stored user object */
export const getUser = () => {
    const u = localStorage.getItem(USER_KEY);
    return u ? JSON.parse(u) : null;
};

/** Check if a token exists (basic auth check) */
export const isAuthenticated = () => !!getToken();

/** Clear all auth data */
export const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
};

/**
 * Login — POST /api/auth/login
 * @param {string} username
 * @param {string} password
 * @returns {{ token, user }}
 */
export const login = async (username, password) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Login failed. Please try again.');
    }

    saveAuth(data.token, data.user);
    return data;
};
