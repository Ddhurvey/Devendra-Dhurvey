# Vercel Deployment Guide

## ✅ Issues Fixed:

### 1️⃣ **Missing `next-auth` Package**
- **Problem:** Build was failing because `next-auth` was not installed
- **Fixed:** Installed `next-auth` package

### 2️⃣ **TypeScript Error in SmoothScroll**
- **Problem:** Missing type annotation for easing function parameter
- **Fixed:** Added `(t: number)` type annotation

### 3️⃣ **Vercel Configuration**
- **Created:** `vercel.json` with proper Next.js configuration

---

## 🚀 How to Deploy on Vercel:

### Step 1: Push Your Code to GitHub
```bash
git add .
git commit -m "Fix build errors and add Vercel configuration"
git push
```

### Step 2: Import Project to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..." → Project**
3. Import your GitHub repository
4. Select **"Portfolio-Frontend"** as the root directory

### Step 3: Configure Build Settings
Vercel should auto-detect Next.js, but verify:
- **Framework Preset:** Next.js
- **Root Directory:** `Portfolio-Frontend`
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`

### Step 4: Add Environment Variables ⚠️ IMPORTANT!
In Vercel Dashboard → Project Settings → Environment Variables, add:

#### Required Variables:
```env
# Firebase Configuration (from your .env.local)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyA0Xr1-4b_FXeGUKj-xvfrs6mK0JdO9EfM
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=dev-tech-07.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=dev-tech-07
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=dev-tech-07.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=184954442309
NEXT_PUBLIC_FIREBASE_APP_ID=1:184954442309:web:1d5f6fdfeddbdb707c892c
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-0HNBGEM2TS

# NextAuth Configuration
NEXTAUTH_URL=https://your-vercel-domain.vercel.app
NEXTAUTH_SECRET=ece1fba7397a036de4c11744037a9079249c80cb59f2a405d3efe259ec76f69e

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=dmnnyp0dg

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=Devendra Dhurvey - Portfolio

# API URL (if you deploy backend separately)
NEXT_PUBLIC_API_URL=https://your-backend-url.vercel.app
```

**Note:** 
- Replace `your-vercel-domain.vercel.app` with your actual Vercel domain
- For each variable, select **"Production", "Preview", and "Development"** environments

### Step 5: Deploy
Click **"Deploy"** button

---

## 🔧 If Deployment Still Fails:

### Check Build Logs:
1. Go to Vercel Dashboard → Your Project
2. Click on the failed deployment
3. Check the **"Build Logs"** tab
4. Look for error messages

### Common Issues:

#### 1. Missing Environment Variables
- Error: `NEXT_PUBLIC_FIREBASE_API_KEY is not defined`
- Fix: Add all environment variables in Vercel Dashboard

#### 2. Build Timeout
- Error: `Build exceeded maximum time`
- Fix: In Project Settings → General → Build & Development Settings
  - Increase timeout or optimize build

#### 3. Wrong Root Directory
- Error: `package.json not found`
- Fix: Set root directory to `Portfolio-Frontend`

#### 4. Node Version Mismatch
- Add `.nvmrc` file with your Node version:
  ```
  18.17.0
  ```

---

## 📝 Post-Deployment Checklist:

- [ ] Site loads without 404 error
- [ ] All pages are accessible
- [ ] Firebase authentication works
- [ ] Images load from Cloudinary
- [ ] Contact form works
- [ ] Admin panel is accessible
- [ ] Environment variables are set correctly

---

## 🔗 Useful Links:

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Environment Variables in Vercel](https://vercel.com/docs/environment-variables)

---

## 🆘 Still Having Issues?

Run locally first to ensure everything works:
```bash
cd Portfolio-Frontend
npm run build
npm start
```

If local build works but Vercel fails, check:
1. Environment variables are correctly set
2. Root directory is set to `Portfolio-Frontend`
3. Build logs for specific errors
