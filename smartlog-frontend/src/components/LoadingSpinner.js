import React from 'react';
import './LoadingSpinner.css';

/**
 * Loading Spinner Component
 * Shows while data is being fetched
 */
const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>{message}</p>
    </div>
  );
};

export default LoadingSpinner;
