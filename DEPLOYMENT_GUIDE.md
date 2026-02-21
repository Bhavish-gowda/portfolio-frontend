# Deployment Guide - Portfolio Website

This guide will help you deploy both your **Frontend (React)** and **Backend (Node.js/Express)** to production.

## 🛠️ Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express (Simple API - no database)

---

## 📋 Prerequisites

1. GitHub account
2. Vercel/Netlify account (for frontend - free)
3. Render/Railway account (for backend - free)

---

## 🚀 Step 1: Deploy Backend (Node.js/Express)

### Option A: Deploy to Render (Recommended - Free)

1. **Push Backend to GitHub**
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial backend commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Render**
   - Go to [https://render.com](https://render.com)
   - Sign up/Login with GitHub
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select your backend repository
   - Configure:
     - **Name**: `portfolio-backend` (or your choice)
     - **Environment**: `Node`
     - **Build Command**: `cd backend && npm install`
     - **Start Command**: `cd backend && npm start`
     - **Root Directory**: Leave empty (or set to `backend` if repo root)
   - Add Environment Variables (optional):
     - `PORT`: `10000` (Render uses this port, but default 5000 works too)
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Copy your backend URL (e.g., `https://portfolio-backend.onrender.com`)

### Option B: Deploy to Railway

1. Go to [https://railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub"
4. Select your repository
5. Railway auto-detects Node.js and deploys (no environment variables needed!)
7. Copy your backend URL

---

## 🎨 Step 2: Deploy Frontend (React)

### Option A: Deploy to Vercel (Recommended - Free)

1. **Update Frontend API Config**
   - Open `src/config/api.config.js`
   - Update `VITE_API_URL` in `.env` file:
     ```
     VITE_API_URL=https://your-backend-url.onrender.com
     ```

2. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Update API config"
   git push
   ```

3. **Deploy on Vercel**
   - Go to [https://vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Vite
     - **Root Directory**: `./` (root of repo)
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
   - Add Environment Variable:
     - `VITE_API_URL`: Your backend URL (e.g., `https://portfolio-backend.onrender.com`)
   - Click "Deploy"
   - Wait for deployment (2-3 minutes)
   - Your site will be live at `https://your-project.vercel.app`

### Option B: Deploy to Netlify

1. Go to [https://netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "Add New Site" → "Import from Git"
4. Select your repository
5. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Add Environment Variable:
   - `VITE_API_URL`: Your backend URL
7. Click "Deploy site"
8. Your site will be live at `https://your-project.netlify.app`

---

## 🔧 Step 3: Update Environment Variables

### Backend (Optional - on Render/Railway)

No environment variables needed! The server runs on port 5000 by default.

### Frontend (Environment Variable on Vercel/Netlify)

```
VITE_API_URL=https://your-backend-url.onrender.com
```

---

## 📝 Step 4: Create .env File for Local Development

### Backend

No .env file needed! The server runs on port 5000 by default.

### Frontend (.env file in root)

Create `.env` in project root:
```
VITE_API_URL=http://localhost:5000
```

**Important**: Add `.env` to `.gitignore` (already done)

---

## 🧪 Step 5: Test Locally

### Start Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on: `http://localhost:5000`

### Start Frontend

```bash
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## 🌐 Step 6: Custom Domain (Optional)

### Vercel Custom Domain

1. Go to your project on Vercel
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., `yourname.com`)
4. Follow DNS configuration instructions
5. Update DNS records at your domain provider

### Netlify Custom Domain

1. Go to your site on Netlify
2. Click "Domain settings"
3. Add custom domain
4. Follow DNS setup instructions

---

## ✅ Checklist

- [ ] Backend deployed to Render/Railway
- [ ] Backend URL copied
- [ ] Frontend API config updated
- [ ] Frontend deployed to Vercel/Netlify
- [ ] Environment variables set (frontend only)
- [ ] Tested contact form submission
- [ ] Verified data logged in backend console

---

## 🐛 Troubleshooting

### Backend Issues

- **Connection Error**: Check MongoDB URI and network access
- **Port Error**: Ensure PORT environment variable is set
- **CORS Error**: Backend already has CORS enabled

### Frontend Issues

- **API Not Found**: Check `VITE_API_URL` environment variable
- **Build Failed**: Check Node.js version (use 18+)
- **CORS Error**: Ensure backend CORS allows your frontend domain


---

## 📚 Useful Links

- [Render Docs](https://render.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com/)

---

## 🎉 You're Done!

Your portfolio website is now live with:
- ✅ Frontend deployed and accessible
- ✅ Backend API running
- ✅ Contact form submissions logged to backend console

**Your website URL**: `https://your-project.vercel.app` (or Netlify URL)
**Backend API URL**: `https://your-backend.onrender.com`

---

**Need Help?** Check the documentation links above or create an issue in your repository.
