# Task 6 — PULSE: Interactive Web Application

**SaiKet Systems Web Development Internship**  
- **Candidate Name**: Sanskar Ravindra Bandekar  
- **Candidate Reference ID**: `SKS/A2/C168188`  
- **Internship Duration**: 1 October 2026 – 1 November 2026  
- **Work Mode**: Remote  
- **Task**: Task 6 (Final Task) — Interactive Web Application  
- **Project Folder**: `Task-6-Interactive-Web-Application/`

---

## 1. Official Task Objective

Develop a fully interactive, responsive single-page web application that:
- Responds fluidly to user input and events.
- Implements real-time dynamic content updates and DOM manipulation.
- Includes interactive forms with strict client-side validation.
- Displays live, real-time data calculations without hardcoded mock values.
- Enhances user engagement through accessible controls, modal dialogues, animations, and responsive layouts across all device breakpoints.
- Persists all user data, preferences, notes, and session statistics in client-side storage (`localStorage`).

---

## 2. Project Concept: PULSE

> *"Make every day count."*

**PULSE** is a personal productivity workspace and task dashboard designed to streamline daily execution. It unites five productivity workflows into a cohesive, high-performance web application:

1. **Dashboard Welcome & Live Clock**: Dynamic, time-based greetings ("Good Morning", "Good Afternoon", "Good Evening"), live digital clock updating with second-level precision, dynamic date formatting, and motivational productivity messages.
2. **Productivity Overview Metrics**: Real-time computed stat cards (Total Tasks, Completed Tasks, Pending Tasks, Completion Rate) featuring dual visual feedback: a linear animated progress bar and an SVG circular progress ring calculated using trigonometric circumference formulae.
3. **Task Management Engine**: Comprehensive task operations (Create, Read, Update, Delete with confirmation modal, and Completion toggle). Each task supports Title, Description, Category (Personal, Study, Development, Work, Other), Priority (Low, Medium, High), and Due Date (with automatic overdue detection).
4. **Search, Filter & Sorting System**: Instant multi-condition query filtering combining real-time keyword search, status tabs (All, Pending, Completed, High Priority, Overdue), category dropdowns, and flexible sorting (Due Date Ascending/Descending, Priority High-to-Low, Newest Added, Alphabetical).
5. **Focus Timer (Pomodoro Technique)**: Drift-free session timer supporting 25-minute Focus, 5-minute Short Break, and 15-minute Long Break modes. Employs wall-clock target timestamps to eliminate JavaScript `setInterval` drift, complete with start, pause, resume, reset, and session completion tracking.
6. **Quick Notes Scratchpad**: Inline markdown-friendly notepad allowing users to jot down ideas, edit thoughts, delete completed items, and persist notes.
7. **Activity Summary & Event Log**: Live activity metrics displaying total tasks created, completion rate, focus sessions finished, and a chronological stream of user actions.
8. **Workspace Settings**: Instant light/dark theme toggling, quick-action batch cleanup of completed tasks, and safe demonstration data reset with confirmation safeguards.

---

## 3. Visual Identity & Design System

The visual design is aligned with the warm editorial aesthetics of the SaiKet Systems project family:
- **Warm Ivory Background**: `#FAF8F5` (primary interface surface foundation)
- **Pure White Surfaces & Strips**: `#FFFFFF` (editorial statistics and task content)
- **Charcoal Foundations**: `#1C1917` (editorial typography, headings, and signature Focus Timer panel)
- **Deep Black Elements**: `#111111` (dark theme foundation & high-contrast accents)
- **Vibrant SaiKet Orange**: `#FF6500` (primary CTA, active navigation indicators, and signature circular timer ring)
- **Soft Orange Light Tint**: `#FFF0E6` (subtle badges, active tabs, and category highlights)
- **Warm Grey Hairline Dividers**: `#EAE5DE` (minimal hairline separators replacing bulky card borders)
- **Muted Text**: `#77716B` (readable metadata, descriptions, and timestamps)
- **Success Green**: `#159B70` (completed tasks indicator and done pills)
- **Warning Amber**: `#D98218` (pending tasks indicator and in-progress pills)
- **High-End Architectural Dark Theme**: Deep black (`#111111`), charcoal (`#1C1917`), warm ivory text (`#FAF8F5`), and vibrant orange accents.

---

## 4. Project File Organization

```
Task-6-Interactive-Web-Application/
├── index.html                                 # Semantic HTML5 single-page application structure
├── styles.css                                 # Modern CSS tokens, dark/light theme, SVG gauges, responsive breakpoints
├── script.js                                  # Application state engine, DOM renderer, timer logic, localStorage layer
├── README.md                                  # Complete architecture, data schema & verification report
└── images/
    └── pulse-logo.svg                         # Custom SVG brand logo with gradient pulse waveform
```

---

## 5. Client Data Schema (`localStorage`)

All persistent state is serialized under the key `'pulse_app_state_v1'` using structured JSON:

```json
{
  "tasks": [
    {
      "id": "task_1730419200001",
      "title": "Review SaiKet Systems Internship Guidelines",
      "description": "Double check all technical specifications and screenshot deliverables.",
      "category": "Development",
      "priority": "High",
      "dueDate": "2026-10-31",
      "completed": true,
      "createdAt": "2026-10-31T09:00:00.000Z",
      "completedAt": "2026-10-31T17:30:00.000Z"
    }
  ],
  "notes": [
    {
      "id": "note_1730419200001",
      "title": "Internship Reflection",
      "content": "Completed all 6 web development tasks using modern HTML5, CSS3, and Vanilla JavaScript.",
      "createdAt": "2026-10-31T10:00:00.000Z",
      "updatedAt": "2026-10-31T10:00:00.000Z"
    }
  ],
  "activity": {
    "totalCreated": 5,
    "completedSessions": 2,
    "events": [
      {
        "id": "evt_1730419200001",
        "action": "Completed Task",
        "detail": "Review SaiKet Systems Internship Guidelines",
        "timestamp": "2026-10-31T17:30:00.000Z"
      }
    ]
  },
  "settings": {
    "theme": "dark"
  }
}
```

---

## 6. Technical Implementation Highlights

### A. Mathematical Dynamic Progress Gauges
Neither metric cards nor circular progress indicators use mock static values. Metrics are dynamically recomputed upon every task mutation:
- **Completion Rate**: `Math.round((completed / total) * 100)` (defaults to `0%` when tasks list is empty).
- **Linear Progress Bar**: Updates inline `style.width = percentage + '%'`.
- **Circular SVG Progress Ring**: Calculated via SVG `stroke-dasharray` and `stroke-dashoffset`:
  $$\text{Circumference} = 2 \times \pi \times r = 2 \times 3.14159 \times 28 \approx 175.929\,\text{px}$$
  $$\text{Offset} = \text{Circumference} \times \left(1 - \frac{\text{Rate}}{100}\right)$$

### B. Drift-Free Precision Focus Timer
Standard JavaScript intervals suffer from cumulative drift caused by browser event loop delays and background tab throttling. PULSE prevents drift by anchoring timing to wall-clock target timestamps:
```javascript
const targetEndTime = Date.now() + remainingSeconds * 1000;
intervalId = setInterval(() => {
  const secondsLeft = Math.max(0, Math.round((targetEndTime - Date.now()) / 1000));
  updateDisplay(secondsLeft);
  if (secondsLeft === 0) onTimerComplete();
}, 250);
```

### C. Unified Query Filter & Search Architecture
Filtering operates in a single, predictable pipeline:
1. Filter by Search Query (case-insensitive substring match against task title and description).
2. Filter by Status Tab (`all`, `pending`, `completed`, `priority-high`, `overdue`).
3. Filter by Category Dropdown (`all`, `Personal`, `Study`, `Development`, `Work`, `Other`).
4. Sort by Selected Order (`due-asc`, `due-desc`, `priority-desc`, `newest`, `title-asc`).
5. Update active filter banner summary and render filtered list or empty state.

---

## 7. Interactive Functional Verification Matrix

All 22 functional requirements specified in the project guidelines were verified using headless Chrome DevTools Protocol (CDP) execution:

| # | Feature / Test Scenario | Description | Automated CDP Status |
|---|-------------------------|-------------|----------------------|
| 1 | **Add Task** | Adds new task via modal dialog, updates metrics and task list | **PASSED** |
| 2 | **Edit Task** | Modifies existing task title/metadata, preserves task ID | **PASSED** |
| 3 | **Delete Task** | Opens delete confirmation modal; removes card upon confirmation | **PASSED** |
| 4 | **Mark Task Complete** | Toggles checkbox, sets task completion, recalculates rate | **PASSED** |
| 5 | **Reopen Completed Task** | Reverts completed task to pending, decrements completed count | **PASSED** |
| 6 | **Search Tasks** | Real-time title/description keyword filtering | **PASSED** |
| 7 | **Filter Tasks (Status)** | Filters list by tab (All, Pending, Completed, High Priority, Overdue) | **PASSED** |
| 8 | **Filter Tasks (Category)**| Filters list by category dropdown selector | **PASSED** |
| 9 | **Sort Tasks** | Reorders tasks by due date, priority, creation date, and title | **PASSED** |
| 10| **Dual Progress Indicators**| Linear bar and circular SVG ring sync with computed completion rate | **PASSED** |
| 11| **Start Focus Timer** | Starts countdown, transitions button state to "Pause" | **PASSED** |
| 12| **Pause Focus Timer** | Freezes countdown timestamp, transitions button state to "Resume" | **PASSED** |
| 13| **Resume Focus Timer** | Recalculates new target timestamp, continues countdown | **PASSED** |
| 14| **Reset Focus Timer** | Restores default duration and stops active interval | **PASSED** |
| 15| **Complete Focus Session** | Increments completed sessions counter and records activity log | **PASSED** |
| 16| **Switch Session Mode** | Switches between 25m Focus, 5m Short Break, and 15m Long Break | **PASSED** |
| 17| **Create Note** | Submits quick note from scratchpad form and appends card | **PASSED** |
| 18| **Edit Note** | Populates scratchpad form for revision and updates note card | **PASSED** |
| 19| **Delete Note** | Removes note card immediately from scratchpad | **PASSED** |
| 20| **LocalStorage Persistence**| Reloads page via CDP; verifies tasks, notes & stats persist | **PASSED** |
| 21| **Theme Switcher** | Toggles dark/light appearance tokens and stores preference | **PASSED** |
| 22| **Reset Demo Data** | Clears user state and restores pristine demo dataset with confirmation | **PASSED** |

---

## 8. Responsive Design & Layout Verification

Full viewport layout audits were executed with zero horizontal overflow across all required screen widths:

| Viewport Width | Device Emulation Class | Client Width | Scroll Width | Horizontal Overflow | Audit Status |
|----------------|------------------------|--------------|--------------|---------------------|--------------|
| **375 px** | Small Mobile (iPhone SE) | 375 px | 375 px | **0 px** | **PASSED** |
| **390 px** | Standard Mobile (iPhone 12/13/14) | 390 px | 390 px | **0 px** | **PASSED** |
| **430 px** | Large Mobile (iPhone Pro Max) | 430 px | 430 px | **0 px** | **PASSED** |
| **1366 px** | Standard Desktop Laptop | 1351 px | 1351 px | **0 px** | **PASSED** |

---

## 9. Screenshot Deliverables

High-resolution, full-page screenshots were captured using Chrome DevTools Protocol (`captureBeyondViewport: true`, `deviceScaleFactor: 1.0`):

| Screenshot File | Target Viewport | Actual PNG Image Dimensions | File Size | Verification Status |
|-----------------|-----------------|-----------------------------|-----------|---------------------|
| `Submission/Screenshots/Task-6-Interactive-App-Desktop.png` | Desktop (1366 CSS px) | **1366 × 2643 px** | 274.0 KB | **Verified & Approved** |
| `Submission/Screenshots/Task-6-Interactive-App-Mobile.png` | Mobile (390 CSS px) | **390 × 5196 px** | 246.2 KB | **Verified & Approved** |

---

## 10. LocalStorage Architecture & Scalability Notes

- **Client Boundary**: Browser `localStorage` is origin-scoped and isolated to the local browser domain.
- **Storage Limit**: Standard browsers allocate approximately 5 MB of synchronous string storage per origin, sufficient for tens of thousands of lightweight task and note records.
- **Production Roadmap**: In an enterprise release, the Vanilla JS data layer can be connected to a REST or GraphQL backend (Node.js/Express, PostgreSQL) with JWT session authentication without modifying UI rendering logic.

