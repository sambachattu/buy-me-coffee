import React, { useState, useEffect } from 'react';
import './App.css';
import CoffeeForm from './components/CoffeeForm';
import DonationList from './components/DonationList';
import Stats from './components/Stats';

function App() {
  const [donations, setDonations] = useState([]);
  const [stats, setStats] = useState({ totalAmount: 0, totalDonations: 0 });

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const fetchDonations = async () => {
    try {
      const response = await fetch(`${API_URL}/api/donations`);
      const data = await response.json();
      setDonations(data);
    } catch (error) {
      console.error('Error fetching donations:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/api/stats`);
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    fetchDonations();
    fetchStats();
  }, []);

  const handlePaymentSuccess = () => {
    fetchDonations();
    fetchStats();
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>☕ Buy Me a Coffee</h1>
          <p className="subtitle">Support my work with a coffee!</p>
        </header>

        <Stats stats={stats} />

        <div className="main-content">
          <CoffeeForm onPaymentSuccess={handlePaymentSuccess} />
          <DonationList donations={donations} />
        </div>

        <footer className="footer">
          <p>Powered by Razorpay 💙</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
