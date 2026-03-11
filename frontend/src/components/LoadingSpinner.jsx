/**
 * LoadingSpinner.jsx
 * Animated loading state displayed while the API call is in flight.
 */

import React from 'react';

const LoadingSpinner = () => (
  <div className="loading-container">
    <div className="spinner" />
    <p className="loading-text">Fetching student records…</p>
  </div>
);

export default LoadingSpinner;
