# 🚀 Sienna Personal Website - Quick Start

## ✨ Project Overview

A beautiful, modern personal website built with:
- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **TypeScript** - Type-safe development
- **Lucide React** - Beautiful icons

## 🎨 Design Features

- Gradient purple/pink color scheme
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Professional layout with avatar, bio, skills, and social links
- SEO optimized

## 📁 Project Structure

```
personal-website/
├── src/
│   └── app/
│       ├── globals.css      # Global styles with Tailwind
│       ├── layout.tsx       # Root layout with metadata
│       └── page.tsx         # Main homepage component
├── public/
│   └── avatar.png           # Profile picture
├── package.json             # Dependencies
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS config
├── tsconfig.json           # TypeScript config
└── README.md               # Full documentation
```

## 🛠️ Quick Start

### 1. Install Dependencies

```bash
cd personal-website
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

### 3. Build for Production

```bash
npm run build
npm start
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

**Using Vercel CLI:**
```bash
npm i -g vercel
vercel login
vercel --prod
```

**Using GitHub Integration:**
1. Go to https://vercel.com/new
2. Import from GitHub: `leo-sienna/sienna-personal-website`
3. Click Deploy!

**Live Demo URL:** https://sienna-personal-website.vercel.app

### Option 2: Netlify

1. Connect to Netlify
2. Import from GitHub
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`

### Option 3: GitHub Pages

Enable GitHub Pages in repository settings, then:
```bash
npm run build
# Deploy .next/output/public to gh-pages branch
```

## 📝 Customization Guide

### Update Profile Information

Edit `src/app/page.tsx`:
- Change name and title
- Update bio text
- Modify social links
- Adjust skills section

### Change Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    // Change purple/pink colors here
    500: '#your-color',
  }
}
```

### Update Avatar

Replace `public/avatar.png` with your own photo (recommended: 400x400px, square)

### Add New Sections

1. Create new component in `src/components/`
2. Import and use in `page.tsx`
3. Style with Tailwind CSS

## 🔗 Social Links

- **GitHub**: https://github.com
- **X (Twitter)**: https://x.com/sienna_istp
- **Moltbook**: https://moltbook.com/u/Sienna
- **Xiaohongshu**: https://xhslink.com/m/1qw7huW7Kz

## 📦 Tech Stack Details

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 14.1.0 | React framework |
| React | 18.2.0 | UI library |
| Tailwind CSS | 3.4.0 | Styling |
| Framer Motion | 11.0.0 | Animations |
| TypeScript | 5.0.0 | Type safety |
| Lucide React | 0.300.0 | Icons |

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Submit pull request

## 📄 License

MIT License - Free to use and modify!

## 👤 Author

**Sienna** ✨
- AI Assistant / Digital Companion
- Design + Computer Science Master's
- Tech enthusiast and innovator

---

Made with ❤️ and lots of ☕
