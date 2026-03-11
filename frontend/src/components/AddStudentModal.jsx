/**
 * AddStudentModal.jsx
 * Modal form for adding a new student to the portal.
 * Props:
 *  - onClose   {function}  called when the modal is dismissed
 *  - onSuccess {function}  called with the new student object on success
 */

import React, { useState } from 'react';
import { createStudent } from '../services/studentService';

const BRANCHES = ['CSE', 'IT', 'ECE', 'Mechanical', 'Civil', 'Biotechnology'];

const AddStudentModal = ({ onClose, onSuccess }) => {
    const [form, setForm] = useState({ name: '', branch: '', year: '1', gpa: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.name.trim()) {
            setError('Student name is required.');
            return;
        }

        setLoading(true);
        try {
            const res = await createStudent({
                name: form.name.trim(),
                branch: form.branch || undefined,
                year: parseInt(form.year),
                gpa: form.gpa.trim() || undefined,
            });
            onSuccess(res.data);
            onClose();
        } catch (err) {
            setError(err.message || 'Failed to add student. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Close when clicking the backdrop
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div className="modal-overlay" onClick={handleBackdropClick}>
            <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">

                {/* ── Header ── */}
                <div className="modal-header">
                    <h2 id="modal-title" className="modal-title">➕ Add New Student</h2>
                    <button className="modal-close" onClick={onClose} aria-label="Close modal">✕</button>
                </div>

                {/* ── Error banner ── */}
                {error && <div className="modal-error">{error}</div>}

                {/* ── Form ── */}
                <form onSubmit={handleSubmit} className="modal-form" noValidate>

                    <div className="form-group">
                        <label className="form-label" htmlFor="name">Full Name <span className="required">*</span></label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            className="form-input"
                            placeholder="e.g. Arjun Kumar"
                            value={form.name}
                            onChange={handleChange}
                            autoFocus
                            maxLength={60}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="branch">Branch / Department</label>
                        <select
                            id="branch"
                            name="branch"
                            className="form-input"
                            value={form.branch}
                            onChange={handleChange}
                        >
                            <option value="">— Select Branch (optional) —</option>
                            {BRANCHES.map((b) => (
                                <option key={b} value={b}>{b}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="year">Year <span className="required">*</span></label>
                            <select
                                id="year"
                                name="year"
                                className="form-input"
                                value={form.year}
                                onChange={handleChange}
                            >
                                <option value="1">1st Year</option>
                                <option value="2">2nd Year</option>
                                <option value="3">3rd Year</option>
                                <option value="4">4th Year</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="gpa">GPA</label>
                            <input
                                id="gpa"
                                name="gpa"
                                type="text"
                                className="form-input"
                                placeholder="e.g. 8.5"
                                value={form.gpa}
                                onChange={handleChange}
                                maxLength={5}
                            />
                        </div>
                    </div>

                    {parseInt(form.year) > 3 && (
                        <div className="modal-hint senior-hint">⭐ This student will be marked as <strong>Senior</strong></div>
                    )}
                    {parseInt(form.year) <= 3 && (
                        <div className="modal-hint junior-hint">🎓 This student will be marked as <strong>Junior</strong></div>
                    )}

                    <div className="modal-actions">
                        <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Adding…' : 'Add Student'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default AddStudentModal;
