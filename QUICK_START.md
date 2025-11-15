# Quick Start Guide

Get your Feedback Dashboard up and running in minutes!

## 🚀 Quick Setup

### 1. Install Dependencies

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### 2. Set Up MongoDB

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier M0)
3. Create a database user
4. Whitelist IP addresses (use `0.0.0.0/0` for development)
5. Get your connection string

### 3. Configure Environment

Create `backend/.env`:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/feedback-db?retryWrites=true&w=majority
PORT=5000
```

### 4. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 5. Open in Browser

Visit: http://localhost:5173

## 📦 Required Dependencies

Make sure these are installed:

- Node.js 18+
- npm or pnpm
- MongoDB Atlas account

## 🎯 What's Next?

- ✅ Test submitting feedback
- ✅ View feedbacks in the table
- ✅ Check analytics cards
- 📚 Read [DEPLOYMENT.md](./DEPLOYMENT.md) to deploy to production
- 📚 Read [GITHUB_SETUP.md](./GITHUB_SETUP.md) to connect to GitHub

## 🐛 Troubleshooting

**Backend won't start:**
- Check MongoDB connection string
- Verify `.env` file exists
- Check if port 5000 is available

**Frontend can't connect to backend:**
- Ensure backend is running on port 5000
- Check Vite proxy configuration
- Verify CORS settings

**Dependencies issues:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

