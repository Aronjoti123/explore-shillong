# 🚀 Deployment Guide - Explore Shillong

Complete guide to deploy your Explore Shillong website to production.

## 📋 Quick Summary

This website can be deployed on:
- Netlify (Recommended - Free tier available)
- Vercel
- GitHub Pages
- AWS (S3 + CloudFront)
- Google Firebase Hosting
- Traditional web hosting (cPanel)

---

## 🌐 Deployment Option 1: Netlify (Easiest)

### Prerequisites
- Netlify account (free at netlify.com)
- GitHub account (recommended)

### Steps

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Explore Shillong website"
   git branch -M main
   git remote add origin https://github.com/yourusername/explore-shillong.git
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to netlify.com
   - Click "New site from Git"
   - Select GitHub
   - Choose your repository
   - Click Deploy

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click Deploy

4. **Your site goes live!** 🎉

---

## 🔀 Deployment Option 2: Vercel

### Steps

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow prompts and your site is live!**

---

## 🎯 Deployment Option 3: GitHub Pages

### Steps

1. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     base: '/explore-shillong/',
     // ... rest of config
   })
   ```

2. **Build and Deploy**
   ```bash
   npm run build
   git add dist
   git commit -m "Build for deployment"
   git push origin main
   ```

3. **Enable GitHub Pages**
   - Go to repository Settings
   - Select "GitHub Pages"
   - Choose "Deploy from a branch"
   - Select `main` branch and `/dist` folder
   - Click Save

---

## ☁️ Deployment Option 4: Firebase Hosting

### Prerequisites
- Firebase account
- Firebase CLI: `npm install -g firebase-tools`

### Steps

1. **Initialize Firebase**
   ```bash
   firebase login
   firebase init hosting
   ```

2. **Select options**
   - Choose your project
   - Public directory: `dist`
   - Single page app: `Yes`

3. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

---

## 🔧 Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All images load correctly
- [ ] Dark mode works properly
- [ ] Mobile responsiveness is good
- [ ] Links and buttons work
- [ ] Forms submit correctly
- [ ] No console errors
- [ ] Performance is optimized

### Test Build Locally

```bash
npm run build
npm run preview
```

---

## 🌍 Custom Domain Setup

### For Netlify
1. Go to Site Settings → Domain Management
2. Click "Add custom domain"
3. Enter your domain name
4. Configure DNS records from your domain registrar

### For Vercel
1. Go to Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

### For Firebase
1. Go to Hosting → Custom domains
2. Click "Connect domain"
3. Add your domain

---

## 📈 Post-Deployment Tasks

### 1. Add Google Analytics
```javascript
// Add to your index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### 2. Add Google Search Console
- Verify domain at search.google.com
- Submit sitemap

### 3. Enable HTTPS
- Usually automatic with Netlify/Vercel
- Check SSL certificate status

### 4. Setup Email Newsletter
Connect your backend or use services like:
- Mailchimp
- SendGrid
- AWS SES

### 5. Configure WhatsApp
Update WhatsApp number in Footer component with your business number

---

## 🔄 Continuous Deployment

### GitHub Actions (Auto-deploy on push)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Netlify

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: netlify/actions/cli@master
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
        with:
          args: deploy --prod --dir=dist
```

---

## 🔐 Security Best Practices

### 1. Environment Variables
- Never commit `.env` files
- Use `.env.example` for reference
- Store secrets in platform-specific secret managers

### 2. HTTPS
- Always use HTTPS (automatic with most platforms)

### 3. Content Security Policy
- Add headers for security
- Configure in `netlify.toml` or `vercel.json`

### 4. Updates
- Keep dependencies updated: `npm audit fix`
- Monitor for vulnerabilities

---

## 📝 Netlify Configuration (netlify.toml)

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
```

---

## 🆘 Troubleshooting

### Build fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Images not showing
- Check image URLs are absolute or relative paths
- Use unsplash images (currently used)

### Routing issues
- Ensure SPA redirect is configured
- Check build output has index.html

### Performance slow
- Optimize images
- Enable gzip compression
- Use CDN
- Check bundle size: `npm run build -- --analyze`

---

## 📊 Monitoring & Analytics

### Monitor performance
- Google PageSpeed Insights
- WebPageTest
- Lighthouse

### Monitor errors
- Sentry (free tier)
- LogRocket
- Platform-specific logs

---

## 🎬 Next Steps

1. Deploy to production
2. Monitor traffic and performance
3. Gather user feedback
4. Add backend for:
   - Newsletter signups
   - Booking system
   - User accounts
   - Reviews and ratings

---

**Questions?** Check the main README.md or documentation!

---

**Happy Deploying! 🚀**
