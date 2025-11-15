# Deployment Guide

This guide will help you deploy the Feedback Dashboard application to production.

## Prerequisites

- GitHub account
- Render account (free tier available)
- MongoDB Atlas account (free tier available)

## Step 1: Set Up GitHub Repository

### 1.1 Initialize Git Repository (if not already done)

```bash
cd "/home/vidhi-rahi/Web Dev"
git init
```

### 1.2 Create .gitignore

Make sure you have a `.gitignore` file in the root directory:

```
node_modules/
.env
.DS_Store
dist/
build/
*.log
```

### 1.3 Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it something like `feedback-dashboard`
3. **DO NOT** initialize with README, .gitignore, or license

### 1.4 Push Code to GitHub

```bash
# Add all files
git add .

# Commit
git commit -m "Initial commit: Feedback Dashboard with shadcn/ui"

# Add remote (replace YOUR_USERNAME and YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 2: Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or sign in
3. Create a new cluster (free tier M0)
4. Create a database user:
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Save the username and password
5. Whitelist IP addresses:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for Render deployment) or add specific IPs
6. Get connection string:
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with your database name (e.g., `feedback-db`)

## Step 3: Deploy Backend to Render

### 3.1 Create New Web Service on Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub account if not already connected
4. Select your repository
5. Configure the service:
   - **Name**: `feedback-backend`
   - **Environment**: `Node`
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Root Directory**: Leave empty (or set to `backend` if deploying only backend)

### 3.2 Set Environment Variables

In the Render dashboard, go to "Environment" tab and add:

- `NODE_ENV`: `production`
- `PORT`: `10000` (Render automatically assigns a port, but this is a fallback)
- `MONGO_URI`: Your MongoDB Atlas connection string from Step 2

### 3.3 Deploy

1. Click "Create Web Service"
2. Render will automatically build and deploy your backend
3. Wait for deployment to complete
4. Copy your backend URL (e.g., `https://feedback-backend.onrender.com`)

## Step 4: Update Frontend API Configuration

### 4.1 Update Vite Config for Production

Update `frontend/vite.config.mjs` to use your Render backend URL:

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
});
```

### 4.2 Create Environment File

Create `frontend/.env.production`:

```
VITE_API_URL=https://your-backend-url.onrender.com
```

### 4.3 Update Frontend API Calls (Optional)

If you want to use environment variables in your frontend, you can update fetch calls:

```javascript
const API_URL = import.meta.env.VITE_API_URL || '/api';
const res = await fetch(`${API_URL}/feedback`, { ... });
```

## Step 5: Deploy Frontend (Optional - Vercel/Netlify)

### Option A: Deploy to Vercel

1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Set root directory to `frontend`
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add environment variable: `VITE_API_URL` = your Render backend URL
7. Deploy

### Option B: Deploy to Netlify

1. Go to [Netlify](https://netlify.com)
2. Import your GitHub repository
3. Set base directory to `frontend`
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Add environment variable: `VITE_API_URL` = your Render backend URL
7. Deploy

### Option C: Deploy Frontend to Render

1. Create a new "Static Site" on Render
2. Connect your GitHub repository
3. Set root directory to `frontend`
4. Build command: `npm install && npm run build`
5. Publish directory: `dist`
6. Add environment variable: `VITE_API_URL` = your Render backend URL

## Step 6: Update CORS Settings (if needed)

If you encounter CORS issues, update `backend/index.js`:

```javascript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-frontend-url.vercel.app',
    'https://your-frontend-url.netlify.app'
  ],
  credentials: true
}));
```

## Troubleshooting

### Backend Issues

- Check Render logs for errors
- Verify MongoDB connection string is correct
- Ensure environment variables are set correctly
- Check that PORT is set (Render provides PORT automatically)

### Frontend Issues

- Verify API URL is correct
- Check browser console for CORS errors
- Ensure environment variables are prefixed with `VITE_`
- Clear browser cache

### MongoDB Connection Issues

- Verify IP whitelist includes Render's IPs (or use 0.0.0.0/0)
- Check database user credentials
- Ensure connection string format is correct

## Post-Deployment Checklist

- [ ] Backend is accessible and responding
- [ ] MongoDB connection is working
- [ ] Frontend can communicate with backend
- [ ] CORS is properly configured
- [ ] Environment variables are set
- [ ] Test submitting feedback
- [ ] Test viewing feedbacks
- [ ] Test analytics cards

## Support

For issues or questions:
- Check Render logs: Dashboard → Your Service → Logs
- Check MongoDB Atlas logs: Atlas → Monitoring
- Review application logs in browser console

