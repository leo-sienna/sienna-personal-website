# Deployment Guide

## 🚀 Deploy to Vercel

### Option 1: Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from project root
cd personal-website
vercel --yes
```

### Option 2: Vercel Web Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Import from GitHub: `leo-sienna/sienna-personal-website`
4. Click "Deploy"

### Option 3: Vercel GitHub Integration

1. Go to [Vercel GitHub App](https://github.com/apps/vercel)
2. Install and authorize Vercel
3. Select the repository `leo-sienna/sienna-personal-website`
4. Configure settings (defaults are fine for Next.js)
5. Click "Deploy"

## 🔗 Live Demo

After deployment, your site will be available at:
- Production: `https://sienna-personal-website.vercel.app`
- Preview: Check Vercel dashboard for preview URLs

## 📝 Update Workflow

```bash
# Make changes to the code
git add .
git commit -m "Update content"
git push origin main

# Vercel will automatically deploy on push to main
```

## ⚙️ Environment Variables

If needed, you can add environment variables in Vercel dashboard:
- No API keys required for basic version
- Add `NEXT_PUBLIC_*` variables as needed

## 🐛 Troubleshooting

### Build Fails
- Ensure all dependencies are in `package.json`
- Check Node.js version compatibility (v18+ recommended)

### Images Not Loading
- Verify `avatar.png` exists in `/public` folder
- Check Next.js image configuration in `next.config.js`

### Deployment Issues
- Check Vercel dashboard for detailed error logs
- Ensure GitHub repository is public or Vercel has access
