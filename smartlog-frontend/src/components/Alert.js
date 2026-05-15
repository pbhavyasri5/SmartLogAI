import React from 'react';
import './Alert.css';

/**
 * Alert Component
 * Displays alerts with different types: error, success, info, warning
 */
const Alert = ({ type = 'info', title, message, onClose }) => {
  const icons = {
    error: '❌',
    success: '✓',
    info: 'ℹ️',
    warning: '⚠️',
  };

  return (
    <div className={`alert alert-${type}`}>
      <div className="alert-icon">{icons[type]}</div>
      <div className="alert-content">
        {title && <h4 className="alert-title">{title}</h4>}
        {message && <p className="alert-message">{message}</p>}
      </div>
      {onClose && (
        <button className="alert-close" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
};

export default Alert;
