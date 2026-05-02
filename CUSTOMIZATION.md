# 🎨 Customization & Configuration Guide

Complete guide to customizing and configuring Explore Shillong website.

---

## 🌈 Color Customization

### Primary Colors
File: `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      'primary-green': '#1a7c47',    // Main green
      'light-green': '#4ade80',       // Light green
      'sky-blue': '#0ea5e9',          // Accent blue
      'dark-green': '#0f4434',        // Dark variant
    },
  },
}
```

**Popular Color Schemes:**

Nature-inspired (Current):
```javascript
'primary-green': '#1a7c47',
'sky-blue': '#0ea5e9',
```

Beach Vibes:
```javascript
'primary-green': '#0066cc',
'sky-blue': '#00bfff',
```

Mountain Vibes:
```javascript
'primary-green': '#4a4e69',
'sky-blue': '#9a8c98',
```

---

## 📝 Content Customization

### 1. Update Tourist Places

File: `src/data/data.js`

```javascript
export const placesData = [
  {
    id: 1,
    name: 'Your Place Name',
    image: 'https://your-image-url.jpg',
    description: 'Place description here',
    openTime: '9:00 AM',
    closeTime: '5:00 PM',
    entryFee: '₹50',
    bestTime: 'October to March',
    distance: '10 km from city center',
    coordinates: { lat: 25.5961, lng: 91.8833 },
    activities: ['Activity1', 'Activity2', 'Activity3'],
    rating: 4.5
  }
]
```

**Tips:**
- Use high-quality images (800x500 recommended)
- Images from Unsplash are free to use
- Keep descriptions concise (2-3 sentences)
- Ratings should be 3.5-5.0

### 2. Update Routes

File: `src/data/data.js`

```javascript
export const routeData = [
  {
    from: 'Place A',
    to: 'Place B',
    distance: '12 km',
    time: '25 mins'
  }
]
```

### 3. Update Accommodations

File: `src/data/data.js`

```javascript
export const staysData = {
  'Place Name': [
    {
      id: 1,
      name: 'Hotel Name',
      type: 'Hotel',
      image: 'url',
      pricePerNight: '₹2,500 - ₹4,000',
      rating: 4.7,
      reviews: 312,
      amenities: ['WiFi', '24/7 Service', 'Restaurant'],
      contact: '+91-XXXXXXXXXX'
    }
  ]
}
```

### 4. Update Food Items

File: `src/data/data.js`

```javascript
export const foodData = [
  {
    id: 1,
    name: 'Dish Name',
    image: 'url',
    description: 'Description',
    restaurant: 'Restaurant type',
    avgPrice: '₹150-250'
  }
]
```

### 5. Update Trip Plans

File: `src/data/data.js`

```javascript
export const tripPlans = [
  {
    id: 1,
    title: 'Plan Title',
    duration: '1 Day',
    price: '₹1,500 - ₹2,500',
    itinerary: [
      { time: '9:00 AM', activity: 'Activity 1' },
      { time: '2:00 PM', activity: 'Activity 2' }
    ]
  }
]
```

---

## 🎯 Component Customization

### Hero Section

File: `src/components/Hero.jsx`

```javascript
// Change background image
backgroundImage: 'url(YOUR_IMAGE_URL)',

// Change title
<h1>Your Title Here</h1>

// Change subtitle
<p>Your Subtitle Here</p>
```

### Header/Navigation

File: `src/components/Header.jsx`

```javascript
// Add/remove navigation links
const navLinks = [
  { label: 'Your Link', href: '#your-section' },
]
```

### Footer

File: `src/components/Footer.jsx`

```javascript
// Update contact info
const phone = "+91-YOUR-PHONE";
const email = "your-email@example.com";

// Update social links
const socialLinks = [
  { platform: 'facebook', url: 'YOUR_URL' },
]

// Update WhatsApp number
href="https://wa.me/YOUR_WHATSAPP_NUMBER"
```

---

## 🎬 Animation Customization

### Add Animation to Element

File: `src/index.css`

```css
@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slideInRight {
  animation: slideInRight 0.6s ease-out;
}
```

Use in component:
```javascript
<div className="animate-slideInRight">
  Your content
</div>
```

### Modify Animation Speed

File: `tailwind.config.js`

```javascript
animation: {
  'fade-in': 'fadeIn 0.6s ease-in',    // Change 0.6s
  'float': 'float 3s ease-in-out infinite', // Change 3s
}
```

---

## 🔤 Typography Customization

### Change Font

File: `index.html`

```html
<!-- Current: Poppins -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<!-- Change to: Inter -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

File: `tailwind.config.js`

```javascript
theme: {
  fontFamily: {
    'sans': ['Inter', 'sans-serif'],
  }
}
```

### Text Size Customization

File: `tailwind.config.js`

```javascript
fontSize: {
  'xs': ['12px', '16px'],
  'sm': ['14px', '20px'],
  'base': ['16px', '24px'],
  'lg': ['18px', '28px'],
  'xl': ['20px', '28px'],
}
```

---

## 📱 Responsive Design

### Breakpoints

Tailwind CSS breakpoints used:
- `sm`: 640px (tablets)
- `md`: 768px (small desktops)
- `lg`: 1024px (desktops)
- `xl`: 1280px (large desktops)

### Example: Responsive Grid

```javascript
// Mobile: 1 column, Tablet: 2 columns, Desktop: 3 columns
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
```

---

## 🌙 Dark Mode

### How it works
- Toggle in Header component
- Uses `dark:` classes
- Example: `dark:bg-slate-900`

### Customize Dark Colors

File: `tailwind.config.js`

```javascript
darkMode: 'class',
theme: {
  extend: {
    colors: {
      'slate': {
        '900': '#0f172a', // Change dark background
      }
    }
  }
}
```

### Add Dark Mode to New Element

```javascript
<div className="bg-white dark:bg-slate-800">
  Content looks light in light mode, dark in dark mode
</div>
```

---

## 🔗 SEO Customization

### Meta Tags

File: `index.html`

```html
<meta name="description" content="Your description">
<meta name="keywords" content="shillong, tourism, travel">
<meta property="og:title" content="Explore Shillong">
<meta property="og:description" content="Your description">
<meta property="og:image" content="image-url">
```

### Semantic HTML

Use proper heading hierarchy:
```javascript
<h1>Main Title (Only one per page)</h1>
<h2>Section Title</h2>
<h3>Subsection Title</h3>
```

---

## 📊 Performance Optimization

### Image Optimization

```javascript
// Use optimized images
<img 
  src="image.jpg" 
  alt="Descriptive text"
  loading="lazy"
/>
```

### CSS Optimization

The project already uses:
- Tailwind CSS (optimized for production)
- Minimal custom CSS
- No unused styles in build

### JavaScript Optimization

- React lazy loading for code splitting
- Event delegation where possible

---

## 🔌 Plugin Customization

### Add New Library

```bash
npm install library-name
```

Example: Add Framer Motion for animations

```bash
npm install framer-motion
```

Then use in component:
```javascript
import { motion } from 'framer-motion';

<motion.div animate={{ x: 100 }} />
```

---

## ⚙️ Build Configuration

### Vite Config

File: `vite.config.js`

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,           // Change port
    open: true,           // Auto-open in browser
  },
});
```

### Tailwind Config

File: `tailwind.config.js`

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",  // Include all JS/JSX files
  ],
  // ... theme, plugins
}
```

---

## 🔑 Environment Variables

File: `.env`

```bash
VITE_GOOGLE_MAPS_API_KEY=your_key
VITE_WHATSAPP_NUMBER=919876543210
VITE_BACKEND_URL=https://api.example.com
```

Use in code:
```javascript
const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
```

---

## 📦 Package Customization

File: `package.json`

```json
{
  "name": "your-project-name",
  "version": "1.0.0",
  "description": "Your description",
  "author": "Your name",
  "license": "MIT"
}
```

---

## 🧪 Testing Setup

To add testing (Jest + React Testing Library):

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest
```

Create test file: `src/components/__tests__/Header.test.jsx`

---

## 🚀 Advanced Customizations

### Add Page Preloading

```javascript
// In App.jsx
useEffect(() => {
  // Preload images
  placesData.forEach(place => {
    const img = new Image();
    img.src = place.image;
  });
}, []);
```

### Add Analytics

```javascript
// Add Google Analytics to index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

### Add Service Worker (PWA)

```bash
npm install vite-plugin-pwa
```

Configure in `vite.config.js` for offline support.

---

## 💾 Backup & Version Control

```bash
# Initialize git
git init

# Create main branch
git branch -M main

# Add remote
git remote add origin https://github.com/yourusername/explore-shillong.git

# Commit changes
git add .
git commit -m "Your message"
git push -u origin main
```

---

## 📚 Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Docs](https://vitejs.dev)
- [Lucide Icons](https://lucide.dev)

---

**Happy Customizing! 🎨**
