import React, { useState } from 'react';
import './Settings.css';

/**
 * Settings - application configuration and preferences
 */
const Settings = () => {
  const [theme, setTheme] = useState('dark');
  const [apiUrl, setApiUrl] = useState('http://localhost:5000');
  const [logRetention, setLogRetention] = useState('30');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleThemeChange = (e) => {
    const newTheme = e.target.value;
    setTheme(newTheme);
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleSave = () => {
    // Save settings to localStorage
    localStorage.setItem('appSettings', JSON.stringify({
      theme,
      apiUrl,
      logRetention,
      autoRefresh,
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    setTheme('dark');
    setApiUrl('http://localhost:5000');
    setLogRetention('30');
    setAutoRefresh(true);
  };

  return (
    <div className="settings">
      <div className="container">
        <h1>Settings</h1>

        <div className="settings-grid">
          {/* Theme Section */}
          <div className="settings-section">
            <h2>Appearance</h2>
            
            <div className="setting-item">
              <label htmlFor="theme">Theme</label>
              <select 
                id="theme" 
                value={theme} 
                onChange={handleThemeChange}
                className="select-input"
              >
                <option value="dark">Dark (Default)</option>
                <option value="light">Light</option>
              </select>
              <p className="setting-hint">Choose your preferred color scheme</p>
            </div>
          </div>

          {/* API Configuration Section */}
          <div className="settings-section">
            <h2>API Configuration</h2>
            
            <div className="setting-item">
              <label htmlFor="apiUrl">API Endpoint</label>
              <input 
                id="apiUrl" 
                type="text" 
                value={apiUrl} 
                onChange={(e) => setApiUrl(e.target.value)}
                className="text-input"
                placeholder="http://localhost:5000"
              />
              <p className="setting-hint">Backend server URL for API calls</p>
            </div>
          </div>

          {/* Log Management Section */}
          <div className="settings-section">
            <h2>Log Management</h2>
            
            <div className="setting-item">
              <label htmlFor="logRetention">Log Retention (days)</label>
              <input 
                id="logRetention" 
                type="number" 
                value={logRetention} 
                onChange={(e) => setLogRetention(e.target.value)}
                className="text-input"
                min="1"
                max="365"
              />
              <p className="setting-hint">How long to keep logs in the system (1-365 days)</p>
            </div>

            <div className="setting-item">
              <label htmlFor="autoRefresh">Auto Refresh Dashboard</label>
              <div className="toggle-switch">
                <input 
                  id="autoRefresh" 
                  type="checkbox" 
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                  className="toggle-input"
                />
                <span className="toggle-slider"></span>
              </div>
              <p className="setting-hint">Automatically refresh dashboard data every 30 seconds</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="settings-actions">
          <button className="btn btn-primary" onClick={handleSave}>
            Save Settings
          </button>
          <button className="btn btn-secondary" onClick={handleReset}>
            Reset to Defaults
          </button>
        </div>

        {/* Success Message */}
        {saved && (
          <div className="success-message">
            ✓ Settings saved successfully
          </div>
        )}

        {/* Additional Info Section */}
        <div className="settings-info">
          <h2>System Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Application</span>
              <span className="info-value">SmartLog AI v1.0</span>
            </div>
            <div className="info-item">
              <span className="info-label">Version</span>
              <span className="info-value">1.0.0</span>
            </div>
            <div className="info-item">
              <span className="info-label">Last Updated</span>
              <span className="info-value">2024-03-24</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
