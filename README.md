# Maurya Ethnic Wear - Landing Page

Production-ready, mobile-first luxury landing page for **Maurya Ethnic Wear**, faithfully replicating the composition, proportions, typography, materials, colors, and layout of `design-reference.png`.

---

## 🌟 Highlights & Implementation Details

- **Mobile-First & Proportional Canvas Scaling**:
  - Implements the 845 × 1862 reference canvas using modern CSS Container Queries (`cqw`).
  - Scales edge-to-edge on mobile devices (320px, 390px, 430px) and centers smoothly on desktop viewports with a continuous ivory backdrop (`#F5ECE1` / `#F6EEE3`).
  - Zero artificial phone frames or card borders on desktop.
- **Brand Lockup & Artwork**:
  - Direct integration of `maurya background.png` as the composition background (ivory silk texture, top-left metallic gold botanical branch, bottom embroidered textile folds, and bottom-right gold branch).
  - Uses `test_emblem.png` as the emblem, placed immediately above the high-contrast serif **Maurya** wordmark.
  - Symmetrically framed by fine antique gold rules with widely tracked **ETHNIC WEAR** descriptor.
  - Tracked antique gold tagline: `TRADITION • STYLE • YOU`.
  - Exquisite Baskervville typography for introductory copy, labels, and CTA.
- **Interactive Controls**:
  - **Social Row**: Google Review (official multicolor G), Instagram (vivid camera gradient), WhatsApp (green speech bubble with handset), nested inside ivory circular buttons with fine gold borders and warm drop shadows.
  - **Website CTA Pill**: Outlined globe, slim vertical divider, "Visit Our Website", and right-facing chevron.
  - Each social circle and its caption form a single unified clickable target.
  - Minimum touch targets strictly exceed 44 × 44 CSS pixels across all mobile devices.
- **Configurable Link Architecture (`brandConfig.js`)**:
  - Single editable configuration file for brand name, logo path, and destinations.
  - When links are empty, controls render in full visual fidelity without jumping to the top of the page, reloading, or showing placeholder text to visitors.
  - When URLs are configured, they automatically become keyboard-accessible links (`target="_blank"`, `rel="noopener noreferrer"`) with descriptive accessible names and visible focus indicators.
  - WhatsApp field automatically normalizes phone numbers, `wa.me/` paths, or full URLs into valid `https://wa.me/...` links.

---

## 🛠 Project Structure

```
├── assets/
│   ├── background.png        # Sourced from maurya background.png
│   ├── client-logo.png       # Transparent circular emblem
│   └── test_emblem.png       # Direct client logo asset
├── brandConfig.js            # Editable brand name, logo path & link URLs
├── index.html                # Semantic HTML5 with accessible markup & SVG icons
├── style.css                 # Container-query responsive styling
├── app.js                    # Controller managing brandConfig, states & URL normalization
├── package.json              # Vite build & development scripts
└── dist/                     # Optimized production build
```

---

## ⚙️ Configuration (`brandConfig.js`)

Edit `brandConfig.js` to update destination URLs:

```javascript
export const brandConfig = {
  name: "Maurya Ethnic Wear",
  logoSrc: "/assets/client-logo.png",
  wordmark: "Maurya",
  descriptor: "ETHNIC WEAR",
  tagline: "TRADITION • STYLE • YOU",
  introduction: {
    line1: "Explore our exquisite collection",
    line2: "of ethnic wear.",
  },
  ctaLabel: "Visit Our Website",
  links: {
    googleReview: "https://g.page/r/your-id/review",
    instagram: "https://instagram.com/your-handle",
    whatsapp: "https://wa.me/919876543210",
    website: "https://yourwebsite.com",
  },
};
```

---

## 🚀 Development & Build Commands

1. **Development Server**:
   ```bash
   npm run dev
   ```
2. **Production Build**:
   ```bash
   npm run build
   ```
3. **Preview Production Build**:
   ```bash
   npm run preview
   ```
