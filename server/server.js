const express = require('express');
const Razorpay = require('razorpay');
const cors = require('cors');
const crypto = require('crypto');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// In-memory storage for donations (replace with database in production)
const donations = [];

// Routes

// Get Razorpay key for frontend
app.get('/api/config/razorpay', (req, res) => {
  res.json({
    key: process.env.RAZORPAY_KEY_ID,
  });
});

// Create Razorpay order
app.post('/api/create-order', async (req, res) => {
  try {
    const { amount, name, message } = req.body;

    // Validate amount
    if (!amount || amount < 1) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const options = {
      amount: amount * 100, // Convert to paise (smallest currency unit)
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
      notes: {
        name: name || 'Anonymous',
        message: message || '',
      },
    };

    const order = await razorpay.orders.create(options);
    
    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Verify payment
app.post('/api/verify-payment', async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      name,
      message,
      amount,
    } = req.body;

    // Verify signature
    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest('hex');

    if (razorpay_signature === expectedSign) {
      // Payment is verified
      const donation = {
        id: razorpay_payment_id,
        orderId: razorpay_order_id,
        name: name || 'Anonymous',
        message: message || '',
        amount: amount / 100, // Convert back to rupees
        date: new Date().toISOString(),
        verified: true,
      };

      donations.push(donation);

      res.json({
        success: true,
        message: 'Payment verified successfully',
        donation,
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Invalid signature',
      });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ error: 'Failed to verify payment' });
  }
});

// Get recent donations
app.get('/api/donations', (req, res) => {
  const recentDonations = donations
    .slice(-10)
    .reverse()
    .map(({ name, message, amount, date }) => ({
      name,
      message,
      amount,
      date,
    }));
  
  res.json(recentDonations);
});

// Get donation statistics
app.get('/api/stats', (req, res) => {
  const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);
  const totalDonations = donations.length;

  res.json({
    totalAmount,
    totalDonations,
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
