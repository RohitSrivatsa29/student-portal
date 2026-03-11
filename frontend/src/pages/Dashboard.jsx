/**
 * Dashboard.jsx
 * Main page that fetches student data and renders the gallery grid.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentGallery from '../components/StudentGallery';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';
import AddStudentModal from '../components/AddStudentModal';
import { fetchAllStudents, deleteStudent } from '../services/studentService';
import { logout, getUser } from '../services/authService';

const Dashboard = () => {
  const navigate = useNavigate();
  const currentUser = getUser();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterYear, setFilterYear] = useState('all');
  const [showModal, setShowModal] = useState(false);

  // ── Logout ──────────────────────────────────────────────────────────────────
  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  // ── Fetch data ──────────────────────────────────────────────────────────────
  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchAllStudents();
      setStudents(response.data);
    } catch (err) {
      setError(err.message || 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadStudents(); }, [loadStudents]);

  // ── Add student callback ─────────────────────────────────────────────────────
  const handleStudentAdded = (newStudent) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  // ── Delete student callback ──────────────────────────────────────────────────
  const handleDeleteStudent = async (id) => {
    try {
      await deleteStudent(id);
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      alert('Failed to delete student: ' + err.message);
    }
  };

  // ── Derived state ───────────────────────────────────────────────────────────
  const filtered = students.filter((s) => {
    const matchesName = s.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesYear = filterYear === 'all' || String(s.year) === filterYear;
    return matchesName && matchesYear;
  });

  const seniorCount = students.filter((s) => s.year > 3).length;
  const juniorCount = students.length - seniorCount;

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="dashboard">

      {/* ─── Add Student Modal ─── */}
      {showModal && (
        <AddStudentModal
          onClose={() => setShowModal(false)}
          onSuccess={handleStudentAdded}
        />
      )}

      {/* ─── Header ─── */}
      <header className="portal-header">
        <div className="header-inner">
          <div className="header-logo">
            <div className="logo-mark">SP</div>
            <div>
              <h1 className="portal-title">Student Portal</h1>
              <p className="portal-subtitle">College Information System</p>
            </div>
          </div>
          <div className="header-right">
            <div className="header-stats">
              <div className="hstat"><span className="hstat-num">{students.length}</span><span className="hstat-lbl">Total</span></div>
              <div className="hstat"><span className="hstat-num">{seniorCount}</span><span className="hstat-lbl">Seniors</span></div>
              <div className="hstat"><span className="hstat-num">{juniorCount}</span><span className="hstat-lbl">Juniors</span></div>
            </div>
            <div className="header-user">
              <span className="header-username">👤 {currentUser?.name || 'Admin'}</span>
              <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Controls ─── */}
      <div className="controls-bar">
        <input
          type="text"
          className="search-input"
          placeholder="🔍  Search by name…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          className="filter-select"
          value={filterYear}
          onChange={(e) => setFilterYear(e.target.value)}
        >
          <option value="all">All Years</option>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>
        <button
          className="btn-add-student"
          onClick={() => setShowModal(true)}
        >
          ➕ Add Student
        </button>
      </div>

      {/* ─── Content ─── */}
      <main className="gallery-main">
        {loading && <LoadingSpinner />}

        {!loading && error && (
          <ErrorBanner message={error} onRetry={loadStudents} />
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">
            <p className="empty-icon">🎓</p>
            <p className="empty-text">No students match your search.</p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="student-grid">
            {filtered.map((student) => (
              <StudentGallery
                key={student.id}
                name={student.name}
                branch={student.branch}
                year={student.year}
                avatar={student.avatar}
                gpa={student.gpa}
                onDelete={() => handleDeleteStudent(student.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* ─── Footer ─── */}
      <footer className="portal-footer">
        <p>© {new Date().getFullYear()} Student Information Portal &nbsp;·&nbsp; Built with React &amp; Node.js</p>
      </footer>
    </div>
  );
};

export default Dashboard;
