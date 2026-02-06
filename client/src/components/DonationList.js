import React from 'react';
import './DonationList.css';

const DonationList = ({ donations }) => {
  if (donations.length === 0) {
    return (
      <div className="donation-list-container">
        <h2>Recent Supporters</h2>
        <p className="no-donations">Be the first to buy a coffee! ☕</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="donation-list-container">
      <h2>Recent Supporters</h2>
      <div className="donation-list">
        {donations.map((donation, index) => (
          <div key={index} className="donation-item">
            <div className="donation-header">
              <span className="donation-name">{donation.name}</span>
              <span className="donation-amount">₹{donation.amount}</span>
            </div>
            {donation.message && (
              <p className="donation-message">"{donation.message}"</p>
            )}
            <span className="donation-date">{formatDate(donation.date)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonationList;
