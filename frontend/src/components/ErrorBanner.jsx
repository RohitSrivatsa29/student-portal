/**
 * ErrorBanner.jsx
 * Displayed when the API request fails.
 */

import React from 'react';

const ErrorBanner = ({ message, onRetry }) => (
  <div className="error-banner">
    <span className="error-icon">⚠️</span>
    <div>
      <p className="error-title">Failed to load students</p>
      <p className="error-message">{message}</p>
    </div>
    {onRetry && (
      <button className="retry-btn" onClick={onRetry}>
        Retry
      </button>
    )}
  </div>
);

export default ErrorBanner;
