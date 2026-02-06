# Free Hosting Deployment Guide

## 🚀 Deploy Your Buy Me a Coffee App for FREE

### Prerequisites

- GitHub account
- Your Razorpay credentials (Key ID & Secret)

---

## Backend Deployment (Render.com)

### Step 1: Prepare Backend for Deployment

Add this to `server/package.json`:

```json
{
  "scripts": {
    "start": "node server.js"
  },
  "engines": {
    "node": ">=14.0.0"
  }
}
```

### Step 2: Push to GitHub

```bash
# Initialize git in your project root
cd buy-me-coffee
git init
git add .
git commit -m "Initial commit"

# Create new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/buy-me-coffee.git
git push -u origin main
```

### Step 3: Deploy on Render

1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your `buy-me-coffee` repository
5. Configure:
   - **Name:** buy-me-coffee-api
   - **Root Directory:** `server`
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Click "Advanced" → Add Environment Variables:
   - `RAZORPAY_KEY_ID` = your_key_id
   - `RAZORPAY_KEY_SECRET` = your_key_secret
   - `PORT` = 5000
7. Click "Create Web Service"

⏰ Wait 2-3 minutes for deployment

✅ Your backend URL: `https://buy-me-coffee-api.onrender.com`

---

## Frontend Deployment (Vercel)

### Step 1: Update API URLs in Frontend

Edit these files to use your Render backend URL:

**client/src/components/CoffeeForm.js:**

```javascript
// Replace all instances of 'http://localhost:5000' with your Render URL
const API_URL = 'https://buy-me-coffee-api.onrender.com';

// Then use it like:
const configResponse = await fetch(`${API_URL}/api/config/razorpay`);
const orderResponse = await fetch(`${API_URL}/api/create-order`, {...});
const verifyResponse = await fetch(`${API_URL}/api/verify-payment`, {...});
```

**client/src/App.js:**

```javascript
const API_URL = "https://buy-me-coffee-api.onrender.com";

const fetchDonations = async () => {
  const response = await fetch(`${API_URL}/api/donations`);
  // ...
};

const fetchStats = async () => {
  const response = await fetch(`${API_URL}/api/stats`);
  // ...
};
```

Commit changes:

```bash
git add .
git commit -m "Update API URLs for production"
git push
```

### Step 2: Deploy on Vercel

1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "Add New" → "Project"
4. Import your `buy-me-coffee` repository
5. Configure:
   - **Framework Preset:** Create React App
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
6. Click "Deploy"

⏰ Wait 1-2 minutes

✅ Your site: `https://buy-me-coffee.vercel.app`

---

## Alternative: All-in-One Deployment

### Railway.app (Backend + Frontend Together)

**Free Tier:**

- $5 credit/month
- Enough for small projects
- Single platform for both

**Steps:**

1. Go to https://railway.app
2. Sign up with GitHub
3. "New Project" → Deploy from GitHub
4. Select your repo
5. Add environment variables
6. Deploy!

---

## Testing Your Deployed App

1. Open your Vercel URL
2. Try making a donation
3. Use test card: **4111 1111 1111 1111**
4. Check if donation appears in the list
5. Verify stats update correctly
