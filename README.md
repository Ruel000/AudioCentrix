# 🎵 Audio Centrix – Sound & Lights Rental Website

A fully functional, responsive multi-page website for **Audio Centrix**, a professional audio and lighting rental company based in La Trinidad, Benguet.

## 🚀 Live Demo

Deploy instantly with **GitHub Pages** (see instructions below).

---

## 📄 Pages

| Page | Description |
|------|-------------|
| 🏠 **Home** | Hero, services overview, why choose us, stats, CTA |
| 🔊 **Services** | Sound equipment, lighting gear, event production services |
| ℹ️ **About** | Company story, stats, values, mission |
| 🖼️ **Gallery** | Filterable image gallery with lightbox (Concert / Wedding / Corporate) |
| 📞 **Contact** | Contact form, info, embedded OpenStreetMap |
| 📋 **Booking** | Quote request form with service selection |

---

## 🛠️ Tech Stack

- **HTML5** – Semantic, accessible markup
- **CSS3** – Custom properties, Flexbox, Grid, animations
- **Bootstrap 5.3** – Responsive grid and components (via CDN)
- **Bootstrap Icons** – Icon library (via CDN)
- **Google Fonts** – Bebas Neue + DM Sans (via CDN)
- **Vanilla JavaScript** – SPA navigation, gallery filters, lightbox, form handling, counter animations

> ✅ **No build tools required.** No Node.js. No npm. Just open `index.html` in a browser.

---

## 📁 File Structure

```
AudioCentrix/
├── index.html          ← All 6 pages (SPA-style navigation)
├── css/
│   └── style.css       ← All custom styles
├── js/
│   └── main.js         ← Navigation, gallery, lightbox, forms
└── images/
    └── logo.png        ← Company logo
```

---

## ▶️ Run Locally

### Option 1 – Just open the file
Double-click `index.html` — it works immediately in any modern browser.

### Option 2 – Local server (recommended for best experience)
```bash
# Python 3
python -m http.server 8080

# Then open http://localhost:8080
```

---

## 🌐 Deploy to GitHub Pages

1. **Create a new GitHub repository** (e.g. `audio-centrix`)
2. **Upload all files** keeping the folder structure:
   ```
   index.html
   css/style.css
   js/main.js
   images/logo.png
   ```
3. Go to **Settings → Pages**
4. Under **Source**, select `main` branch → `/ (root)`
5. Click **Save** — your site will be live at:
   ```
   https://yourusername.github.io/audio-centrix/
   ```

### Using Git CLI
```bash
git init
git add .
git commit -m "Initial commit – Audio Centrix website"
git remote add origin https://github.com/yourusername/audio-centrix.git
git branch -M main
git push -u origin main
```
Then enable GitHub Pages in repository Settings.

---

## ✨ Features

- **Single-file SPA** – All pages in one `index.html`, no page reloads
- **Fully responsive** – Mobile, tablet, and desktop layouts
- **Gallery with filters** – Filter by Concert / Wedding / Corporate with smooth transitions
- **Lightbox** – Click any gallery image to view full-size
- **Working forms** – Contact and booking forms with validation and toast notifications
- **Animated counters** – Stats count up when scrolled into view
- **Embedded map** – OpenStreetMap (no API key needed)
- **Accessible** – Semantic HTML, ARIA labels, keyboard navigation

---

## 🎨 Design

- **Color scheme**: Black & Red (`#DC2626`) — matches original Figma `theme.css`
- **Typography**: Bebas Neue (headings) + DM Sans (body)
- **Design system**: CSS custom properties for easy theming

---

## 📝 Customization

Edit `index.html` to update:
- Business name, phone, email, address
- Hero images (Unsplash URLs)
- Gallery images and categories
- Prices, services, team info

Edit `css/style.css` to change:
- `--accent` color variable for brand color
- Fonts, spacing, card styles

---

*Built with HTML, CSS & Bootstrap 5 — Plug and Play, no dependencies to install.*
