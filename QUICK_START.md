# ⚡ Quick Start Guide - Explore Shillong

Get your Shillong tourism website up and running in 5 minutes!

## 1️⃣ Install Dependencies (1 min)

```bash
npm install
```

This installs all required packages (React, Tailwind CSS, Vite, etc.)

## 2️⃣ Start Development Server (1 min)

```bash
npm run dev
```

✅ Website opens at `http://localhost:3000`

## 3️⃣ Explore the Website (2 min)

- Scroll through sections
- Try dark mode toggle (top-right)
- Click on place cards to see details
- Try booking buttons

## 4️⃣ Make Changes (As needed)

### Update Attractions
Edit `src/data/data.js`:
```javascript
export const placesData = [
  {
    id: 1,
    name: 'Your Place',
    image: 'image-url',
    description: 'Your description',
    // ...
  }
]
```

### Update Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'primary-green': '#1a7c47',  // Change this
}
```

### Update Text
Edit component files in `src/components/`:
- `Header.jsx` - Navigation
- `Hero.jsx` - Main banner
- `Footer.jsx` - Footer content

## 5️⃣ Build for Production (1 min)

```bash
npm run build
```

Creates optimized `dist` folder ready to deploy!

---

## 📁 Quick File Reference

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app component |
| `src/data/data.js` | All website data |
| `src/components/` | React components |
| `src/index.css` | Global styles |
| `tailwind.config.js` | Tailwind settings |
| `package.json` | Dependencies |

---

## 🎨 Easy Customizations

### 1. Change Website Title
File: `index.html`
```html
<title>Your New Title</title>
```

### 2. Change Main Color
File: `tailwind.config.js`
```javascript
'primary-green': '#YOUR_COLOR_HEX',
```

### 3. Add New Section
Create new file in `src/components/YourSection.jsx` and import in `App.jsx`

### 4. Update Contact Info
File: `src/components/Footer.jsx`
```javascript
const phone = "+91-YOUR-PHONE";
const email = "your-email@example.com";
```

---

## 🚀 Deploy in 3 Steps

### Option 1: Netlify (Fastest)
1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. ✅ Deployed!

### Option 2: Vercel
1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. ✅ Deployed!

**See DEPLOYMENT.md for detailed instructions**

---

## 📱 Key Features to Test

- ✅ Responsive design (resize browser)
- ✅ Dark/Light mode toggle
- ✅ Smooth scrolling
- ✅ Hover animations
- ✅ Mobile menu
- ✅ Favorite places

---

## 🐛 Common Issues & Fixes

### Issue: Port 3000 already in use
```bash
# Use different port
npm run dev -- --port 3001
```

### Issue: Tailwind styles not showing
```bash
# Rebuild
rm -rf node_modules dist
npm install
npm run dev
```

### Issue: Images not loading
- Check image URLs in `src/data/data.js`
- Ensure URLs are complete (http:// or https://)

---

## 📚 Project Structure Overview

```
📁 explore-shillong/
├── 📁 src/
│   ├── 📁 components/    ← Edit these for UI changes
│   ├── 📁 data/          ← Edit for content changes
│   ├── App.jsx
│   └── index.css
├── 📁 dist/              ← Auto-generated build
├── 📄 index.html         ← Main HTML file
├── 📄 package.json       ← Dependencies list
├── 📄 tailwind.config.js ← Style config
├── 📄 README.md          ← Full documentation
└── 📄 DEPLOYMENT.md      ← Deployment guide
```

---

## 🎯 Next Steps

1. **Run the dev server**: `npm run dev`
2. **Customize data**: Edit `src/data/data.js`
3. **Update colors**: Edit `tailwind.config.js`
4. **Deploy**: Follow DEPLOYMENT.md
5. **Add backend** (optional): For bookings and forms

---

## 💡 Pro Tips

- Use VS Code for best experience
- Install "Tailwind CSS IntelliSense" extension
- Use browser DevTools to inspect elements
- Test on mobile by visiting `http://localhost:3000` on your phone (same network)

---

## 🔗 Useful Resources

- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Docs](https://vitejs.dev)
- [Lucide Icons](https://lucide.dev)

---

## 📞 Support

- Check README.md for full documentation
- Check DEPLOYMENT.md for deployment help
- Review component code for customization ideas

---

**You're all set! Happy coding! 🎉**

Start with: `npm install && npm run dev`
