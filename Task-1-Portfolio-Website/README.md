# Task 1: Online Portfolio Website

**Internship**: Saiket Systems Web Development Internship  
**Candidate**: Sanskar Ravindra Bandekar  
**Candidate Reference ID**: SKS/A2/C168188  
**Internship Duration**: 1 October 2026 – 1 November 2026  
**Work Mode**: Remote  
**Status**: Implementation Completed & Verified

---

## 1. Project Overview

This project is a high-fidelity web implementation of the approved **Developer Portfolio UI Design** exported from Google Stitch (`stitch_sanskar_bandekar_developer_portfolio/`). The implementation faithfully reproduces the approved visual identity, typography hierarchy, asymmetric editorial layout, and color palette across desktop and mobile devices.

The website is engineered entirely with **Semantic HTML5**, **Modern CSS3**, and **Vanilla JavaScript**, without external frameworks, build tools, or bloated dependencies.

---

## 2. Approved Design References & Visual Composition

The codebase is built strictly against the two approved Stitch exports preserved in `stitch_sanskar_bandekar_developer_portfolio/`:
1. `web view.png` (Desktop / Web view reference)
2. `mobile view.png` (Mobile view reference)

### Approved Desktop Hero Architecture:
- **Asymmetric Split Surfaces**: Orange-left canvas (`linear-gradient(135deg, #FF5500, #E64500, #B83000)`) and clean warm-white right canvas (`#FAF9F6`).
- **Tall Bridging Editorial Portrait**: A tall vertical portrait card with rounded corners (`20px`), depth shadow, and editorial metadata badge (`MUMBAI, IN | DEVELOPER & DESIGNER`), visually bridging the seam between the orange and white surfaces.
- **Oversized Condensed Headline**: Massive `BUILD` headline using condensed sans-serif typography on the left.
- **Minimal Right Information**: Subtle `FRONTEND DEVELOPMENT` header, `CURRENTLY FOCUSED ON` focus panel, and editorial quote card with `SB` monogram avatar badge.

---

## 3. Technology Stack

- **Markup**: Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<blockquote>`, `<footer>`)
- **Styling**: CSS3 with CSS Custom Properties (Design Tokens), Flexbox, CSS Grid, and responsive media queries
- **Typography**: Google Fonts (`Bebas Neue`, `Space Grotesk`, `Inter`, `Playfair Display`)
- **Scripting**: Vanilla JavaScript (ES6+) for accessible drawer toggling, smooth scrolling, real-time form validation, and honest mailto generation
- **No Third-Party Frameworks**: Zero React, Next.js, or complex build bundlers required

---

## 4. File Structure

```
Task-1-Portfolio-Website/
│
├── index.html                                        # Semantic markup structure
├── styles.css                                        # Design tokens, layouts, and responsive styles
├── script.js                                         # Navigation, form validation, and interactions
├── README.md                                         # Task documentation and setup instructions
│
├── images/
│   ├── hero-portrait.png                             # Approved Stitch desktop editorial portrait asset
│   ├── hero-portrait-mobile.png                      # Stitch mobile framed portrait asset
│   └── candidate-portrait-placeholder.svg             # Stylized editable vector placeholder for candidate
│
└── stitch_sanskar_bandekar_developer_portfolio/       # Preserved official Stitch design references
    ├── web view.png                                  # Approved desktop reference
    └── mobile view.png                               # Approved mobile reference
```

---

## 5. Candidate Portrait Asset Note

Per project instructions, no photograph of the candidate has been fabricated:
- **Default Display Asset** (`images/hero-portrait.png`): High-resolution crop of the approved Stitch design mockup to preserve 100% visual fidelity to the reference.
- **Editable Vector Placeholder** (`images/candidate-portrait-placeholder.svg`): A custom-crafted SVG asset formatted with candidate initials (`SB`), candidate name (`Sanskar R. Bandekar`), degree (`B.E. in Information Technology`), and matching warm lighting.
- **Replacing with Actual Photo**: Sanskar can drop his actual high-resolution headshot into `images/hero-portrait.png` at any time without altering the layout.

---

## 6. Official Requirement Adherence & Content Authenticity

1. **Academic Degree Accuracy**:
   - Accurately displays: **Bachelor of Engineering in Information Technology (B.E. in Information Technology — In Progress)**.
2. **Cognifyz Internship Status**:
   - Status is properly set to **Tasks Submitted** with verification link to GitHub.
3. **Confirmed Availability & Scope**:
   - Availability badge accurately reads **WEB DEVELOPMENT PORTFOLIO**.
   - Hero category accurately reads **FRONTEND DEVELOPMENT**.
   - No unconfirmed freelance claims are made.
4. **Factual Descriptions (No Questionable Metrics)**:
   - Replaced questionable numeric marketing metrics with factual descriptions:
     - **Semantic HTML5**: Standards-compliant markup with logical document outline and semantic landmark elements.
     - **Responsive Layouts**: Mobile-first responsive architecture tested for zero horizontal overflow across devices.
     - **Modern JavaScript**: ES6+ vanilla JavaScript for performant interface interactions and robust validation.
5. **Project Placeholder**:
   - Project 3 is an honest editable concept placeholder: **More Projects Coming Soon** (*In Planning*).
6. **Transparent Form Submission**:
   - The contact form performs real-time client-side verification and clearly informs users that the site is static, providing a prefilled 1-click `mailto:sanskarbandekar06@gmail.com` link rather than falsely claiming a backend email was sent.

---

## 7. Responsive Breakpoints & Multi-Viewport Verification

Tested across viewports with Chrome DevTools Protocol device metrics:
- **375 CSS px** (iPhone SE / compact): `clientWidth: 375px`, `scrollWidth: 375px`, `hasOverflow: false`.
- **390 CSS px** (iPhone 12/13/14/15 standard): `clientWidth: 390px`, `scrollWidth: 390px`, `hasOverflow: false`.
- **430 CSS px** (iPhone Pro Max / Plus): `clientWidth: 430px`, `scrollWidth: 430px`, `hasOverflow: false`.
- **Desktop (1366 CSS px)**: Split hero canvas, tall bridging portrait, 4-column capability panels, and full contact layout.

---

## 8. Verification & Test Results

| Feature / Requirement | Test Performed | Result |
| :--- | :--- | :---: |
| **HTML5 Validation** | Validated semantic structure and element hierarchy | **PASS** |
| **CSS Syntax & Tokens** | Clean token variables, standard properties | **PASS** |
| **JavaScript Syntax** | Executed `node --check script.js` | **PASS (0 errors)** |
| **Mobile Drawer Navigation** | Toggle open/close, backdrop click, Escape key, link click close | **PASS** |
| **Internal Smooth Scroll** | Nav links, View Work (`#work`), Let's Talk (`#contact`), Back to top | **PASS** |
| **GitHub External Link** | Target blank, rel noopener noreferrer to Cognifyz repository | **PASS** |
| **Client-side Form Validation** | Empty fields blocked, email regex check, error message display | **PASS** |
| **Horizontal Overflow** | Tested at 375px, 390px, 430px, 1366px (`scrollWidth <= clientWidth`) | **PASS (0px overflow)** |
| **Mobile Screenshot Dimensions** | `Submission/Screenshots/Task-1-Portfolio-Mobile.png` | **PASS (390 x 9916)** |
| **Desktop Screenshot Dimensions** | `Submission/Screenshots/Task-1-Portfolio-Desktop.png` | **PASS (1366 x 5050)** |

---

## 9. How to View

Open `index.html` directly in any modern web browser:
```powershell
Start-Process "Task-1-Portfolio-Website\index.html"
```
Or serve via any local HTTP server:
```powershell
npx serve Task-1-Portfolio-Website
```
