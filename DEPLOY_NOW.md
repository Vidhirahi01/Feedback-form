# 🚀 Quick Deployment Guide

Follow these steps to deploy your app RIGHT NOW!

## Prerequisites Checklist

- [ ] GitHub account
- [ ] Render account (sign up at https://render.com - free tier available)
- [ ] MongoDB Atlas account (sign up at https://www.mongodb.com/cloud/atlas - free tier available)

## Step 1: Set Up MongoDB Atlas (5 minutes)

1. Go to https://www.mongodb.com/cloud/atlas and sign up/login
2. Create a new **FREE** cluster (M0 Sandbox)
3. Wait for cluster to be created (~3-5 minutes)
4. Click **"Connect"** → **"Connect your application"**
5. Copy the connection string (looks like: `mongodb+srv://...`)
6. Click **"Database Access"** → **"Add New Database User"**
   - Username: `feedbackuser` (or your choice)
   - Password: Generate secure password (SAVE IT!)
   - Database User Privileges: "Read and write to any database"
7. Click **"Network Access"** → **"Add IP Address"**
   - Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - This allows Render to connect

**Save your connection string!** Replace `<password>` with your actual password.

## Step 2: Commit and Push to GitHub

Run these commands in your terminal:

```bash
cd "/home/vidhi-rahi/Web Dev"

# Commit all changes
git add .
git commit -m "Ready for deployment: Enhanced UI with shadcn/ui"

# If you haven't created a GitHub repo yet:
# 1. Go to https://github.com/new
# 2. Create a new repository (don't initialize with README)
# 3. Copy the repository URL

# Add your GitHub repository (replace with your actual repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Deploy Backend to Render (10 minutes)

1. Go to https://dashboard.render.com and sign up/login
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account if prompted
4. Select your repository
5. Configure the service:
   - **Name**: `feedback-backend`
   - **Environment**: `Node`
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Click **"Advanced"** → **"Add Environment Variable"**:
   - **Key**: `MONGO_URI`
   - **Value**: Your MongoDB connection string (with password replaced)
   - **Key**: `NODE_ENV`
   - **Value**: `production`
7. Click **"Create Web Service"**
8. Wait for deployment (~5 minutes)
9. **Copy your backend URL** (e.g., `https://feedback-backend.onrender.com`)

## Step 4: Update Frontend and Deploy (10 minutes)

### Option A: Deploy to Vercel (Recommended - Easiest)

1. Go to https://vercel.com and sign up/login with GitHub
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add Environment Variable:
   - **Key**: `VITE_API_URL`
   - **Value**: Your Render backend URL (from Step 3)
6. Click **"Deploy"**
7. Wait for deployment (~2 minutes)
8. **Copy your frontend URL**

### Option B: Deploy to Netlify

1. Go to https://app.netlify.com and sign up/login
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect GitHub and select your repository
4. Configure:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click **"Show advanced"** → **"New variable"**:
   - **Key**: `VITE_API_URL`
   - **Value**: Your Render backend URL
6. Click **"Deploy site"**

### Option C: Deploy Frontend to Render (Static Site)

1. In Render dashboard, click **"New +"** → **"Static Site"**
2. Connect GitHub and select repository
3. Configure:
   - **Name**: `feedback-frontend`
   - **Branch**: `main`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Add Environment Variable:
   - **Key**: `VITE_API_URL`
   - **Value**: Your backend URL
5. Click **"Create Static Site"**

## Step 5: Update CORS (If Needed)

If you get CORS errors, update `backend/index.js`:

```javascript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-frontend-url.vercel.app',  // Your actual frontend URL
  ],
  credentials: true
}));
```

Then commit and push:
```bash
git add backend/index.js
git commit -m "Update CORS for production"
git push
```

Render will automatically redeploy.

## Step 6: Test Your Deployment

1. Visit your frontend URL
2. Try submitting feedback
3. Check if it appears in the table
4. Verify analytics cards update

## Troubleshooting

### Backend won't start on Render
- Check Render logs: Dashboard → Your Service → Logs
- Verify `MONGO_URI` is set correctly
- Make sure MongoDB IP whitelist includes Render IPs (0.0.0.0/0)

### Frontend can't connect to backend
- Verify `VITE_API_URL` environment variable is set
- Check browser console for errors
- Verify backend URL is correct (no trailing slash)

### MongoDB connection fails
- Double-check connection string format
- Verify password is correct (no special characters need encoding)
- Check IP whitelist in MongoDB Atlas

## 🎉 You're Done!

Your app is now live! Share your frontend URL with others.

## Quick Links

- **Backend URL**: https://your-backend.onrender.com
- **Frontend URL**: https://your-frontend.vercel.app
- **MongoDB Atlas**: https://cloud.mongodb.com
- **Render Dashboard**: https://dashboard.render.com

