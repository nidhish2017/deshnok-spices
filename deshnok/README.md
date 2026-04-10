# Deshnok Spices — Website Setup Guide

## Folder Structure

```
deshnok-spices/
├── index.html              ← Home Page
├── products.html           ← Products Listing Page
├── product-detail.html     ← Product Detail Page (dynamic via URL params)
├── about.html              ← About Page
├── contact.html            ← Contact Page
├── style.css               ← All styles (global + per-page)
├── script.js               ← Navigation, AOS, Leaflet Map logic
├── README.md               ← This file
└── assets/                 ← ⚠️ YOU MUST CREATE THIS FOLDER AND ADD IMAGES
    ├── hero-bg.jpg         ← Full-screen hero background (spices/flat lay)
    ├── about-bg.jpg        ← About page hero background
    ├── about-strip.jpg     ← About section side image (spice processing)
    ├── team.jpg            ← Team/founder photo
    ├── turmeric.jpg        ← Turmeric product image
    ├── red-chili.jpg       ← Red chili product image
    ├── coriander.jpg       ← Coriander product image
    ├── garam-masala.jpg    ← Garam masala product image
    ├── cumin.jpg           ← Cumin seeds product image
    ├── cardamom.jpg        ← Cardamom product image
    ├── black-pepper.jpg    ← Black pepper product image
    └── biryani-masala.jpg  ← Biryani masala product image
```

---

## Image Requirements

| Image File        | Ideal Size      | Description                                          |
|-------------------|-----------------|------------------------------------------------------|
| hero-bg.jpg       | 1920×1080px+    | Full-screen background — colorful spice flat lay     |
| about-bg.jpg      | 1920×800px      | About hero — spice farm or warehouse photo           |
| about-strip.jpg   | 800×600px       | Processing/packaging photo, portrait orientation     |
| team.jpg          | 800×600px       | Owner/team portrait or workspace                     |
| turmeric.jpg      | 600×500px       | Close-up turmeric — golden tones                     |
| red-chili.jpg     | 600×500px       | Red chili — dramatic deep reds                       |
| coriander.jpg     | 600×500px       | Coriander seeds — earthy greens/beiges               |
| garam-masala.jpg  | 600×500px       | Mixed spice pile or bowl                             |
| cumin.jpg         | 600×500px       | Cumin seeds close-up                                 |
| cardamom.jpg      | 600×500px       | Green cardamom pods                                  |
| black-pepper.jpg  | 600×500px       | Black peppercorns                                    |
| biryani-masala.jpg| 600×500px       | Spice blend / mixed masala                           |

### Free Image Sources (recommended)
- **Unsplash**: unsplash.com — search "turmeric", "indian spices", "red chili"
- **Pexels**: pexels.com — same searches
- **Pixabay**: pixabay.com — free commercial use

---

## How to Run Locally

### Option 1 — VS Code Live Server (Recommended)
1. Install the "Live Server" extension in VS Code
2. Open the `deshnok-spices/` folder in VS Code
3. Right-click `index.html` → "Open with Live Server"

### Option 2 — Python HTTP Server
```bash
cd deshnok-spices
python -m http.server 8080
# Visit: http://localhost:8080
```

### Option 3 — Node.js (npx)
```bash
cd deshnok-spices
npx serve .
```

> ⚠️ **Do NOT open HTML files directly by double-clicking** — the Leaflet map
> and some features require a local server (http://) to work correctly.

---

## Features

### Navigation
- Fixed transparent nav → becomes dark + blurred on scroll
- Mobile hamburger menu with animated open/close
- Active link highlighting per page

### Home Page (index.html)
- Full-screen hero with parallax image zoom on load
- Animated hero text (staggered fade-up on load)
- Marquee ticker with brand keywords
- About strip section
- Product cards (4) with hover glow + click-to-detail
- **Interactive Leaflet Map** (dark theme) with markers for:
  - India (HQ — Deshnok, Bikaner)
  - Dubai, UAE
  - United States
  - Nepal
  - Canada
- Stats bar (countries, products, volume, years)
- CTA section → Contact page

### Products Page (products.html)
- Filter buttons: All / Ground / Whole / Blend
- 8 product cards with category filtering (animated show/hide)
- Each card links to product detail page

### Product Detail (product-detail.html)
- URL-param driven: `?product=turmeric` / `?product=chili` / etc.
- Sticky product image (desktop)
- Product name, category, description
- Spec grid (origin, form, packing, MOQ)
- Feature checklist (4 quality points)
- Related products section (3 cards)

### About Page (about.html)
- Hero banner with overlay
- Sticky sidebar story layout
- Export markets grid with flags
- Values cards (01–04)
- Team/founder section
- Certifications grid (FSSAI, APEDA, FDA, Spices Board)

### Contact Page (contact.html)
- Owner info: Ramesh Kumar Jangid
- Phone: +91 98765 43210
- Email: export@deshnokspices.com
- Address: Deshnok, Bikaner, Rajasthan — 334801
- Full contact form (Name, Email, Phone, Country, Inquiry Type, Message)
- Form submission feedback (button changes to "Sent ✓")

---

## Customising Contact Details

Edit these values in ALL HTML files and in `contact.html`:

```
Owner Name:  Ramesh Kumar Jangid   →  change to real owner name
Phone:       +91 98765 43210       →  change to real phone number
Email:       export@deshnokspices.com → change to real email
Address:     Deshnok, Bikaner, Rajasthan 334801  →  adjust if needed
```

---

## Third-Party Libraries Used (all CDN, no install needed)

| Library    | Version | Purpose                         |
|------------|---------|----------------------------------|
| AOS.js     | 2.3.4   | Scroll reveal animations         |
| Leaflet.js | 1.9.4   | Interactive map                  |
| Google Fonts | —     | Cormorant Garamond + Jost fonts  |

All loaded from CDN — no npm install required.

---

## Browser Support

- Chrome / Edge — Full support ✅
- Firefox — Full support ✅
- Safari — Full support ✅
- Mobile (iOS/Android) — Responsive ✅

---

## Deployment

To deploy online, upload the entire folder to:
- **Hostinger / cPanel** — upload via File Manager
- **Netlify** — drag & drop the folder at netlify.com/drop
- **GitHub Pages** — push to a repo, enable Pages
- **Vercel** — `vercel deploy` from the folder

---

*Deshnok Spices — Pure. Authentic. Global.*
