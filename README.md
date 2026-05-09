# 🥭 Multani Mangoes — Premium Website

React + Vite project. Tailwind-free (custom CSS used for full design control).

## Project Structure

```
multani-mangoes/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # Entry point
    ├── App.jsx           # Root component + routing
    ├── index.css         # Global styles + animations
    ├── data.js           # Products, testimonials, gallery data
    ├── assets/           # 📸 YOUR IMAGES & VIDEOS
    │   ├── mangoes-fresh.jpg
    │   ├── storage.jpg
    │   ├── orchard1.jpg
    │   ├── orchard2.jpg
    │   ├── tree-fruit.jpg
    │   ├── closeup.jpg
    │   ├── evening.jpg
    │   ├── video-orchard1.mp4
    │   ├── video-orchard2.mp4
    │   ├── video-harvest.mp4
    │   └── video-trees.mp4
    ├── components/
    │   ├── NavBar.jsx    # Sticky navbar with mobile menu
    │   ├── Cart.jsx      # Slide-in cart sidebar
    │   ├── ProductCard.jsx
    │   └── Footer.jsx
    └── pages/
        ├── HomePage.jsx      # Hero (video bg) + products + gallery scroll + testimonials + CTA
        ├── ProductsPage.jsx  # Filter + sort + order steps
        ├── GalleryPage.jsx   # Masonry grid (images + videos) + lightbox
        ├── AboutPage.jsx     # Story + farming process + stats
        └── ContactPage.jsx   # WhatsApp order form + contact info
```

## Setup & Run

```bash
cd multani-mangoes
npm install
npm run dev
```

Browser mein khuljayega: http://localhost:5173

## Build (Production)

```bash
npm run build
```

`dist/` folder ban jayega — kisi bhi hosting (Netlify, Vercel, cPanel) par upload karein.

## WhatsApp Number Change Karna

`src/data.js` aur `src/pages/ContactPage.jsx` mein:
```
923001234567  →  apna number yahan likhein (country code ke saath, no spaces/dashes)
```

## Features
- ✅ 5 Pages: Home, Products, Gallery, About, Contact
- ✅ Sliding Cart with WhatsApp checkout
- ✅ Real images & videos aapki apni
- ✅ Video background (Hero section)
- ✅ Masonry gallery with lightbox
- ✅ Filter + sort on Products page
- ✅ WhatsApp order form (Contact page)
- ✅ Fully responsive (mobile + desktop)
- ✅ Smooth animations throughout
- ✅ Cormorant Garamond + Plus Jakarta Sans fonts
