# Postcards From Sanjay — Travel Blog

A premium, dark-mode travel blog branding page built as a fully static site, ready to deploy on **GitHub Pages**.

---

## 🗂️ Project Structure

```
postcards-from-sanjay/
├── index.html          ← Main page (all sections)
├── css/
│   └── style.css       ← All styles (dark mode, animations, responsive)
├── js/
│   └── main.js         ← Particles, scroll reveal, gallery, modals, forms
├── images/             ← Your photos go here
│   ├── sanjay-profile.jpg
│   ├── hero-poster.jpg
│   ├── bali.jpg
│   ├── santorini.jpg
│   ├── sahara.jpg
│   ├── patagonia.jpg
│   ├── kyoto.jpg
│   └── svalbard.jpg
└── videos/             ← Your MP4 files go here
    ├── hero.mp4
    ├── bali-story.mp4
    ├── sahara-night.mp4
    └── svalbard-midnight.mp4
```

---

## ✅ Sections Included

| Section | Description |
|---|---|
| 🎬 **Hero** | Full-screen video/fallback bg, animated title |
| 📊 **Stats** | Animated counters (countries, continents, stories, years) |
| 👤 **About** | Photo, bio, location meta, social links |
| 🖼️ **Gallery** | Masonry grid with filter tabs + lightbox |
| ▶️ **Videos** | 3-up video cards with modal player |
| 📍 **Marquee** | Scrolling destination ticker |
| 💡 **Travel Tips** | 6 tip cards with hover animations |
| 📬 **Contact** | Email/social methods + full contact form |
| 🔻 **Footer** | Newsletter signup, nav links, social icons |

---

## 📸 How to Add Your Photos

1. Place your `.jpg` or `.webp` files in the `/images/` folder
2. In `index.html`, find the `gallery-item` divs and:
   - Replace the `<div class="gallery-placeholder">` with `<img src="images/your-photo.jpg" alt="Description" />`
   - Add `data-src="images/your-photo.jpg"` to the `.gallery-item` for the lightbox

**Example:**
```html
<div class="gallery-item" data-category="asia" data-src="images/bali.jpg">
  <div class="gallery-img-wrap">
    <img src="images/bali.jpg" alt="Rice terraces in Bali, Indonesia" />
  </div>
  ...
</div>
```

---

## 🎬 How to Add Your Videos

1. Place `.mp4` files in the `/videos/` folder
2. In `index.html`, find `video-card` divs and:
   - Confirm `data-src="videos/your-video.mp4"` is set on the card
   - Replace `<div class="video-thumb-placeholder">` with an actual `<video>` tag with a poster image

**Example:**
```html
<div class="video-thumb">
  <video poster="images/thumb-bali.jpg" preload="none">
    <source src="videos/bali-story.mp4" type="video/mp4" />
  </video>
  <div class="play-btn-overlay">...</div>
</div>
```

> **Note:** GitHub Pages has a **100 MB file size limit** per file. For larger videos, consider hosting on Backblaze B2 or Cloudflare R2 and linking them via URL in `data-src`.

---

## 🎬 Hero Video

Uncomment the `<video>` tag in the hero section of `index.html`:

```html
<video id="hero-video" autoplay muted loop playsinline preload="none" poster="images/hero-poster.jpg">
  <source src="videos/hero.mp4" type="video/mp4" />
</video>
```

---

## 📬 Contact Form

The form currently shows a success message after 1.2s (simulated). To receive real emails:

**Option A — Formspree (free, easiest):**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get your endpoint URL
3. In `index.html`, change `<form id="contact-form">` to:
   ```html
   <form id="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST">
   ```
4. In `js/main.js`, replace the `setTimeout` simulation with `fetch()` to the Formspree endpoint

**Option B — Netlify Forms** (if you ever switch from GitHub Pages)

---

## 🚀 Deploy to GitHub Pages

```bash
# 1. Create a new GitHub repo named: yourusername.github.io
#    OR any repo name (will deploy to yourusername.github.io/repo-name)

# 2. Initialize git in this folder
git init
git add .
git commit -m "Initial commit — Postcards From Sanjay"

# 3. Push to GitHub
git remote add origin https://github.com/yourusername/postcards-from-sanjay.git
git push -u origin main

# 4. Enable GitHub Pages
# → Go to repo Settings → Pages → Source: "Deploy from branch" → Branch: main → / (root)
# → Site will be live at: https://yourusername.github.io/postcards-from-sanjay/
```

**Update the canonical URL** in `index.html` line 18:
```html
<link rel="canonical" href="https://yourusername.github.io/postcards-from-sanjay/" />
```

---

## 🛠️ Customisation Quick Reference

| Thing to change | Where |
|---|---|
| Blog name | `<title>`, `.nav-logo`, `.footer-logo` in `index.html` |
| Accent colours | `--amber`, `--coral`, `--teal` in `css/style.css` |
| Stats numbers | `data-count` attributes in `#stats` section |
| Travel tips content | `#tips` section in `index.html` |
| Social media links | `href="#"` links in About & Footer sections |
| Email address | `href="mailto:..."` in Contact section |
| Instagram handle | `@postcardsfromsanjay` in Contact section |

---

Built with ❤️ for Sanjay — Oslo, Norway 🇳🇴
