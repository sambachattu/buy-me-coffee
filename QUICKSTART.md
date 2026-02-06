# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Get Razorpay Account (2 minutes)

1. Go to https://razorpay.com
2. Click "Sign Up" and create an account
3. Navigate to **Settings → API Keys**
4. Click "Generate Test Key"
5. Copy your **Key ID** and **Key Secret**

### Step 2: Setup Backend (1 minute)

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` file and paste your Razorpay credentials:
```
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxx
PORT=5000
```

Start server:
```bash
npm run dev
```

✅ Server running at http://localhost:5000

### Step 3: Setup Frontend (1 minute)

Open a new terminal:

```bash
cd client
npm install
npm start
```

✅ App running at http://localhost:3000

### Step 4: Test Payment (1 minute)

1. Open http://localhost:3000 in your browser
2. Enter your name and message (optional)
3. Select number of coffees
4. Click "Buy Coffee"
5. In Razorpay popup, use test card:
   - Card: 4111 1111 1111 1111
   - CVV: 123
   - Expiry: 12/25

🎉 Done! Your payment is successful.

## Common Issues

**"Failed to load Razorpay SDK"**
- Check your internet connection
- Clear browser cache

**CORS error**
- Make sure backend is running on port 5000
- Check if `cors` is installed

**Payment verification failed**
- Double-check your Razorpay Key Secret in `.env`
- Ensure `.env` file is in the `server` directory

## Next Steps

- Customize the coffee price in `CoffeeForm.js`
- Change colors in CSS files
- Add a database for persistent storage
- Deploy to production

Happy coding! ☕
