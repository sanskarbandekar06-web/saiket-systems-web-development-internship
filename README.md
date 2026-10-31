# SaiKet Systems Web Development Internship

**Candidate**: Sanskar Ravindra Bandekar  
**Reference ID**: `SKS/A2/C168188`  
**Internship Role**: Web Development Intern  
**Internship Duration**: 1 October 2026 – 1 November 2026  
**Work Mode**: Remote  
**Domain**: Frontend Web Development (HTML5, CSS3, Modern JavaScript, DOM Manipulation)

---

## Overview

This repository contains the complete portfolio of six frontend web development projects developed during the **SaiKet Systems Web Development Internship** (Reference ID: `SKS/A2/C168188`).

All projects are built from scratch without external frontend frameworks or heavy runtime dependencies, ensuring high performance, zero build-step overhead, and cross-browser standard compliance. The projects share a cohesive design language utilizing warm-white surfaces, charcoal contrast, subtle borders, and vibrant safety-orange accents.

---

## Completed Tasks Summary

| # | Task Directory | Project Title | Description | Primary Technologies |
| :-: | :--- | :--- | :--- | :--- |
| **1** | `Task-1-Portfolio-Website` | **Developer Portfolio** | Personal portfolio website showcasing skills, projects, background, and contact forms with dark/light themes. | HTML5, CSS3, JavaScript |
| **2** | `Task-2-Ecommerce-Product-Page` | **EMBER / STREET** | Editorial luxury streetwear e-commerce product detail page with variant selectors, dynamic gallery, and cart drawer. *(Fictional demonstration store)* | HTML5, CSS3, JavaScript |
| **3** | `Task-3-Navigation-Menu` | **NAV/STUDIO** | Accessible navigation patterns demonstration featuring sticky navigation, mega-menu, mobile off-canvas drawer, and live scrollspy. | HTML5, CSS3, JavaScript |
| **4** | `Task-4-HTML-Forms` | **FORM/STUDIO** | Production-grade interactive inquiry form exercising all HTML5 input types with real-time regex validation and dynamic feedback. | HTML5, CSS3, JavaScript |
| **5** | `Task-5-Blogging-Platform` | **INKSPACE** | Full editorial blogging platform featuring live Markdown preview, article reader, category filters, and comments. *(Uses client-side `localStorage`)* | HTML5, CSS3, JavaScript, LocalStorage API |
| **6** | `Task-6-Interactive-Web-Application` | **PULSE** | Personal productivity dashboard integrating task management with multi-filtering, Pomodoro focus timer with Web Audio chimes, and analytics. *(Uses client-side `localStorage`)* | HTML5, CSS3, JavaScript, Web Audio API, LocalStorage |

---

## Project Directory Structure

```text
Saiket-Systems-Internship/
├── .gitignore
├── README.md                                  # Repository overview and documentation
├── Documentation/
│   ├── PROJECT-PLAN.md                        # Internship project plan and timeline
│   └── TASK-CHECKLIST.md                      # Verified task completion status
├── Submission/
│   ├── SUBMISSION-REPORT.md                   # Comprehensive internship submission report
│   └── Screenshots/                           # 12 high-resolution responsive verification captures
│       ├── Task-1-Portfolio-Desktop.png
│       ├── Task-1-Portfolio-Mobile.png
│       ├── Task-2-Ecommerce-Desktop.png
│       ├── Task-2-Ecommerce-Mobile.png
│       ├── Task-3-Navigation-Desktop.png
│       ├── Task-3-Navigation-Mobile.png
│       ├── Task-4-HTML-Forms-Desktop.png
│       ├── Task-4-HTML-Forms-Mobile.png
│       ├── Task-5-Blogging-Desktop.png
│       ├── Task-5-Blogging-Mobile.png
│       ├── Task-6-Interactive-App-Desktop.png
│       └── Task-6-Interactive-App-Mobile.png
├── Task-1-Portfolio-Website/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── README.md
│   └── images/
├── Task-2-Ecommerce-Product-Page/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── README.md
│   └── images/
├── Task-3-Navigation-Menu/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
├── Task-4-HTML-Forms/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
├── Task-5-Blogging-Platform/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── README.md
│   └── images/
└── Task-6-Interactive-Web-Application/
    ├── index.html
    ├── styles.css
    ├── script.js
    └── README.md
```

---

## Technologies & Methodologies

- **HTML5**: Semantic tags (`<header>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<dialog>`, `<form>`), accessible ARIA roles and labels, and structured data layouts.
- **CSS3**: Custom Properties (CSS variables), CSS Grid, Flexbox, fluid typography with `clamp()`, smooth CSS transitions, mobile-first responsive breakpoints, and custom form styling.
- **JavaScript (ES6+)**: Modular vanilla JavaScript, DOM manipulation, custom event delegation, Web Audio API synthesis, asynchronous workflows, and client-side form validation engines.
- **Persistence**: HTML5 Web Storage API (`localStorage`) used for state persistence in Task 1 (theme toggle), Task 5 (articles, comments, likes), and Task 6 (tasks, timer metrics).
- **Tooling & Quality**: Clean cross-browser code, Google Chrome DevTools Protocol responsive verification, zero third-party framework runtime bloat.

---

## Instructions for Opening and Running Locally

Because all six applications are built using pure standard web technologies, no Node.js compilation, bundling, or package installation is required.

### Method 1: Direct Browser Launch
Navigate to any task directory and double-click the `index.html` file to open it directly in any modern browser (Chrome, Edge, Firefox, Safari):

- Task 1: `Task-1-Portfolio-Website/index.html`
- Task 2: `Task-2-Ecommerce-Product-Page/index.html`
- Task 3: `Task-3-Navigation-Menu/index.html`
- Task 4: `Task-4-HTML-Forms/index.html`
- Task 5: `Task-5-Blogging-Platform/index.html`
- Task 6: `Task-6-Interactive-Web-Application/index.html`

### Method 2: Local HTTP Server (Recommended for SVG & asset resolution)
Using Python:
```bash
# From the repository root
python -m http.server 8000
```
Then visit `http://localhost:8000/` in your browser.

Or using Node.js:
```bash
npx serve .
```

---

## Technical Notes & Context

- **Task 2 (EMBER / STREET)**: Represents a fictional luxury outerwear concept store. Cart items, promotional discounts, and inventory counts are simulated in-memory for educational demonstration.
- **Task 5 (INKSPACE) & Task 6 (PULSE)**: Utilize browser `localStorage` for data persistence. Clearing browser cookies/cache or running in an incognito window resets the platform to its default seed dataset.
- **Task 1 (Portfolio) & Task 4 (FORM/STUDIO)**: Form submissions perform full client-side validation and present user confirmation modals without transmitting outbound network requests to a live mail server.
- **Submission Scope**: This repository represents the completed project deliverables submitted by candidate Sanskar Ravindra Bandekar (`SKS/A2/C168188`) for internship evaluation. It does not constitute an internship certificate or official endorsement.
