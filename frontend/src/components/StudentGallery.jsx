/**
 * StudentGallery.jsx
 * Reusable card component that displays a single student's information.
 *
 * Props:
 *  - name    {string}           Student's full name
 *  - branch  {string|undefined} Academic branch / department
 *  - year    {number}           Current year of study
 *  - avatar  {string}           Two-letter initials for the avatar
 *  - gpa     {string}           Grade Point Average
 *  - onDelete {function}        Called when the delete button is clicked
 */

import React from 'react';

// ─── Branch colour mapping ────────────────────────────────────────────────────
const BRANCH_COLORS = {
  CSE: { bg: '#e8f4fd', accent: '#2196f3', text: '#1565c0' },
  IT: { bg: '#f3e5f5', accent: '#9c27b0', text: '#6a1b9a' },
  ECE: { bg: '#e8f5e9', accent: '#4caf50', text: '#2e7d32' },
  Mechanical: { bg: '#fff3e0', accent: '#ff9800', text: '#e65100' },
  Civil: { bg: '#fce4ec', accent: '#e91e63', text: '#880e4f' },
  Biotechnology: { bg: '#e0f7fa', accent: '#00bcd4', text: '#006064' },
  default: { bg: '#f5f5f5', accent: '#9e9e9e', text: '#424242' },
};

const getBranchStyle = (branch) =>
  BRANCH_COLORS[branch] || BRANCH_COLORS.default;

// ─── Year badge label ─────────────────────────────────────────────────────────
const getYearLabel = (year) => {
  const map = { 1: '1st Year', 2: '2nd Year', 3: '3rd Year', 4: '4th Year' };
  return map[year] || `Year ${year}`;
};

// ─── Component ────────────────────────────────────────────────────────────────
const StudentGallery = ({
  name = 'Unknown Student',
  branch,
  year = 1,
  avatar = '??',
  gpa = 'N/A',
  onDelete,
}) => {
  /* Derived values */
  const resolvedBranch = branch || 'Branch Not Assigned';
  const isSenior = year > 3;
  const branchStyle = getBranchStyle(branch);

  return (
    <div className="student-card" data-senior={isSenior}>
      {/* ── Senior / Junior badge ── */}
      <div className={`seniority-badge ${isSenior ? 'senior' : 'junior'}`}>
        {isSenior ? '⭐ Senior Student' : '🎓 Junior Student'}
      </div>

      {/* ── Delete button ── */}
      {onDelete && (
        <button
          className="card-delete-btn"
          onClick={onDelete}
          aria-label={`Remove ${name}`}
          title="Remove student"
        >
          🗑
        </button>
      )}

      {/* ── Avatar ── */}
      <div
        className="avatar"
        style={{ background: `linear-gradient(135deg, ${branchStyle.accent}, ${branchStyle.text})` }}
      >
        {avatar}
      </div>

      {/* ── Name ── */}
      <h2 className="student-name">{name}</h2>

      {/* ── Branch pill ── */}
      <span
        className="branch-pill"
        style={{
          backgroundColor: branchStyle.bg,
          color: branchStyle.text,
          borderColor: branchStyle.accent,
        }}
      >
        {resolvedBranch}
      </span>

      {/* ── Stats row ── */}
      <div className="stats-row">
        <div className="stat-item">
          <span className="stat-label">Year</span>
          <span className="stat-value">{getYearLabel(year)}</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-label">GPA</span>
          <span className="stat-value">{gpa}</span>
        </div>
      </div>
    </div>
  );
};

export default StudentGallery;
