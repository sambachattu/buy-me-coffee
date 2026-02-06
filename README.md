# Buy Me a Coffee App

A full-stack "Buy Me a Coffee" application built with React, Express.js, and Razorpay payment gateway.

## Features

- ☕ Support creators with coffee donations
- 💳 Secure payments via Razorpay
- 📊 Real-time statistics (total raised, total coffees)
- 💬 Optional supporter messages
- 📱 Responsive design
- 🎨 Beautiful gradient UI

## Tech Stack

### Frontend
- React 18
- CSS3 (with gradients and animations)
- Razorpay Checkout

### Backend
- Node.js
- Express.js
- Razorpay SDK
- CORS

## Project Structure

```
buy-me-coffee/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── CoffeeForm.js
│       │   ├── CoffeeForm.css
│       │   ├── DonationList.js
│       │   ├── DonationList.css
│       │   ├── Stats.js
│       │   └── Stats.css
│       ├── App.js
│       ├── App.css
│       ├── index.js
│       └── index.css
└── server/                 # Express backend
    ├── server.js
    ├── package.json
    └── .env.example
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Razorpay account ([Sign up here](https://razorpay.com))

### 1. Get Razorpay Credentials

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Sign up or log in
3. Navigate to Settings → API Keys
4. Generate Test/Live keys
5. Copy your `Key ID` and `Key Secret`

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your Razorpay credentials
# RAZORPAY_KEY_ID=your_key_id_here
# RAZORPAY_KEY_SECRET=your_key_secret_here
# PORT=5000

# Start the server
npm run dev
```

The server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open a new terminal
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start the React app
npm start
```

The app will run on `http://localhost:3000`

## API Endpoints

### GET /api/config/razorpay
Get Razorpay public key

**Response:**
```json
{
  "key": "rzp_test_xxxxx"
}
```

### POST /api/create-order
Create a new Razorpay order

**Request Body:**
```json
{
  "amount": 50,
  "name": "John Doe",
  "message": "Great work!"
}
```

**Response:**
```json
{
  "orderId": "order_xxxxx",
  "amount": 5000,
  "currency": "INR"
}
```

### POST /api/verify-payment
Verify payment signature

**Request Body:**
```json
{
  "razorpay_order_id": "order_xxxxx",
  "razorpay_payment_id": "pay_xxxxx",
  "razorpay_signature": "signature_xxxxx",
  "name": "John Doe",
  "message": "Great work!",
  "amount": 5000
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment verified successfully",
  "donation": {
    "id": "pay_xxxxx",
    "name": "John Doe",
    "amount": 50,
    "date": "2024-01-01T00:00:00.000Z"
  }
}
```

### GET /api/donations
Get recent donations

**Response:**
```json
[
  {
    "name": "John Doe",
    "message": "Great work!",
    "amount": 50,
    "date": "2024-01-01T00:00:00.000Z"
  }
]
```

### GET /api/stats
Get donation statistics

**Response:**
```json
{
  "totalAmount": 500,
  "totalDonations": 10
}
```

## Payment Flow

1. User fills in the form (name, message, number of coffees)
2. User clicks "Buy Coffee" button
3. Frontend creates an order via `/api/create-order`
4. Razorpay checkout modal opens
5. User completes payment
6. Razorpay returns payment details
7. Frontend verifies payment via `/api/verify-payment`
8. Backend validates signature and stores donation
9. Success message shown to user
10. Donation list and stats update automatically

## Testing

### Test Mode (Razorpay)

Use Razorpay test credentials for testing. Test cards:

- **Card Number:** 4111 1111 1111 1111
- **CVV:** Any 3 digits
- **Expiry:** Any future date

For more test cards, visit [Razorpay Test Cards](https://razorpay.com/docs/payments/payments/test-card-details/)

## Customization

### Change Coffee Price

Edit `COFFEE_PRICE` in `client/src/components/CoffeeForm.js`:

```javascript
const COFFEE_PRICE = 50; // Change to your desired price in INR
```

### Change Colors

Main gradient colors are in `client/src/App.css`:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Button and accent colors in various component CSS files use `#6366f1`.

### Add Database

Replace the in-memory `donations` array in `server/server.js` with a database:

- MongoDB with Mongoose
- PostgreSQL with Sequelize
- MySQL
- Firebase

## Security Considerations

⚠️ **Important for Production:**

1. **Never commit `.env` files** - Add to `.gitignore`
2. **Use environment variables** for all sensitive data
3. **Enable HTTPS** in production
4. **Validate all inputs** on the server
5. **Rate limit** API endpoints
6. **Use production Razorpay keys** only in production
7. **Implement proper error logging**
8. **Add authentication** if needed for admin features

## Deployment

### Backend (Node.js)

Deploy to:
- Heroku
- Railway
- Render
- AWS EC2
- DigitalOcean

**Environment Variables to Set:**
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `PORT`

### Frontend (React)

Deploy to:
- Vercel
- Netlify
- GitHub Pages

**Before deployment:**

1. Update API URL in all fetch calls from `http://localhost:5000` to your backend URL
2. Run `npm run build` to create production build
3. Deploy the `build` folder

## Troubleshooting

### Payment not working
- Check Razorpay credentials in `.env`
- Verify CORS is enabled
- Check browser console for errors
- Ensure backend is running

### CORS errors
- Make sure `cors` is installed and configured
- Check that backend URL matches in frontend


## License

