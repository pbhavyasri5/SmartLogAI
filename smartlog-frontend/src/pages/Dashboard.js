import React, { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import LoadingSpinner from '../components/LoadingSpinner';
import Alert from '../components/Alert';
import { getDashboardData } from '../services/api';
import './Dashboard.css';

/**
 * Dashboard - overview with basic statistics and requests chart
 */
const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await getDashboardData();
      if (response.success) {
        setData(response.data);
      } else {
        setError(response.error || 'Failed to load dashboard');
      }
    } catch (err) {
      setError('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading dashboard..." />;

  if (error) {
    return (
      <div className="dashboard">
        <div className="container">
          <Alert type="error" title="Error" message={error} />
          <button className="btn btn-primary" onClick={fetchData}>Retry</button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { summary, requestsPerEndpoint } = data;
  const threatLevel = summary.threatScoreValue > 70 ? 'HIGH' : summary.threatScoreValue > 40 ? 'MEDIUM' : 'LOW';

  return (
    <div className="dashboard">
      <div className="container">
        <h1>Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-box">
            <h3>Total Requests</h3>
            <p className="stat-value">{summary.totalRequests.toLocaleString()}</p>
            <p className="stat-detail">Last 24 hours</p>
          </div>

          <div className="stat-box">
            <h3>Suspicious IPs</h3>
            <p className="stat-value" style={{ color: '#ef4444' }}>{summary.suspiciousIPs}</p>
            <p className="stat-detail">Detected</p>
          </div>

          <div className="stat-box">
            <h3>Threat Level</h3>
            <p className="stat-value" style={{ color: threatLevel === 'HIGH' ? '#ef4444' : threatLevel === 'MEDIUM' ? '#f59e0b' : '#10b981' }}>
              {threatLevel}
            </p>
            <p className="stat-detail">Score: {summary.threatScoreValue}/100</p>
          </div>

          <div className="stat-box">
            <h3>Safe Traffic</h3>
            <p className="stat-value" style={{ color: '#10b981' }}>
              {summary.totalRequests > 0 ? ((summary.normalRequests / summary.totalRequests) * 100).toFixed(1) : 0}%
            </p>
            <p className="stat-detail">Normal</p>
          </div>
        </div>

        <div className="chart-wrapper">
          <h2>Requests Per Endpoint</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={requestsPerEndpoint}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="endpoint" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip contentStyle={{ backgroundColor: '#1a1f2e', border: '1px solid #374151', borderRadius: '6px' }} />
              <Bar dataKey="requests" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
