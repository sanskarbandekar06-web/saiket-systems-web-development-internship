# Task 5 — INKSPACE: Modern Editorial Blogging Platform

**SaiKet Systems Web Development Internship**  
- **Candidate Name**: Sanskar Ravindra Bandekar  
- **Candidate Reference ID**: `SKS/A2/C168188`  
- **Internship Duration**: 1 October 2026 – 1 November 2026  
- **Work Mode**: Remote  
- **Task**: Task 5 — Blogging Platform  
- **Project Folder**: `Task-5-Blogging-Platform/`

---

## 1. Official Task Objective

Build a modern blogging platform enabling users to:
- **Create** new blog posts.
- **Edit** existing blog posts.
- **Publish** blog posts to public readers.
- **Manage drafts** confidentially within the writing workspace.
- Implement interactions using **HTML5**, **CSS3**, and **Vanilla JavaScript**.
- Implement client-side data persistence with browser `localStorage` (JSON structure).
- Remote database management is optional per the internship guidelines.

---

## 2. Project Concept: INKSPACE

> *"Your ideas deserve a space."*

**INKSPACE** is a refined editorial publishing environment designed to provide writers with a clean, distraction-free drafting and publishing workflow. It combines an intuitive publishing dashboard, interactive article manager, rich Markdown formatting toolbar, and a distraction-free reader experience.

### Visual Identity & Design System
- **Warm Editorial Surfaces**: `#FAF8F5` (warm background), `#FFFFFF` (card surfaces), `#F4EFEA` (subtle secondary).
- **Deep Charcoal Typography**: `#1C1917` (editorial titles), `#44403C` (body reading text), `#78716C` (metadata).
- **Vibrant Accent Branding**: SaiKet vibrant orange (`#FF6500`, `#E65A00`) for primary CTAs and active indicators.
- **Status Badges**:
  - **Published**: Emerald subtle tint (`#ECFDF5`, `#065F46`, `#A7F3D0`).
  - **Draft**: Amber warm tint (`#FFFBEB`, `#92400E`, `#FDE68A`).
- **Typography Scale**: Serif editorial headlines (`'Georgia', serif`) paired with clean modern interface sans-serif (`system-ui, sans-serif`) and monospace code blocks.

---

## 3. Project File Organization

```
Task-5-Blogging-Platform/
├── index.html                                 # Semantic HTML5 single-page application structure
├── styles.css                                 # Modern editorial styles, card grids, modals & responsive rules
├── script.js                                  # State machine, CRUD engine, Markdown parser & localStorage layer
├── README.md                                  # Complete architecture & verification documentation
└── images/                                    # Local SVG vector cover assets
    ├── cover-css-architecture.svg             # Engineering cover artwork
    ├── cover-design-restraint.svg             # Design cover artwork
    ├── cover-vanilla-js.svg                   # Web Architecture cover artwork
    └── cover-editorial-spaces.svg             # Cultural essay cover artwork
```

---

## 4. Blog Post Data Structure

Articles are represented as structured, validated JSON objects conforming to the following model:

```json
{
  "id": "post_1730419200001",
  "title": "Modern CSS Architecture: From CSS Variables to Container Queries",
  "slug": "modern-css-architecture-from-css-variables-to-container-queries",
  "category": "Engineering",
  "excerpt": "A comprehensive investigation into how fluid typography, CSS custom properties, and container queries enable truly resilient, modern web interfaces.",
  "content": "## The Evolution of Component Styling\n\nWith modern CSS container queries...",
  "author": "Sanskar Ravindra Bandekar",
  "createdAt": "2026-10-31T14:30:00.000Z",
  "updatedAt": "2026-10-31T18:45:00.000Z",
  "status": "published",
  "coverImage": "images/cover-css-architecture.svg",
  "readTime": 5
}
```

### Schema Attributes
- `id` (`string`): Unique timestamp-based identifier (e.g. `post_1730419200001`).
- `title` (`string`): Mandatory article headline.
- `slug` (`string`): Auto-generated URL-safe identifier derived from the title (e.g. `modern-css-architecture`).
- `category` (`string`): One of `Engineering`, `Design`, `Web Architecture`, `Culture`, or `Career`.
- `excerpt` (`string`): 1–2 sentence summary used in card grids and RSS-style meta headers.
- `content` (`string`): Full article body written in Markdown or plain text.
- `author` (`string`): `Sanskar Ravindra Bandekar`.
- `createdAt` (`string`): ISO 8601 timestamp generated at post inception.
- `updatedAt` (`string`): ISO 8601 timestamp refreshed on every edit or status toggle.
- `status` (`'published' | 'draft'`): Publication state governing visibility in public listings.
- `coverImage` (`string`): Path to local SVG asset or validated remote image URL.
- `readTime` (`number`): Dynamically computed reading duration based on 200 words per minute.

---

## 5. Storage Engine & Client-Side Architecture

### `localStorage` Implementation
- **Key**: `inkspace_blog_posts_v1`
- **Initial Hydration**: When the platform opens, it inspects browser storage. If empty or missing, it automatically seeds the database with 4 editorial articles written by Sanskar Ravindra Bandekar (3 Published, 1 Draft).
- **Persistence**: All user operations (Create, Edit, Publish, Draft, Delete) immediately write back to `localStorage` via JSON serialization (`JSON.stringify(state.posts)`).
- **Graceful Error Handling**: Corrupted or inaccessible storage triggers defensive fallback to memory with user toast feedback.
- **Reset Demo Data**: An explicit modal allows resetting the platform back to the initial 4 demonstration articles at any time.

### Security & XSS Prevention
User-written markdown text is never injected via untrusted `innerHTML`. The custom lightweight parsing engine enforces a strict two-stage transformation:
1. **Entity Escaping**: All raw input undergoes complete HTML entity escaping (`&`, `<`, `>`, `"`, `'`).
2. **Deterministic Syntax Replacement**: Only validated regex transforms convert escaped markdown tokens into semantic tags (`<h2>`, `<h3>`, `<blockquote>`, `<strong>`, `<em>`, `<code>`, `<pre>`, `<ul>`, `<ol>`).
3. **Cover URL Protocol Whitelist**: Image inputs must begin with `images/`, `https://`, or `http://`.

---

## 6. Application Views & User Capabilities

### 1. Dashboard Overview (`#view-dashboard`)
- **Dynamic Metric Cards**:
  - **Total Articles**: Computed from `posts.length`.
  - **Published Posts**: Computed from `posts.filter(p => p.status === 'published').length`.
  - **Draft Posts**: Computed from `posts.filter(p => p.status === 'draft').length`.
  - **Active Topics**: Number of unique categories populated.
  *(All statistics are calculated from actual stored posts; zero hardcoded mock values).*
- **Recently Updated Feed**: Displays the 5 most recently modified articles with thumbnails, category badges, status pills, and direct `Read`, `Edit`, and `Delete` action triggers.
- **Client-Side Data Architecture Notice**: Academic disclosure card outlining local storage parameters.

### 2. Article Management & Filtering (`#view-posts`)
- **Live Search**: Debounced search matching post title, excerpt, and full body content.
- **Status Filter Tabs**: Seamless segmented controls switching between `All`, `Published`, and `Drafts` with dynamic counter pills.
- **Category Filter**: Dropdown filtering by `Engineering`, `Design`, `Web Architecture`, `Culture`, or `Career`.
- **Sort Pipeline**: Instant sorting by `Newest First`, `Oldest First`, `Title A–Z`, and `Title Z–A`.
- **Combined Filtering**: Search query, status tabs, and category filters operate concurrently.
- **Empty State**: Contextual card with quick reset triggers when no articles match active filters.

### 3. Dedicated Post Editor (`#view-editor`)
- **Real-Time Slug Preview**: Instant conversion of article title into slug.
- **Live Counter & Reading Duration**: Dynamic word count, estimated read time, and character limits.
- **Preset Cover Selector**: Quick-select buttons for high-resolution local vector cover art.
- **Formatting Toolbar**:
  - Bold (`**text**`), Italic (`*text*`), Heading 2 (`## H2`), Heading 3 (`### H3`)
  - Bullet Lists (`- item`), Numbered Lists (`1. item`), Blockquotes (`> quote`)
  - Code Blocks (` ```lang ... ``` `), Horizontal Dividers (`---`)
- **Validation Engine**: Real-time inline field alerts verifying minimum title length (3 chars), category selection, and minimum content body (10 chars).
- **Dual Publication Pathways**: Direct buttons for `Save as Draft` and `Publish Post`.

### 4. Post Preview & Editorial Reader View (`#view-reader`)
- Resembles high-end publishing publications (Medium, Substack, The Verge).
- Displays category tag, estimated read time, oversized headline, subtitle dek, author avatar, date, cover artwork, and formatted markdown typography.
- Reader toolbar allows returning to the previous view or opening the article directly in the editor.

### 5. Public Blog Feed (`#view-public-feed`)
- Reader-facing publication feed displaying **only published articles**.
- **Draft Exclusion**: Articles with `status: 'draft'` are strictly excluded from this view.
- Category filter buttons allow public visitors to browse by topic.

### 6. Modal Dialogs & Notifications
- **Delete Confirmation Modal**: Accessible dialog requiring explicit confirmation before record deletion, with Cancel preserving the post.
- **Reset Demo Data Modal**: Safeguards against accidental restoration of default seed articles.
- **Toast Notifications**: Non-intrusive floating toasts confirming create, update, delete, and draft saves.

---

## 7. Verification & Testing

### 1. Test Suite Results (All 18 Requirements Verified)

| # | Requirement | Interaction Executed | Result |
| :---: | :--- | :--- | :---: |
| **1** | **Create New Post** | Opened editor, populated title, category, excerpt, and content body | **PASSED** |
| **2** | **Save Post as Draft** | Saved new article with status `draft`; verified appearance in Drafts tab | **PASSED** |
| **3** | **Publish a Post** | Clicked `Publish Post`; verified status updated to `published` and transitioned to reader view | **PASSED** |
| **4** | **Published in Public Feed** | Checked `#view-public-feed`; verified new published post appears in public grid | **PASSED** |
| **5** | **Drafts Excluded from Public Feed** | Verified that draft posts are strictly excluded from `#view-public-feed` | **PASSED** |
| **6** | **Edit Existing Post** | Clicked edit on article card; preloaded existing values into editor | **PASSED** |
| **7** | **Verify Update Integrity** | Modified title and content; verified record updated in place without duplicate ID | **PASSED** |
| **8** | **Delete Post with Confirmation** | Clicked delete, verified modal appeared, confirmed deletion; post removed from storage | **PASSED** |
| **9** | **Cancel a Deletion** | Clicked delete, cancelled in modal; verified original post preserved intact | **PASSED** |
| **10** | **Search by Title** | Filtered by title keywords; matched relevant articles dynamically | **PASSED** |
| **11** | **Search by Excerpt** | Filtered by excerpt phrases; matched target articles accurately | **PASSED** |
| **12** | **Filter by Category** | Selected `"Design"`; verified only Design articles displayed | **PASSED** |
| **13** | **Filter by Publishing Status** | Selected `"Drafts"`; verified only draft articles displayed | **PASSED** |
| **14** | **Sort by Date** | Toggled between Newest and Oldest; verified chronological ordering | **PASSED** |
| **15** | **Preview an Article** | Opened reader view; verified headline, author byline, cover art, and body content | **PASSED** |
| **16** | **Browser Refresh Persistence** | Reloaded browser tab via CDP; verified all posts and statistics persisted from `localStorage` | **PASSED** |
| **17** | **Reset Demo Data** | Opened reset modal and confirmed; restored exact 4 seed articles (3 published, 1 draft) | **PASSED** |
| **18** | **Validate Empty Fields** | Attempted saving blank form; verified inline validation cues on Title, Category, and Content | **PASSED** |

### 2. Viewport Responsiveness & Horizontal Overflow Audit

Audited via Chrome DevTools Protocol across standard desktop and mobile viewports:

| Viewport Width | Device Emulation | `scrollWidth` | `clientWidth` | Horizontal Overflow | Result |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **375 CSS px** | iPhone SE / Compact Mobile | 375 px | 375 px | **0 px** | **PASSED** |
| **390 CSS px** | iPhone 12/13/14 Standard | 390 px | 390 px | **0 px** | **PASSED** |
| **430 CSS px** | iPhone Pro Max / Plus | 430 px | 430 px | **0 px** | **PASSED** |
| **1366 CSS px** | Standard Desktop Display | 1351 px | 1351 px | **0 px** | **PASSED** |

### 3. Screenshot Deliverables

| Deliverable File | Target Viewport | Verified Image Dimensions | File Size | Location |
| :--- | :---: | :---: | :---: | :--- |
| **`Task-5-Blogging-Desktop.png`** | 1366 CSS px | **`1366 × 1641 px`** | **251.4 KB** | [`Submission/Screenshots/Task-5-Blogging-Desktop.png`](file:///c:/Users/sansk/Desktop/Saiket-Systems-Internship/Submission/Screenshots/Task-5-Blogging-Desktop.png) |
| **`Task-5-Blogging-Mobile.png`** | 390 CSS px | **`390 × 3489 px`** | **200.6 KB** | [`Submission/Screenshots/Task-5-Blogging-Mobile.png`](file:///c:/Users/sansk/Desktop/Saiket-Systems-Internship/Submission/Screenshots/Task-5-Blogging-Mobile.png) |

---

## 8. Limitations of Client-Side Storage

While `localStorage` provides instantaneous zero-latency persistence for academic and single-user demonstrations, production multi-author publishing platforms require a backend database architecture:

1. **Origin Isolation**: `localStorage` data is isolated strictly to the user's local browser and device. Articles created on one machine cannot be read by visitors on another device without a centralized API database.
2. **Storage Capacity Limits**: Most browsers cap `localStorage` at approximately 5MB per origin. Large image uploads or hundreds of lengthy articles would exhaust this quota unless stored in remote blob storage (e.g. AWS S3, Cloudinary).
3. **No Multi-User Concurrency**: Client-side storage lacks record-level locking, conflict resolution, or synchronized collaborative editing between multiple writers.
4. **Data Volatility**: If a user clears their browser cache or uses incognito mode, custom articles are purged upon session termination unless exported or backed up.

---

## 9. How to Run the Application

1. Open `Task-5-Blogging-Platform/index.html` in any modern web browser.
2. The platform will automatically initialize with the 4 demonstration articles written by Sanskar Ravindra Bandekar.
3. Click **"+ New Post"** to author a new essay, using the formatting toolbar to style sections.
4. Save as **Draft** to inspect confidential workspace management, or **Publish** to release the article to the **Public Blog**.
5. Use the search bar, category dropdown, and status tabs to test dynamic multi-parameter filtering.
6. Click **"Reset Demo Data"** to restore original demonstration articles at any time.

