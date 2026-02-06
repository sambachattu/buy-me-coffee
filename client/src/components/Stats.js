import React from 'react';
import './Stats.css';

const Stats = ({ stats }) => {
  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-icon">💰</div>
        <div className="stat-content">
          <div className="stat-value">₹{stats.totalAmount}</div>
          <div className="stat-label">Total Raised</div>
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-icon">☕</div>
        <div className="stat-content">
          <div className="stat-value">{stats.totalDonations}</div>
          <div className="stat-label">Total Coffees</div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
