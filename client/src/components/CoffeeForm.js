import React, { useState } from 'react';
import './CoffeeForm.css';

const CoffeeForm = ({ onPaymentSuccess }) => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [coffees, setCoffees] = useState(1);
  const [loading, setLoading] = useState(false);

  const COFFEE_PRICE = 50; // ₹50 per coffee
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert('Failed to load Razorpay SDK. Please check your internet connection.');
        setLoading(false);
        return;
      }

      const amount = coffees * COFFEE_PRICE;

      // Get Razorpay key
      const configResponse = await fetch(`${API_URL}/api/config/razorpay`);
      const { key } = await configResponse.json();

      // Create order
      const orderResponse = await fetch(`${API_URL}/api/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, name, message }),
      });

      const orderData = await orderResponse.json();

      // Razorpay options
      const options = {
        key: key,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Buy Me a Coffee',
        description: `${coffees} Coffee${coffees > 1 ? 's' : ''}`,
        order_id: orderData.orderId,
        handler: async function (response) {
          try {
            // Verify payment
            const verifyResponse = await fetch(`${API_URL}/api/verify-payment`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                name,
                message,
                amount: orderData.amount,
              }),
            });

            const verifyData = await verifyResponse.json();

            if (verifyData.success) {
              alert('Thank you for your support! ☕');
              setName('');
              setMessage('');
              setCoffees(1);
              onPaymentSuccess();
            } else {
              alert('Payment verification failed. Please contact support.');
            }
          } catch (error) {
            console.error('Error verifying payment:', error);
            alert('Payment verification failed. Please contact support.');
          }
        },
        prefill: {
          name: name || 'Anonymous',
        },
        theme: {
          color: '#6366F1',
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
      setLoading(false);
    } catch (error) {
      console.error('Error processing payment:', error);
      alert('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="coffee-form-container">
      <h2>Support with a Coffee</h2>
      <form onSubmit={handlePayment} className="coffee-form">
        <div className="form-group">
          <label htmlFor="name">Your Name (Optional)</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Anonymous"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message (Optional)</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Say something nice..."
            className="form-textarea"
            rows="3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="coffees">Number of Coffees</label>
          <div className="coffee-selector">
            <button
              type="button"
              onClick={() => setCoffees(Math.max(1, coffees - 1))}
              className="coffee-btn"
              disabled={coffees <= 1}
            >
              -
            </button>
            <div className="coffee-display">
              <span className="coffee-icon">☕</span>
              <span className="coffee-count">× {coffees}</span>
            </div>
            <button
              type="button"
              onClick={() => setCoffees(coffees + 1)}
              className="coffee-btn"
            >
              +
            </button>
          </div>
        </div>

        <div className="total-amount">
          Total: ₹{coffees * COFFEE_PRICE}
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Processing...' : `Buy ${coffees} Coffee${coffees > 1 ? 's' : ''}`}
        </button>
      </form>
    </div>
  );
};

export default CoffeeForm;
