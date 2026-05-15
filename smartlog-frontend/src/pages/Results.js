import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import Alert from '../components/Alert';
import { getAnalysisResults } from '../services/api';
import './Results.css';

/**
 * Results - Detailed IP analysis with filtering and search
 */
const Results = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async (filters = {}) => {
    try {
      setLoading(true);
      const response = await getAnalysisResults(filters);
      if (response.success) {
        setData(response.data);
      } else {
        setError(response.error || 'Failed to load analysis results');
      }
    } catch (err) {
      setError('Failed to load analysis results');
    } finally {
      setLoading(false);
    }
  };

  const filteredData = data.filter((item) => {
    const matchesSearch = item.ip.includes(searchTerm);
    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status);
    if (status !== 'ALL') {
      fetchResults({ status });
    }
  };

  const getThreatColor = (score) => {
    if (score >= 80) return '#ef4444';
    if (score >= 60) return '#f59e0b';
    return '#10b981';
  };

  const getStatusClass = (status) => {
    if (status === 'SUSPICIOUS') return 'danger';
    if (status === 'WARNING') return 'warning';
    return 'success';
  };

  if (loading) return <LoadingSpinner message="Loading analysis results..." />;

  return (
    <div className="results-page">
      <div className="container">
        <h1>Analysis Results</h1>

        {error && (
          <Alert
            type="error"
            title="Error"
            message={error}
            onClose={() => setError(null)}
          />
        )}

        {/* Search & Filter */}
        <div className="results-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by IP address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${statusFilter === 'ALL' ? 'active' : ''}`}
              onClick={() => handleStatusFilterChange('ALL')}
            >
              All ({data.length})
            </button>
            <button
              className={`filter-btn danger ${statusFilter === 'SUSPICIOUS' ? 'active' : ''}`}
              onClick={() => handleStatusFilterChange('SUSPICIOUS')}
            >
              Suspicious ({data.filter((d) => d.status === 'SUSPICIOUS').length})
            </button>
            <button
              className={`filter-btn warning ${statusFilter === 'WARNING' ? 'active' : ''}`}
              onClick={() => handleStatusFilterChange('WARNING')}
            >
              Warning ({data.filter((d) => d.status === 'WARNING').length})
            </button>
            <button
              className={`filter-btn success ${statusFilter === 'NORMAL' ? 'active' : ''}`}
              onClick={() => handleStatusFilterChange('NORMAL')}
            >
              Normal ({data.filter((d) => d.status === 'NORMAL').length})
            </button>
          </div>
        </div>

        {/* Results Table */}
        <div className="table-wrapper">
          {filteredData.length > 0 ? (
            <table className="results-table">
              <thead>
                <tr>
                  <th>IP Address</th>
                  <th>Requests</th>
                  <th>Threat Score</th>
                  <th>Status</th>
                  <th>Last Seen</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item) => (
                  <tr key={item.id} className={`${item.status.toLowerCase()}-row`}>
                    <td className="ip-cell">
                      <code>{item.ip}</code>
                    </td>
                    <td>{item.requestCount.toLocaleString()}</td>
                    <td>
                      <div className="threat-score">
                        <div
                          className="threat-bar"
                          style={{
                            width: `${item.threatScore}%`,
                            backgroundColor: getThreatColor(item.threatScore),
                          }}
                        ></div>
                        <span>{item.threatScore}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${getStatusClass(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>{item.lastSeen}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="no-results">
              <h3>No results found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>

        {/* Summary Stats */}
        <div className="summary-stats">
          <div className="stat">
            <span className="label">Total IPs:</span>
            <span className="value">{data.length}</span>
          </div>
          <div className="stat">
            <span className="label">Suspicious:</span>
            <span className="value danger">{data.filter((d) => d.status === 'SUSPICIOUS').length}</span>
          </div>
          <div className="stat">
            <span className="label">Warning:</span>
            <span className="value warning">{data.filter((d) => d.status === 'WARNING').length}</span>
          </div>
          <div className="stat">
            <span className="label">Safe:</span>
            <span className="value success">{data.filter((d) => d.status === 'NORMAL').length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
