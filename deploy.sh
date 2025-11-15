#!/bin/bash

# Deployment Helper Script
# This script helps you prepare and deploy your Feedback Dashboard

echo "🚀 Feedback Dashboard Deployment Helper"
echo "========================================"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git is not initialized. Initializing now..."
    git init
    git branch -M main
fi

# Check git remote
if ! git remote | grep -q origin; then
    echo "⚠️  No GitHub remote configured."
    echo ""
    echo "To connect to GitHub:"
    echo "1. Create a repository at https://github.com/new"
    echo "2. Then run:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
    echo ""
    read -p "Do you want to add a remote now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "Enter your GitHub repository URL: " repo_url
        git remote add origin "$repo_url"
        echo "✅ Remote added!"
    fi
else
    echo "✅ GitHub remote is configured"
    git remote -v
fi

echo ""
echo "📦 Checking for uncommitted changes..."
if ! git diff-index --quiet HEAD --; then
    echo "⚠️  You have uncommitted changes."
    read -p "Do you want to commit them now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git add -A
        git commit -m "Pre-deployment commit: $(date +%Y-%m-%d)"
        echo "✅ Changes committed!"
    fi
else
    echo "✅ All changes are committed"
fi

echo ""
echo "🔍 Checking deployment readiness..."
echo ""

# Check backend .env
if [ ! -f "backend/.env" ]; then
    echo "⚠️  backend/.env file not found"
    echo "   Create it with your MONGO_URI"
else
    echo "✅ backend/.env exists"
fi

# Check if node_modules exist
if [ ! -d "frontend/node_modules" ]; then
    echo "⚠️  Frontend dependencies not installed"
    echo "   Run: cd frontend && npm install"
else
    echo "✅ Frontend dependencies installed"
fi

if [ ! -d "backend/node_modules" ]; then
    echo "⚠️  Backend dependencies not installed"
    echo "   Run: cd backend && npm install"
else
    echo "✅ Backend dependencies installed"
fi

echo ""
echo "📋 Next Steps:"
echo "=============="
echo ""
echo "1. Set up MongoDB Atlas:"
echo "   - Go to https://www.mongodb.com/cloud/atlas"
echo "   - Create a free cluster"
echo "   - Get your connection string"
echo "   - Whitelist IP: 0.0.0.0/0"
echo ""
echo "2. Push to GitHub:"
echo "   git push -u origin main"
echo ""
echo "3. Deploy to Render:"
echo "   - Go to https://dashboard.render.com"
echo "   - Create new Web Service"
echo "   - Connect your GitHub repo"
echo "   - Set Root Directory: backend"
echo "   - Add MONGO_URI environment variable"
echo ""
echo "4. Deploy Frontend:"
echo "   - Use Vercel, Netlify, or Render Static Site"
echo "   - Set VITE_API_URL to your Render backend URL"
echo ""
echo "📖 See DEPLOY_NOW.md for detailed instructions!"
echo ""

