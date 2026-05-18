import React from 'react';
import './Stats.css';

function Stats({ tickets }) {
  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'OPEN').length,
    inProgress: tickets.filter(t => t.status === 'IN_PROGRESS').length,
    resolved: tickets.filter(t => t.status === 'RESOLVED').length,
    high: tickets.filter(t => t.priority === 'HIGH' || t.priority === 'CRITICAL').length,
  };

  return (
    <div className="stats-container">
      <div className="stat-card stat-total">
        <div className="stat-icon">📊</div>
        <div className="stat-info">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Tickets</div>
        </div>
      </div>

      <div className="stat-card stat-open">
        <div className="stat-icon">🆕</div>
        <div className="stat-info">
          <div className="stat-value">{stats.open}</div>
          <div className="stat-label">Open</div>
        </div>
      </div>

      <div className="stat-card stat-progress">
        <div className="stat-icon">⚙️</div>
        <div className="stat-info">
          <div className="stat-value">{stats.inProgress}</div>
          <div className="stat-label">In Progress</div>
        </div>
      </div>

      <div className="stat-card stat-resolved">
        <div className="stat-icon">✅</div>
        <div className="stat-info">
          <div className="stat-value">{stats.resolved}</div>
          <div className="stat-label">Resolved</div>
        </div>
      </div>

      <div className="stat-card stat-high">
        <div className="stat-icon">🔥</div>
        <div className="stat-info">
          <div className="stat-value">{stats.high}</div>
          <div className="stat-label">High Priority</div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
