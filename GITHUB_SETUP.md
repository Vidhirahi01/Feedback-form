# GitHub Repository Setup Guide

Follow these steps to connect your project to GitHub and prepare it for deployment.

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the repository details:
   - **Repository name**: `feedback-dashboard` (or your preferred name)
   - **Description**: "Modern feedback management application built with React and Node.js"
   - **Visibility**: Choose Public or Private
   - **DO NOT** check "Initialize this repository with a README"
   - **DO NOT** add .gitignore or license (we already have these)
5. Click **"Create repository"**

## Step 2: Initialize Git in Your Project

Open your terminal in the project root directory (`/home/vidhi-rahi/Web Dev`) and run:

```bash
# Initialize git (if not already done)
git init

# Check current status
git status
```

## Step 3: Add All Files to Git

```bash
# Add all files to staging
git add .

# Check what will be committed
git status
```

## Step 4: Create Initial Commit

```bash
git commit -m "Initial commit: Feedback Dashboard with shadcn/ui"
```

## Step 5: Connect to GitHub Repository

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name:

```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Verify remote was added
git remote -v
```

## Step 6: Push to GitHub

```bash
# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

You may be prompted for your GitHub credentials. Use a Personal Access Token if you have 2FA enabled.

## Step 7: Verify Upload

1. Go to your GitHub repository page
2. You should see all your files uploaded
3. Check that both `frontend/` and `backend/` directories are present

## Step 8: Create Personal Access Token (if needed)

If you encounter authentication issues:

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click **"Generate new token (classic)"**
3. Give it a name (e.g., "Feedback Dashboard")
4. Select scopes: `repo` (full control of private repositories)
5. Click **"Generate token"**
6. **Copy the token immediately** (you won't see it again)
7. Use this token as your password when pushing

## Step 9: Set Up Branch Protection (Optional)

1. Go to your repository → Settings → Branches
2. Add a branch protection rule for `main`
3. Require pull request reviews before merging (optional)

## Step 10: Enable GitHub Actions (Optional)

If you want to set up CI/CD:

1. Create `.github/workflows/` directory
2. Add workflow files for automated testing/deployment

## Troubleshooting

### Issue: "remote origin already exists"
```bash
# Remove existing remote
git remote remove origin

# Add new remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### Issue: "Authentication failed"
- Use Personal Access Token instead of password
- Check that your token has `repo` permissions

### Issue: "Permission denied"
- Verify your GitHub username and repository name
- Check that you have write access to the repository

### Issue: "Large files"
- Make sure `.gitignore` includes `node_modules/`
- If you accidentally committed large files, use `git rm --cached` to remove them

## Next Steps

After successfully pushing to GitHub:

1. ✅ Your code is now backed up on GitHub
2. ✅ You can share the repository with others
3. ✅ Ready to connect to Render for deployment
4. ✅ See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions

## Useful Git Commands

```bash
# Check status
git status

# View commit history
git log

# Create a new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Pull latest changes
git pull origin main

# View remote repositories
git remote -v
```

## Security Notes

⚠️ **Important**: Never commit sensitive information!

- ✅ `.env` files are in `.gitignore`
- ✅ Never commit API keys or passwords
- ✅ Use environment variables for secrets
- ✅ Review files before committing with `git status`

