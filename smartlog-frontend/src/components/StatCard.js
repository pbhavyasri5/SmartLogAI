import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './StatCard.css';

/**
 * Reusable StatCard Component
 * Displays a statistic with optional trend indicator
 */
const StatCard = ({
  title,
  value,
  subtitle = '',
  icon: Icon,
  trend = null, // 'up', 'down', or null
  trendValue = null,
  color = 'info', // 'info', 'success', 'danger', 'warning'
  onClick = null,
}) => {
  return (
    <div className={`stat-card stat-card-${color}`} onClick={onClick}>
      <div className="stat-header">
        <h3 className="stat-title">{title}</h3>
        {Icon && <Icon className="stat-icon" size={28} />}
      </div>

      <div className="stat-content">
        <p className="stat-value">{value}</p>
        {subtitle && <p className="stat-subtitle">{subtitle}</p>}
      </div>

      {trend && trendValue && (
        <div className={`stat-trend trend-${trend}`}>
          {trend === 'up' ? (
            <TrendingUp size={18} />
          ) : (
            <TrendingDown size={18} />
          )}
          <span>{trendValue}%</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
