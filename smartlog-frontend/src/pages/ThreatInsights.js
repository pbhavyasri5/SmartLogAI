import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import Alert from '../components/Alert';
import { getThreatInsights } from '../services/api';
import './ThreatInsights.css';

/**
 * ThreatInsights - display detected threats and security insights
 */
const ThreatInsights = () => {
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterSeverity, setFilterSeverity] = useState('ALL');

  useEffect(() => {
    fetchThreats();
  }, []);

  const fetchThreats = async () => {
    try {
      setLoading(true);
      const response = await getThreatInsights();
      if (response.success) {
        setThreats(response.data.threats);
      } else {
        setError(response.error || 'Failed to load threat insights');
      }
    } catch (err) {
      setError('Failed to load threat insights');
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'CRITICAL':
        return '#ef4444';
      case 'HIGH':
        return '#f59e0b';
      case 'MEDIUM':
        return '#f97316';
      default:
        return '#10b981';
    }
  };

  const getSeverityBg = (severity) => {
    switch (severity) {
      case 'CRITICAL':
        return 'rgba(239, 68, 68, 0.1)';
      case 'HIGH':
        return 'rgba(245, 158, 11, 0.1)';
      case 'MEDIUM':
        return 'rgba(249, 115, 22, 0.1)';
      default:
        return 'rgba(16, 185, 129, 0.1)';
    }
  };

  const filteredThreats = filterSeverity === 'ALL' 
    ? threats 
    : threats.filter(t => t.severity === filterSeverity);

  if (loading) return <LoadingSpinner message="Loading threat insights..." />;

  if (error) {
    return (
      <div className="threat-insights">
        <div className="container">
          <Alert type="error" title="Error" message={error} />
          <button className="btn btn-primary" onClick={fetchThreats}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="threat-insights">
      <div className="container">
        <h1>Threat Insights</h1>

        {/* Summary Stats */}
        <div className="threat-summary">
          <div className="summary-stat">
            <span className="stat-label">Total Threats</span>
            <span className="stat-value">{threats.length}</span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Critical</span>
            <span className="stat-value" style={{ color: '#ef4444' }}>
              {threats.filter(t => t.severity === 'CRITICAL').length}
            </span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">High</span>
            <span className="stat-value" style={{ color: '#f59e0b' }}>
              {threats.filter(t => t.severity === 'HIGH').length}
            </span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Medium</span>
            <span className="stat-value" style={{ color: '#f97316' }}>
              {threats.filter(t => t.severity === 'MEDIUM').length}
            </span>
          </div>
        </div>

        {/* Filter */}
        <div className="threat-filter">
          <label>Filter by Severity:</label>
          <div className="filter-buttons">
            {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'].map(severity => (
              <button
                key={severity}
                className={`filter-btn ${filterSeverity === severity ? 'active' : ''}`}
                onClick={() => setFilterSeverity(severity)}
              >
                {severity}
              </button>
            ))}
          </div>
        </div>

        {/* Threats List */}
        <div className="threats-list">
          {filteredThreats.length === 0 ? (
            <div className="no-threats">
              <p>✓ No threats detected</p>
            </div>
          ) : (
            filteredThreats.map(threat => (
              <div key={threat.id} className="threat-card">
                <div className="threat-header">
                  <div className="threat-title-section">
                    <h2 className="threat-title">{threat.title}</h2>
                    <span 
                      className="threat-type"
                      style={{ backgroundColor: getSeverityBg(threat.severity) }}
                    >
                      {threat.type.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <div 
                    className="threat-severity"
                    style={{ 
                      color: getSeverityColor(threat.severity),
                      backgroundColor: getSeverityBg(threat.severity)
                    }}
                  >
                    {threat.severity}
                  </div>
                </div>

                <p className="threat-description">{threat.description}</p>

                <div className="threat-details">
                  <div className="detail-item">
                    <span className="detail-label">Detected:</span>
                    <span className="detail-value">{threat.detectedAt}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Count:</span>
                    <span className="detail-value">{threat.count}</span>
                  </div>
                </div>

                <div className="threat-endpoints">
                  <span className="endpoints-label">Affected Endpoints:</span>
                  <div className="endpoint-list">
                    {threat.affectedEndpoints.map((endpoint, idx) => (
                      <span key={idx} className="endpoint-tag">
                        {endpoint}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="threat-recommendation">
                  <span className="rec-label">Recommendation:</span>
                  <p className="rec-text">{threat.recommendation}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreatInsights;
