# Deployment Guide

## Option 1: Vercel (Recommended - FREE)

Vercel is made by the Next.js team and is the easiest way to deploy.

### Step 1: Prepare Your Project

1. Make sure your `.env.local` is NOT committed to git (it's already in .gitignore)
2. Initialize git if you haven't:
   ```bash
   cd /Users/jared.lauritsen/Documents/salesrep-review-platform
   git init
   git add .
   git commit -m "Initial commit"
   ```

### Step 2: Push to GitHub

1. Go to [github.com](https://github.com) and create a new repository
2. Name it: `salesrep-review-platform`
3. Make it **Public** or **Private** (your choice)
4. Don't initialize with README (we already have code)
5. Copy the commands GitHub shows and run them:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/salesrep-review-platform.git
   git branch -M main
   git push -u origin main
   ```

### Step 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** and use your GitHub account
3. Click **Add New** → **Project**
4. Import your `salesrep-review-platform` repository
5. Vercel will auto-detect it's Next.js ✅
6. Click **Environment Variables** section
7. Add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL = https://sxsnvzdvhjpgcfrotggs.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN4c252emR2aGpwZ2Nmcm90Z2dzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExODMwNjEsImV4cCI6MjA3Njc1OTA2MX0.blTLY11W28gYmAhREyrrimOVYgP-rNwrNI0aBRLk5lQ
   ```
8. Click **Deploy**
9. Wait 2-3 minutes ☕
10. Done! You'll get a URL like: `https://salesrep-review-platform.vercel.app`

### Step 4: Add Custom Domain (Optional)

1. In Vercel project settings, go to **Domains**
2. Add your domain (e.g., `yoursite.com`)
3. Follow the DNS instructions Vercel provides
4. SSL certificate is automatic ✅

### Updates

Every time you push to GitHub, Vercel auto-deploys! 🎉

```bash
git add .
git commit -m "Updated something"
git push
```

---

## Option 2: Netlify (Also Free)

Similar to Vercel, great for Next.js.

1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. **Add new site** → **Import from Git**
4. Select your repository
5. Build settings (auto-detected):
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Add environment variables (same as Vercel)
7. Deploy!

---

## Option 3: Railway (Free Tier Available)

Good for full-stack apps with databases.

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. **New Project** → **Deploy from GitHub**
4. Select your repository
5. Railway auto-detects Next.js
6. Add environment variables
7. Deploy!

---

## Option 4: Self-Hosted (VPS like DigitalOcean, AWS, etc.)

If you want full control:

### Requirements:
- VPS with Node.js 18+
- Ubuntu/Debian server
- SSH access

### Steps:

1. **Build the app:**
   ```bash
   npm run build
   ```

2. **Copy files to server:**
   - `.next/` folder
   - `public/` folder
   - `package.json`
   - `next.config.mjs`
   - `.env.local` (rename to `.env.production`)

3. **On server:**
   ```bash
   npm install --production
   npm start
   ```

4. **Use PM2 to keep it running:**
   ```bash
   npm install -g pm2
   pm2 start npm --name "salesrep-review" -- start
   pm2 save
   pm2 startup
   ```

5. **Set up Nginx reverse proxy:**
   ```nginx
   server {
       listen 80;
       server_name yoursite.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **Add SSL with Let's Encrypt:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yoursite.com
   ```

---

## ⚠️ About SiteGround

**SiteGround is NOT recommended** for Next.js apps because:

- ❌ Shared hosting doesn't support Node.js properly
- ❌ No easy way to run `npm start`
- ❌ Not optimized for Next.js server-side rendering
- ❌ Would need VPS plan ($80+/month)

**IF you must use SiteGround:**

You'd need their **Cloud Hosting** plan (not shared) and manually:
1. Install Node.js
2. Set up the app with PM2
3. Configure nginx
4. Manage updates manually

This is complex and expensive compared to Vercel (free).

---

## 💰 Cost Comparison

| Platform | Free Tier | Paid Plans | Best For |
|----------|-----------|------------|----------|
| **Vercel** | ✅ Unlimited projects | $20/mo Pro | Next.js apps (BEST) |
| **Netlify** | ✅ 100GB bandwidth | $19/mo Pro | JAMstack sites |
| **Railway** | ✅ $5 credit/month | Pay as you go | Full-stack apps |
| **Render** | ✅ 750 hours/month | $7/mo | Simple deployments |
| **SiteGround** | ❌ No free tier | $80+/mo VPS | PHP/WordPress only |

---

## 🎯 Recommendation

**Use Vercel.** It's:
- Free
- Easiest (literally 3 clicks)
- Fastest
- Made for Next.js
- Auto-deploys from GitHub
- Includes free SSL, CDN, and analytics

Total setup time: **10 minutes**
