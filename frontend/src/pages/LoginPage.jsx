/**
 * LoginPage.jsx
 * Premium login page for the Student Portal.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService';

const LoginPage = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.username.trim() || !form.password) {
            setError('Please enter both username and password.');
            return;
        }

        setLoading(true);
        try {
            await login(form.username.trim(), form.password);
            navigate('/', { replace: true });
        } catch (err) {
            setError(err.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* Animated background blobs */}
            <div className="login-blob blob-1" />
            <div className="login-blob blob-2" />
            <div className="login-blob blob-3" />

            <div className="login-card">

                {/* ── Logo ── */}
                <div className="login-logo-wrap">
                    <div className="login-logo-mark">SP</div>
                </div>

                <h1 className="login-title">Student Portal</h1>
                <p className="login-subtitle">Sign in to access the dashboard</p>

                {/* ── Error ── */}
                {error && (
                    <div className="login-error" role="alert">
                        ⚠️ {error}
                    </div>
                )}

                {/* ── Form ── */}
                <form onSubmit={handleSubmit} className="login-form" noValidate>

                    <div className="form-group">
                        <label className="form-label" htmlFor="username">Username</label>
                        <div className="input-icon-wrap">
                            <span className="input-icon">👤</span>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                className="login-input"
                                placeholder="Enter username"
                                value={form.username}
                                onChange={handleChange}
                                autoComplete="username"
                                autoFocus
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="password">Password</label>
                        <div className="input-icon-wrap">
                            <span className="input-icon">🔑</span>
                            <input
                                id="password"
                                name="password"
                                type={showPass ? 'text' : 'password'}
                                className="login-input"
                                placeholder="Enter password"
                                value={form.password}
                                onChange={handleChange}
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                className="toggle-pass"
                                onClick={() => setShowPass((v) => !v)}
                                aria-label="Toggle password visibility"
                            >
                                {showPass ? '🙈' : '👁️'}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="login-spinner" />
                        ) : (
                            '→  Sign In'
                        )}
                    </button>

                </form>

            </div>
        </div>
    );
};

export default LoginPage;
