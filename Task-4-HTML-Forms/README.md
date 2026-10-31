# Task 4 — FORM/STUDIO: Interactive Form Experience

**SaiKet Systems Web Development Internship**  
- **Candidate Name**: Sanskar Ravindra Bandekar  
- **Candidate Reference ID**: `SKS/A2/C168188`  
- **Internship Duration**: 1 October 2026 – 1 November 2026  
- **Work Mode**: Remote  
- **Task**: Task 4 — HTML Forms  
- **Project Folder**: `Task-4-HTML-Forms/`

---

## 1. Official Task Requirements

Create a basic HTML form, such as a contact form, demonstrating proficiency in:
- Text fields (`<input type="text">`, `<input type="email">`, `<input type="tel">`)
- Radio buttons (`<input type="radio">`)
- Checkboxes (`<input type="checkbox">`)
- Dropdown menus (`<select>` & `<option>`)
- Form validation (HTML5 constraints and JavaScript validation)
- User input handling and structured response presentation
- Technologies: **HTML**, **CSS**, **Vanilla JavaScript**

---

## 2. Project Concept & Design Direction

The project implements **FORM/STUDIO** — *"Thoughtful forms. Better conversations."*

An interactive demonstration of modern HTML form architecture, accessible controls, live validation, and structured submission summaries:

- **Visual Direction**:
  - Warm-white background (`#FAF8F5`, `#FFFFFF`)
  - Deep charcoal typography (`#1C1917`, `#282320`)
  - Vibrant orange accents (`#FF6500`, `#FF7E26`)
  - Subtle borders and elevation shadows
  - Accessible focus outlines (`:focus-visible`)
  - High-contrast field labels and inline validation hints

---

## 3. Project File Organization

```
Task-4-HTML-Forms/
├── index.html                                 # Semantic HTML5 form with accessible fieldsets
├── styles.css                                 # Modern form styling, custom radio/checkbox cards & responsive grid
├── script.js                                  # Real-time validation engine, character counter & summary renderer
└── README.md                                  # Complete task documentation
```

---

## 4. Form Structure & Input Controls

The project enquiry form is divided into two logical sections using semantic `<fieldset>` and `<legend>` elements:

### Section A — Personal Information
1. **Full Name**: `<input type="text">` (`required`, min length 2, alphabetical format).
2. **Email Address**: `<input type="email">` (`required`, standard RFC 5322 email regex).
3. **Phone Number**: `<input type="tel">` (*Optional*; validates 10 to 15 digits when provided).

### Section B — Project Details
4. **Project Type**: `<select required>` dropdown with custom styled arrow:
   - Website Design
   - Frontend Development
   - E-commerce Website
   - Web Application
   - Other
5. **Preferred Contact Method**: Radio card group sharing `name="contactMethod"`:
   - Email
   - Phone
   - WhatsApp
6. **Services Required**: Custom checkbox card grid (`name="services"`):
   - UI/UX Design
   - Responsive Web Design
   - Frontend Development
   - Website Maintenance
   *(Validated to require at least one service selection).*
7. **Budget Range**: `<select required>` dropdown:
   - Below ₹5,000
   - ₹5,000–₹15,000
   - ₹15,000–₹30,000
   - Above ₹30,000
8. **Project Description**: `<textarea>` (`required`, min length 15 characters) with a live interactive character counter (`X / 15 min chars`).
9. **Terms and Conditions**: Required agreement checkbox with academic demonstration notice.

### Form Actions
- **Submit Enquiry**: Runs client-side validation; displays inline error cues or swaps view with the formatted confirmation panel.
- **Reset Form**: Clears all inputs, removes error/success classes, resets character counter, and restores fresh form state.

---

## 5. Validation Architecture & Logic

| # | Validation Rule | Implementation Mechanism | Error Cue Triggered |
| :---: | :--- | :--- | :--- |
| **1** | **Required Name** | Trimmed length &ge; 2 & alphabetical regex | *"Please enter your full name."* |
| **2** | **Email Format** | RFC 5322 regex: `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | *"Please enter a valid email address."* |
| **3** | **Optional Phone** | Optional; if provided, checks 10-15 digits | *"Phone number must contain between 10 and 15 digits."* |
| **4** | **Project Type** | Dropdown value !== `""` | *"Please select a project type."* |
| **5** | **Budget Range** | Dropdown value !== `""` | *"Please select an estimated budget range."* |
| **6** | **Radio Choice** | Verifies one radio checked in `contactMethod` | *"Please choose your preferred contact method."* |
| **7** | **Service Checkbox** | Checks `services` array length &ge; 1 | *"Please select at least one required service."* |
| **8** | **Message Length** | Checks trimmed description length &ge; 15 | *"Description must be at least 15 characters."* |
| **9** | **Terms Checkbox** | Verifies `termsAgreement.checked === true` | *"You must accept the terms to continue."* |

---

## 6. Formatted Summary & Academic Disclosure

When the form is validly submitted:
1. The form panel transitions to the `#confirmation-panel`.
2. A structured definition list (`<dl class="summary-list">`) displays all captured parameters: Full Name, Email, Phone, Project Category, Preferred Contact, Services, Budget, Description, and Submission Timestamp.
3. Explicit academic disclosure: *"Academic Demonstration Notice: This demonstration simulates client-side data handling for the SaiKet Systems Web Development Internship. No external transmission or backend email dispatch has occurred."*
4. A *"Submit Another Enquiry"* button allows users to reset the form and enter another scenario.

---

## 7. Educational Guide (HTML Elements Explained)

A dedicated curriculum section directly under the form provides code snippets and functional breakdowns for:
- `<input>`: Single-line input controls across various types.
- `<label>`: Accessible association via `for` and tap-target expansion.
- `<select>` & `<option>`: Dropdown selection lists for predefined categories.
- `<textarea>`: Freeform multiline text input with `rows` and resizing controls.
- `radio`: Mutually exclusive option groups sharing a common `name`.
- `checkbox`: Independent boolean state toggles allowing multi-selection.
- `required`: Native HTML5 boolean constraint halting invalid submission.
- `pattern`: Regular expression validation attribute enforcing specific formatting.

---

## 8. Verification & Testing

### 1. Automated Test Suite Results
All 11 form interaction tests passed in headless Chrome DevTools Protocol sessions:
- Empty form submission: **PASSED** (All 8 error hints triggered).
- Invalid email format: **PASSED** (Error message displayed).
- Invalid phone number: **PASSED** (Digit count check enforced).
- Missing dropdown selection: **PASSED** (Category check enforced).
- Radio selection & clearing: **PASSED** (Error cleared on selection).
- Checkbox services selection & clearing: **PASSED** (Error cleared on check).
- Short description & live counter: **PASSED** (Character count and minimum 15 limit enforced).
- Terms checkbox unchecked: **PASSED** (Mandatory consent enforced).
- Valid submission & summary card generation: **PASSED** (Summary card populated).
- Reset form functionality: **PASSED** (Inputs and validation states cleared).
- Keyboard accessibility: **PASSED** (Tab navigation and Escape key drawer dismiss).

### 2. Viewport Responsiveness & Horizontal Overflow Audit

| Viewport Width | Device Emulation | Document Scroll Width | Viewport Client Width | Horizontal Overflow | Result |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **375 CSS px** | iPhone SE / Compact Mobile | 375 px | 375 px | **0 px** | **PASSED** |
| **390 CSS px** | iPhone 12/13/14 Standard | 390 px | 390 px | **0 px** | **PASSED** |
| **430 CSS px** | iPhone Pro Max / Plus | 430 px | 430 px | **0 px** | **PASSED** |
| **1366 CSS px** | Standard Desktop Display | 1351 px | 1351 px | **0 px** | **PASSED** |

### 3. Screenshot Deliverables

| Deliverable File | Target Viewport | Verified Image Dimensions | File Size | Location |
| :--- | :---: | :---: | :---: | :--- |
| **`Task-4-HTML-Forms-Desktop.png`** | 1366 CSS px | **`1366 × 5925 px`** | **813.8 KB** | [`Submission/Screenshots/Task-4-HTML-Forms-Desktop.png`](file:///c:/Users/sansk/Desktop/Saiket-Systems-Internship/Submission/Screenshots/Task-4-HTML-Forms-Desktop.png) |
| **`Task-4-HTML-Forms-Mobile.png`** | 390 CSS px | **`390 × 10093 px`** | **676.3 KB** | [`Submission/Screenshots/Task-4-HTML-Forms-Mobile.png`](file:///c:/Users/sansk/Desktop/Saiket-Systems-Internship/Submission/Screenshots/Task-4-HTML-Forms-Mobile.png) |

---

## 9. How to Run

1. Open `Task-4-HTML-Forms/index.html` in any web browser.
2. Click *"SUBMIT ENQUIRY"* without filling any fields to inspect the inline error cues.
3. Fill valid information into the form and submit to inspect the generated summary card.
4. Click *"RESET FORM"* to verify that all inputs, errors, and counters reset cleanly.

