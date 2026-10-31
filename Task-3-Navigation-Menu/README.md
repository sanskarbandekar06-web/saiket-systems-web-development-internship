# Task 3 — NAV/STUDIO: Modern Navigation Menu Demonstration

**SaiKet Systems Web Development Internship**  
- **Candidate Name**: Sanskar Ravindra Bandekar  
- **Candidate Reference ID**: `SKS/A2/C168188`  
- **Internship Duration**: 1 October 2026 – 1 November 2026  
- **Work Mode**: Remote  
- **Task**: Task 3 — Create a Simple Navigation Menu  
- **Project Folder**: `Task-3-Navigation-Menu/`

---

## 1. Official Task Objective

Develop a webpage with a navigation menu linking to different sections of the document.

### Official Requirements:
- Learn to create hyperlinks (`<a href="#id">`).
- Implement CSS styles for navigation menus.
- Focus on clarity and user-friendliness.
- Ensure easy, accessible navigation between different website sections.
- Required Technologies: **HTML**, **CSS** (with minimal vanilla JavaScript for mobile hamburger menu toggle).

---

## 2. Design System & Visual Direction

The project implements **NAV/STUDIO**, a standalone, modern navigation demonstration website balancing charcoal depth, warm-white surfaces, and vibrant orange accents:

- **Surfaces & Foundations**:
  - Charcoal Dark: `#1C1917` / `#12100E`
  - Charcoal Surface: `#262220`
  - Warm White: `#FAF8F5`
  - Warm Cream: `#F3EFEA`
  - Card White: `#FFFFFF`
- **Accent Color**:
  - Vibrant Orange: `#FF6500` (hover transitions, active pills, badges, focus rings)
- **Typography Hierarchy**:
  - Headlines: `'Plus Jakarta Sans'` (Geometric, modern, bold hierarchy)
  - Copy: `'Inter'` (Clean legibility, generous line-height)
  - Technical / Badges: `'Space Grotesk'` (Clean monospace aesthetic)

---

## 3. Project File Organization

```
Task-3-Navigation-Menu/
├── index.html                                 # Semantic HTML5 document with unique section anchors
├── styles.css                                 # CSS custom properties, responsive layout & navigation styles
├── script.js                                  # Lightweight vanilla JavaScript for mobile menu & scrollspy
└── README.md                                  # Complete task documentation
```

---

## 4. Navigation Architecture & Functionality

### 1. Navigation Header
- **Logo**: Text-based brand identity: `NAV/STUDIO`.
- **Navigation Links**:
  1. `Home` &rarr; `#home`
  2. `About` &rarr; `#about`
  3. `Services` &rarr; `#services`
  4. `Portfolio` &rarr; `#portfolio`
  5. `Contact` &rarr; `#contact` (Styled as a prominent highlighted call-to-action button).
- **Sticky Behavior**: Header sticks to viewport top (`position: sticky; top: 0`) with glass-morphic backdrop blur (`backdrop-filter: blur(14px)`) and subtle elevation shadow on scroll.
- **Header Offset Protection**: `scroll-padding-top: calc(var(--header-height) + 32px)` on the root `html` element guarantees section headings are never obscured by the sticky navigation bar upon anchor jumping.

### 2. Interaction States & Wayfinding
- **Hover Transitions**: Smooth background pills and color transitions on hover.
- **Focus Rings**: `:focus-visible` provides clear 3px orange outlines with 3px offset for keyboard accessibility.
- **ScrollSpy Active Indicator**: Uses `IntersectionObserver` to track the visible section in the viewport and dynamically applies the `.active` indicator to the corresponding navigation link.
- **Mobile Hamburger Drawer**: Responsive menu button with comfortable 44px tap target that toggles the mobile drawer with smooth slide-down animation.
- **Drawer Auto-Close**: Clicking any mobile link automatically closes the navigation drawer and navigates to the section. Pressing `Escape` or clicking outside the header also dismisses the drawer.

---

## 5. Page Sections Overview

1. **Home Section (`#home`)**:
   - Eyebrow badge: `INTERACTIVE WAYFINDING DEMO`.
   - Main headline: *"Navigate Through Better Experiences."*
   - Clear introduction explaining the importance of intuitive navigation architecture.
   - Primary and secondary call-to-action buttons linking directly to `#about` and `#services`.
   - Interactive Quick Section Index card demonstrating internal page linking.
2. **About Section (`#about`)**:
   - Explains the cognitive psychology and structural science behind digital wayfinding.
   - Narrative card covering information hierarchy and accessibility.
   - 3 core tenets: Semantic Anchor Structures, Visual State Feedback, and Fluid Responsive Resilience.
3. **Services Section (`#services`)**:
   - 3 structured capability cards:
     - *Web Design*: Information architecture, typography systems, user journey mapping.
     - *Frontend Development*: Semantic HTML5, CSS custom properties, clean vanilla JavaScript.
     - *Responsive Design*: Fluid grid layouts, comfortable touch targets, zero horizontal overflow.
4. **Portfolio Section (`#portfolio`)**:
   - 3 illustrative demonstration entries representing internship concepts:
     - *Personal Developer Portfolio* (Task 1 Concept).
     - *E-Commerce Product Page* (Task 2 Concept).
     - *Interactive Web Application* (Task 6 Preview).
5. **Contact Section (`#contact`)**:
   - Heading: *"Let's Get in Touch."*
   - Contact details panel featuring candidate information and remote internship details.
   - Demonstration contact form with Name, Email, and Message fields, client-side validation, and instant feedback toast.
6. **Site Footer**:
   - Brand statement, direct quick navigation links, academic disclaimer, candidate reference (`SKS/A2/C168188`), and smooth back-to-top anchor.

---

## 6. Verification & Testing

### 1. Link & Unique ID Audit
- All section IDs (`home`, `about`, `services`, `portfolio`, `contact`) are verified unique in the document.
- Zero broken fragment links; all navigation links point to valid DOM anchors.

### 2. Viewport Responsiveness & Horizontal Overflow Audit
Tested using Chrome DevTools Protocol (CDP) live browser emulation:

| Viewport Width | Device Emulation | Document Scroll Width | Viewport Client Width | Horizontal Overflow | Result |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **375 CSS px** | iPhone SE / Compact Mobile | 375 px | 375 px | **0 px** | **PASSED** |
| **390 CSS px** | iPhone 12/13/14 Standard | 390 px | 390 px | **0 px** | **PASSED** |
| **430 CSS px** | iPhone Pro Max / Plus | 430 px | 430 px | **0 px** | **PASSED** |
| **1366 CSS px** | Standard Desktop Display | 1351 px | 1351 px | **0 px** | **PASSED** |

### 3. Screenshot Deliverables

| Deliverable File | Target Viewport | Verified Image Dimensions | File Size | Location |
| :--- | :---: | :---: | :---: | :--- |
| **`Task-3-Navigation-Desktop.png`** | 1366 CSS px | **`1366 × 4967 px`** | **675.1 KB** | [`Submission/Screenshots/Task-3-Navigation-Desktop.png`](file:///c:/Users/sansk/Desktop/Saiket-Systems-Internship/Submission/Screenshots/Task-3-Navigation-Desktop.png) |
| **`Task-3-Navigation-Mobile.png`** | 390 CSS px | **`390 × 8534 px`** | **597.2 KB** | [`Submission/Screenshots/Task-3-Navigation-Mobile.png`](file:///c:/Users/sansk/Desktop/Saiket-Systems-Internship/Submission/Screenshots/Task-3-Navigation-Mobile.png) |

Both screenshots capture the entire page continuously from the top announcement banner down to the footer.

---

## 7. How to Run

1. Open `Task-3-Navigation-Menu/index.html` directly in any modern browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).
2. Test clicking each navigation link in the top menu to verify smooth scrolling to `#home`, `#about`, `#services`, `#portfolio`, and `#contact`.
3. Resize the window to mobile width (`< 992px`) to test the responsive collapsible hamburger drawer and touch targets.

