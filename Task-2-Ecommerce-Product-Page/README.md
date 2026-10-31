# Task 2 — EMBER / STREET: Premium Orange Fashion E-Commerce Website

**Saiket Systems Web Development Internship**  
- **Candidate Name**: Sanskar Ravindra Bandekar  
- **Candidate Reference ID**: `SKS/A2/C168188`  
- **Internship Duration**: 1 October 2026 – 1 November 2026  
- **Work Mode**: Remote  
- **Task**: Task 2 — E-Commerce Product Page  
- **Project Folder**: `Task-2-Ecommerce-Product-Page/`

---

## 1. Executive Summary & Approved Design Reference

Task 2 implements **EMBER / STREET**, an original fictional premium fashion label positioned around architectural outerwear, contemporary winter collections, and expressive streetwear.

Rather than implementing a conventional white e-commerce interface, the entire website faithfully reproduces the design philosophy, composition, warm amber lighting, floating campaign panel, and color atmosphere established by the approved design reference (`reference/hero-reference.jpg`).

```
Task-2-Ecommerce-Product-Page/
├── index.html                                 # Semantic HTML5 e-commerce structure
├── styles.css                                 # Continuous radiant orange campaign CSS tokens & responsive rules
├── script.js                                  # Vanilla JavaScript e-commerce interaction engine
├── README.md                                  # Complete task documentation
├── reference/
│   └── hero-reference.jpg                     # Preserved approved design reference
└── images/
    ├── jacket-orange-main.png                 # Isolated hero puffer jacket (Vibrant Orange)
    ├── jacket-black-thumb.png                 # Alternate Obsidian Black edition preview
    ├── puffer-orange-front.jpg                # Multi-angle front studio view
    ├── puffer-orange-back.jpg                 # Multi-angle back studio view
    ├── puffer-orange-side.jpg                 # Multi-angle profile studio view
    ├── puffer-fabric-detail.jpg               # Macro fabric & waterproof zipper texture
    ├── puffer-black-front.jpg                 # Obsidian Black colorway studio asset
    ├── puffer-cream-front.jpg                 # Bone Cream colorway studio asset
    ├── hoodie-oversized.jpg                   # Urban Oversized Streetwear Hoodie (500 GSM)
    ├── winter-parka-burnt.jpg                 # Essential Winter Parka (10k Waterproof)
    ├── brand-story-campaign.jpg               # Editorial winter fashion campaign model
    ├── beanie-ribbed.jpg                      # Ribbed Street Beanie (100% Merino)
    ├── cargo-pants-black.jpg                  # Insulated Cargo Pants (Techwear Twill)
    └── thermal-fleece-cream.jpg               # Heavyweight Thermal Fleece (380G Sherpa)
```

---

## 2. Visual Identity & Brand System

- **Brand Name**: `EMBER / STREET`
- **Brand Tagline**: *"Confidence, wrapped in warmth."*
- **Primary Color Palette**:
  - **Vibrant Radiant Orange**: `#FF6500` (Core campaign environment)
  - **Deep Orange**: `#E94B00` (Mid-tones and gradients)
  - **Burnt Orange**: `#B94A12` (Card borders & accent surfaces)
  - **Amber Glow**: `#FF9B18` (Illumination, badges & active states)
  - **Dark Brown**: `#542508` (Panel depth & foundation surfaces)
  - **Warm Cream**: `#FFF5E8` (Editorial typography & pill buttons)
  - **Charcoal**: `#21150F` (Contrast dark accents)
- **Typography Hierarchy**:
  - Headlines: `'Syne'` and `'Plus Jakarta Sans'` (Bold architectural typography)
  - Specs & Technical Labels: `'Space Grotesk'` (Clean geometric monospace)
  - Body & Microcopy: `'Inter'` (Optimized legibility)

---

## 3. Implemented Sections & Features

### 1. Hero Section (Exact Reproduction of Approved Reference)
- Floating rounded campaign panel with subtle inner radial vignette and 40px border-radius.
- Minimal top navigation bar:
  - Typography logo: `EMBER / STREET`.
  - Translucent pill menu (`PUFFER JACKET`, `ALL PRODUCTS`, `ABOUT US`, `CONTACT`).
  - Interactive Wishlist counter and Shopping Bag drawer trigger.
  - Responsive hamburger trigger for mobile viewports.
- 3-column asymmetric editorial hero layout:
  - **Left**: Carousel arrow controls (`‹` and `›`), editorial headline (*"STAND OUT WITHOUT TRYING."*), warm-white body copy, white pill CTA button (*"Get the look ›"*), and social links (Instagram, Facebook, Dribbble, Behance).
  - **Center**: Floating 3D Studio Puffer Jacket centerpiece with ambient stage glow, soft contact drop shadow, interactive color swatches (Orange, Black, Cream), and centered tagline (*"Confidence, wrapped in warmth."*).
  - **Right**: Pricing badge (`₹4,999` with `₹6,999` strikethrough & `29% OFF`), interactive circular size selector (`S`, `M`, `L`, `XL`), live stock indicator (*"In Stock • Ships in 24 Hours"*), quantity selector (`−` / `+`), primary `"ADD TO BAG"` button, and clickable alternate edition preview (*Obsidian Black Edition*).

### 2. The Outerwear Edit (Featured Collection)
- 3 rich terracotta glass-morphic product cards:
  - *Studio Puffer Jacket* (`₹4,999`)
  - *Urban Oversized Hoodie* (`₹2,899`)
  - *Essential Winter Jacket* (`₹5,499`)
- Hover zoom animations, quick-view overlay triggers, wishlist heart toggles, and direct `"ADD TO BAG +"` buttons.

### 3. Built for Every Kind of Weather (Brand Story)
- Editorial fashion campaign photography featuring high-contrast amber rim lighting.
- Brand manifesto block with highlighted quote and narrative on architectural volume.
- 3 numbered core pillars:
  - `01` Architectural Volume
  - `02` Thermal Insulation
  - `03` Urban Weatherproofing

### 4. Studio Puffer Specifications (Interactive Spec Tabs)
- Three interactive tabbed panels:
  - **Overview**: Design philosophy, comfort styling, and designer quote.
  - **Key Features**: 6 feature cards highlighting segmented construction, waterproof front zip, protective storm collar, fleece-lined pockets, bungee hem cinch, and winter layering versatility.
  - **Technical Specs**: Structured specification table covering shell materials, 700 fill-power duck down sourcing, fit profile, available sizes, colourways, and garment weight.

### 5. Studio Perspectives (Multi-Angle Gallery)
- Interactive studio showcase displaying 4 distinct garment perspectives:
  - `01 Front`: Front perspective volume and horizontal baffles.
  - `02 Back`: Back ergonomic shoulder taper and clean seam alignment.
  - `03 Profile`: Articulated sleeve posture and stand-up collar profile.
  - `04 Texture`: Macro ripstop weave and weatherproof polyurethane zipper.
- Smooth image fading and dynamic perspective label badge.

### 6. The EMBER Commitment (Customer Experience & Assurance)
- 4 white-glove assurance cards:
  - Complimentary Dispatch (free over ₹2,999)
  - 14-Day Seamless Size Exchanges
  - Encrypted Shopping Architecture (256-bit demonstration security)
  - Outerwear Concierge Support

### 7. Complete the Wardrobe (Style Pairings)
- 3 complementary styling pieces:
  - *Ribbed Street Beanie* (`₹999`, 100% Extrafine Merino)
  - *Insulated Cargo Pants* (`₹3,299`, Techwear Stretch Twill)
  - *Heavyweight Thermal Fleece* (`₹2,499`, 380 GSM Sherpa)

### 8. Luxury Dark-Brown Footer
- Newsletter subscription card with regex email validation and instant drop-list confirmation toast.
- 4-column brand directory covering Collections, Company Manifesto, Customer Care, and sizing guides.
- Academic demonstration metadata acknowledging Saiket Systems Internship, candidate identification, and back-to-top smooth anchor.

### 9. Slide-Over Shopping Bag Drawer
- Slide-over panel with blurred backdrop and slide-in transition.
- Dynamic free shipping calculation towards the ₹2,999 threshold with an animated progress bar.
- Real-time cart state rendering with item thumbnails, size/color meta, quantity stepper, item removal, and live subtotal calculation.
- Empty bag state with direct call-to-action to explore collections.
- Demonstration checkout simulation with interactive toast confirmation.

### 10. Quick View Modal Dialog & Toast System
- Accessible modal dialog for instant garment preview without page reloads.
- Colorway and size selection inside modal with direct add-to-cart capability.
- Dismissal via close button, backdrop click, or `Escape` key.
- Floating toast notification system providing feedback for cart additions, wishlist updates, and form submissions.

---

## 4. Verification & Testing

### 1. Viewport Responsiveness & Horizontal Overflow Audit
Verified using Chrome DevTools Protocol (CDP) device metrics emulation:

| Viewport Width | Device Emulation | Scroll Width | Client Width | Horizontal Overflow | Result |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **375 CSS px** | iPhone SE / Mobile Compact | 375 px | 375 px | **0 px** | **PASSED** |
| **390 CSS px** | iPhone 12/13/14 Standard | 390 px | 390 px | **0 px** | **PASSED** |
| **430 CSS px** | iPhone Pro Max / Plus | 430 px | 430 px | **0 px** | **PASSED** |
| **768 CSS px** | iPad / Tablet Portrait | 768 px | 768 px | **0 px** | **PASSED** |
| **1366 CSS px** | Standard Desktop Display | 1366 px | 1366 px | **0 px** | **PASSED** |

### 2. Screenshot Deliverables

| Deliverable File | Target Viewport | Verified Image Dimensions | File Size | Status |
| :--- | :---: | :---: | :---: | :---: |
| **`Task-2-Ecommerce-Desktop.png`** | 1366 CSS px | **1366 &times; 7913 px** | 5.03 MB | Verified (Hero down to Footer) |
| **`Task-2-Ecommerce-Mobile.png`** | 390 CSS px | **390 &times; 13925 px** | 3.23 MB | Verified (Hero down to Footer) |

Both screenshots are archived in:  
`c:\Users\sansk\Desktop\Saiket-Systems-Internship\Submission\Screenshots\`

### 3. Shopping Interactions Automated Verification Suite
All 14 shopping interactions were validated in actual headless browser sessions via Chrome DevTools Protocol:
1. **Product thumbnail selection**: Passed (Gallery switch to Back perspective, active angle label updated).
2. **Previous / next gallery controls**: Passed (Hero carousel smoothly cycles variants).
3. **Colour selection**: Passed (Active swatch switch to Obsidian Black, jacket image updated).
4. **Size selection**: Passed (Active size pill toggle to L, `aria-checked="true"` updated).
5. **Quantity stepper**: Passed (Increment to 3, decrement to 2 verified).
6. **Add to Bag**: Passed (Item pushed to cart, slide-over drawer triggered open).
7. **Cart item counter**: Passed (Header badge and drawer counter updated in sync).
8. **Cart quantity modification**: Passed (In-cart `+` and `−` steppers dynamically update quantities).
9. **Remove item from cart**: Passed (Item deleted, empty bag state rendered correctly).
10. **Subtotal calculation**: Passed (Dynamic subtotal `₹4,999` and free shipping threshold unlocked).
11. **Wishlist toggle**: Passed (Heart icon toggle to active state `♥`, header wishlist badge updated).
12. **Quick View modal**: Passed (Modal opens with correct title, price `₹2,899`, and responsive sizing).
13. **Newsletter validation**: Passed (Regex error for invalid email; success feedback and drop-list toast for valid email).
14. **Close controls**: Passed (Quick View modal close button and cart drawer close button function correctly).

---

## 5. Technology Stack

- **HTML5**: Semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), ARIA attributes (`aria-selected`, `aria-hidden`, `aria-live`, `aria-expanded`, `role="tablist"`, `role="tab"`).
- **CSS3**: CSS Custom Properties (`:root`), Flexbox, CSS Grid, multi-layer radial and linear gradients, cubic-bezier transition curves, backdrop filters, clamp-based responsive typography.
- **Vanilla JavaScript**: ES6+ modules, state-driven cart manager, DOM event delegation, regex validation, zero third-party framework overhead.

