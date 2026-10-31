/**
 * INKSPACE — Modern Editorial Blogging Platform
 * Candidate: Sanskar Ravindra Bandekar (SKS/A2/C168188)
 * SaiKet Systems Web Development Internship — Task 5
 * Pure Vanilla JavaScript & Browser LocalStorage Architecture
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     Constants & Initial Demo Seed Data
     -------------------------------------------------------------------------- */
  const STORAGE_KEY = 'inkspace_blog_posts_v1';
  const AUTHOR_NAME = 'Sanskar Ravindra Bandekar';

  const SEED_ARTICLES = [
    {
      id: 'post_1730419200001',
      title: 'Modern CSS Architecture: From CSS Variables to Container Queries',
      slug: 'modern-css-architecture-from-css-variables-to-container-queries',
      category: 'Engineering',
      excerpt: 'A comprehensive investigation into how fluid typography, CSS custom properties, and container queries enable truly resilient, modern web interfaces.',
      content: `## The Evolution of Component Styling

For years, responsive web design relied almost entirely on viewport-based media queries. While viewport queries solved the initial challenge of multi-device browsing, they fundamentally broke component modularity. A button or card had no awareness of its own container—only the entire browser window.

With modern CSS container queries, we can finally style elements based on the exact dimensions of their direct parent container:

\`\`\`css
.card-container {
  container-type: inline-size;
  container-name: card;
}

@container card (min-width: 480px) {
  .article-card {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 20px;
  }
}
\`\`\`

### Fluid Typography Without Breakpoints

By pairing CSS custom properties with the native \`clamp()\` function, interfaces achieve fluid typographic rhythm without dozens of arbitrary breakpoints:

\`\`\`css
:root {
  --font-fluid-headline: clamp(1.75rem, 3.5vw + 0.5rem, 3rem);
}
\`\`\`

> "Good design is as little design as possible. In modern frontend development, this means letting the browser do the heavy lifting using native capabilities rather than third-party abstractions."

### Key Principles for Modern Web Architecture
- **Embrace native CSS capabilities**: Minimize reliance on large runtime CSS-in-JS libraries.
- **Enforce strict custom property tokens**: Surfaces, typography, and spacing must stem from predictable tokens.
- **Design for intrinsic fluidity**: Allow components to flex gracefully across infinite viewport widths.`,
      author: AUTHOR_NAME,
      createdAt: '2026-10-31T14:30:00.000Z',
      updatedAt: '2026-10-31T18:45:00.000Z',
      status: 'published',
      coverImage: 'images/cover-css-architecture.svg',
      readTime: 5
    },
    {
      id: 'post_1730419200002',
      title: 'Designing with Restraint: The Power of Intentional Whitespace',
      slug: 'designing-with-restraint-the-power-of-intentional-whitespace',
      category: 'Design',
      excerpt: 'Why the empty space between interface elements is just as important as the typography, palette, and imagery you place on the canvas.',
      content: `## The Editorial Canvas

In contemporary digital media, there is an incessant temptation to fill every available pixel with banners, floating widgets, and aggressive call-to-actions. Yet, the most revered editorial publications in print history understood a timeless truth: whitespace is not empty space; it is active breathing room.

Whitespace commands attention. It establishes hierarchy without raising its voice. When an oversized editorial title is surrounded by generous margins, the reader naturally slows down, focuses, and absorbs the narrative.

### The Anatomy of Visual Rhythm

1. **Macro Whitespace**: The generous spacing between major interface landmarks, such as hero headers, article bodies, and footer signoffs.
2. **Micro Whitespace**: The subtle kerning, line-height, and paragraph margins that make long-form technical prose effortlessly readable.

> "Whitespace is like music's silence: the notes have no meaning without the pause between them."

When building INKSPACE, every border, font size, and padding token was calibrated to foster a distraction-free writing and reading environment.`,
      author: AUTHOR_NAME,
      createdAt: '2026-10-30T10:15:00.000Z',
      updatedAt: '2026-10-30T10:15:00.000Z',
      status: 'published',
      coverImage: 'images/cover-design-restraint.svg',
      readTime: 4
    },
    {
      id: 'post_1730419200003',
      title: 'Building Resilient Client-Side Applications with Vanilla JavaScript',
      slug: 'building-resilient-client-side-applications-with-vanilla-javascript',
      category: 'Web Architecture',
      excerpt: 'Exploring how predictable state machines, sanitized DOM updates, and localStorage can deliver lightning-fast interactive experiences without framework overhead.',
      content: `## Revisiting the Fundamentals

Modern web development has become heavily reliant on monolithic frameworks and deep dependency trees. While frameworks provide structure for large distributed teams, single-page interactive applications can often be crafted with greater performance, lower latency, and zero build tool complexity using pure Vanilla JavaScript.

### Core Architecture Pillars

1. **Deterministic State Synchronization**: Keep a single source of truth in memory. When state updates, trigger focused UI re-renders.
2. **Safe DOM Manipulation**: Always sanitize user-provided markdown and text before converting to HTML elements to prevent Cross-Site Scripting (XSS).
3. **Resilient Local Persistence**: Wrap \`localStorage\` in structured serialization and schema verification to withstand missing or corrupted browser keys.

\`\`\`javascript
function loadSafeState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.warn('LocalStorage error:', err);
    return fallback;
  }
}
\`\`\`

### Zero Dependency Advantages
- **Instant load times**: Under 100 milliseconds across all mobile and desktop devices.
- **Infinite backward compatibility**: Standard ECMAScript 6+ runs reliably in every modern browser.
- **Transparent debugging**: Stack traces lead directly to your source code without navigating nested framework runtime abstractions.`,
      author: AUTHOR_NAME,
      createdAt: '2026-10-29T16:20:00.000Z',
      updatedAt: '2026-10-31T09:10:00.000Z',
      status: 'published',
      coverImage: 'images/cover-vanilla-js.svg',
      readTime: 5
    },
    {
      id: 'post_1730419200004',
      title: 'The Evolution of Digital Editorial Spaces (Draft Notes)',
      slug: 'the-evolution-of-digital-editorial-spaces-draft-notes',
      category: 'Culture',
      excerpt: 'An early working draft analyzing why modern creators are migrating toward clean, distraction-free publishing platforms.',
      content: `## Draft Thoughts & Research Notes

*Note: This is a work-in-progress draft. Not yet published to the public gazette.*

### Key Observations
- Over-monetization of online publications has degraded reading satisfaction.
- Popups, auto-playing video banners, and cookie consent barriers frustrate readers.
- Platforms like Substack, Ghost, and Medium proved that audiences crave clean typography, high readability, and editorial simplicity.

### Questions to Address in Final Essay
1. How does interface typography influence information retention?
2. What role does author ownership play when publishing on independent platforms?
3. Should modern digital publishing spaces introduce reader customizable typography?

> "The future of blogging belongs to platforms that honor both the writer's flow and the reader's peace."`,
      author: AUTHOR_NAME,
      createdAt: '2026-10-31T20:00:00.000Z',
      updatedAt: '2026-10-31T21:15:00.000Z',
      status: 'draft',
      coverImage: 'images/cover-editorial-spaces.svg',
      readTime: 3
    }
  ];

  /* --------------------------------------------------------------------------
     Application State
     -------------------------------------------------------------------------- */
  const state = {
    posts: [],
    currentView: 'dashboard',
    previousView: 'dashboard',
    statusFilter: 'all',          // 'all' | 'published' | 'draft'
    categoryFilter: 'all',
    searchQuery: '',
    sortOrder: 'newest',          // 'newest' | 'oldest' | 'title-asc' | 'title-desc'
    publicCategoryFilter: 'all',
    activePostId: null,
    pendingDeleteId: null
  };

  /* --------------------------------------------------------------------------
     DOM Element References
     -------------------------------------------------------------------------- */
  const elements = {
    // Nav & Shell
    brandLink: document.getElementById('brand-link'),
    navDashboard: document.getElementById('nav-dashboard'),
    navAllPosts: document.getElementById('nav-all-posts'),
    navPublished: document.getElementById('nav-published'),
    navDrafts: document.getElementById('nav-drafts'),
    navPublicFeed: document.getElementById('nav-public-feed'),
    btnResetDemoHeader: document.getElementById('btn-reset-demo'),
    btnNewPostHeader: document.getElementById('btn-new-post-header'),
    menuToggle: document.getElementById('menu-toggle'),
    mobileDrawer: document.getElementById('mobile-drawer'),

    // Mobile Drawer Links
    mobNavDashboard: document.getElementById('mob-nav-dashboard'),
    mobNavAllPosts: document.getElementById('mob-nav-all-posts'),
    mobNavPublished: document.getElementById('mob-nav-published'),
    mobNavDrafts: document.getElementById('mob-nav-drafts'),
    mobNavPublicFeed: document.getElementById('mob-nav-public-feed'),
    btnNewPostMobile: document.getElementById('btn-new-post-mobile'),
    btnResetDemoMobile: document.getElementById('btn-reset-demo-mobile'),

    // View Sections
    viewDashboard: document.getElementById('view-dashboard'),
    viewPosts: document.getElementById('view-posts'),
    viewEditor: document.getElementById('view-editor'),
    viewReader: document.getElementById('view-reader'),
    viewPublicFeed: document.getElementById('view-public-feed'),

    // Dashboard View Elements
    btnDashboardNewPost: document.getElementById('btn-dashboard-new-post'),
    btnDashboardViewPublic: document.getElementById('btn-dashboard-view-public'),
    btnViewAllFromDashboard: document.getElementById('btn-view-all-from-dashboard'),
    statTotalPosts: document.getElementById('stat-total-posts'),
    statPublishedPosts: document.getElementById('stat-published-posts'),
    statDraftPosts: document.getElementById('stat-draft-posts'),
    statCategoriesCount: document.getElementById('stat-categories-count'),
    dashboardRecentPosts: document.getElementById('dashboard-recent-posts'),

    // Post Management View Elements
    btnNewPostPostsView: document.getElementById('btn-new-post-posts-view'),
    inputSearch: document.getElementById('input-search'),
    btnSearchClear: document.getElementById('btn-search-clear'),
    tabStatusAll: document.getElementById('tab-status-all'),
    tabStatusPublished: document.getElementById('tab-status-published'),
    tabStatusDraft: document.getElementById('tab-status-draft'),
    countAll: document.getElementById('count-all'),
    countPublished: document.getElementById('count-published'),
    countDraft: document.getElementById('count-draft'),
    selectCategoryFilter: document.getElementById('select-category-filter'),
    selectSort: document.getElementById('select-sort'),
    activeFilterIndicator: document.getElementById('active-filter-indicator'),
    indicatorText: document.getElementById('indicator-text'),
    btnClearFilters: document.getElementById('btn-clear-filters'),
    postsGrid: document.getElementById('posts-grid'),
    postsEmptyState: document.getElementById('posts-empty-state'),
    btnEmptyClear: document.getElementById('btn-empty-clear'),
    btnEmptyNewPost: document.getElementById('btn-empty-new-post'),

    // Editor View Elements
    btnEditorBack: document.getElementById('btn-editor-back'),
    editorHeading: document.getElementById('editor-heading'),
    editorModeBadge: document.getElementById('editor-mode-badge'),
    btnEditorPreview: document.getElementById('btn-editor-preview'),
    btnSaveDraft: document.getElementById('btn-save-draft'),
    btnPublishPost: document.getElementById('btn-publish-post'),
    editorForm: document.getElementById('editor-form'),
    editorPostId: document.getElementById('editor-post-id'),
    editorOriginalCreated: document.getElementById('editor-original-created'),
    editorTitle: document.getElementById('editor-title'),
    editorSlugPreview: document.getElementById('editor-slug-preview'),
    titleError: document.getElementById('title-error'),
    editorCategory: document.getElementById('editor-category'),
    categoryError: document.getElementById('category-error'),
    editorCover: document.getElementById('editor-cover'),
    coverError: document.getElementById('cover-error'),
    editorExcerpt: document.getElementById('editor-excerpt'),
    excerptCounter: document.getElementById('excerpt-counter'),
    editorContent: document.getElementById('editor-content'),
    contentError: document.getElementById('content-error'),
    editorWordCount: document.getElementById('editor-word-count'),
    editorReadTime: document.getElementById('editor-read-time'),
    btnEditorCancel: document.getElementById('btn-editor-cancel'),
    btnSaveDraftBottom: document.getElementById('btn-save-draft-bottom'),
    btnPublishBottom: document.getElementById('btn-publish-bottom'),

    // Reader View Elements
    btnReaderBack: document.getElementById('btn-reader-back'),
    readerBackText: document.getElementById('reader-back-text'),
    btnReaderEdit: document.getElementById('btn-reader-edit'),
    readerStatusPill: document.getElementById('reader-status-pill'),
    readerCategory: document.getElementById('reader-category'),
    readerReadtime: document.getElementById('reader-readtime'),
    readerTitle: document.getElementById('reader-title'),
    readerExcerpt: document.getElementById('reader-excerpt'),
    readerAuthor: document.getElementById('reader-author'),
    readerDate: document.getElementById('reader-date'),
    readerSlugVal: document.getElementById('reader-slug-val'),
    readerCoverFrame: document.getElementById('reader-cover-frame'),
    readerCoverImg: document.getElementById('reader-cover-img'),
    readerContentBody: document.getElementById('reader-content-body'),
    btnReaderReturn: document.getElementById('btn-reader-return'),

    // Public Blog Feed Elements
    publicPostsGrid: document.getElementById('public-posts-grid'),
    publicCategoryBtns: document.querySelectorAll('.category-pill-btn'),

    // Modals
    modalDelete: document.getElementById('modal-delete'),
    modalDeletePostTitle: document.getElementById('modal-delete-post-title'),
    btnCancelDelete: document.getElementById('btn-cancel-delete'),
    btnConfirmDelete: document.getElementById('btn-confirm-delete'),

    modalReset: document.getElementById('modal-reset'),
    btnCancelReset: document.getElementById('btn-cancel-reset'),
    btnConfirmReset: document.getElementById('btn-confirm-reset'),

    // Toasts & Footer
    toastContainer: document.getElementById('toast-container'),
    footerLinkDashboard: document.getElementById('footer-link-dashboard'),
    footerLinkPosts: document.getElementById('footer-link-posts'),
    footerLinkFeed: document.getElementById('footer-link-feed'),
    footerLinkReset: document.getElementById('footer-link-reset')
  };

  /* --------------------------------------------------------------------------
     Security & Utility Helpers
     -------------------------------------------------------------------------- */

  /**
   * Safely escape HTML entities to prevent Cross-Site Scripting (XSS).
   */
  function escapeHTML(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * Generate a clean URL slug from article title.
   */
  function generateSlug(title) {
    if (!title || typeof title !== 'string') return 'untitled-article';
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/[\s-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'untitled-article';
  }

  /**
   * Calculate reading time in minutes (standard 200 words/min).
   */
  function calculateReadTime(text) {
    if (!text || typeof text !== 'string') return 1;
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }

  /**
   * Format ISO date into human-friendly editorial format.
   */
  function formatDate(isoString) {
    try {
      const d = new Date(isoString);
      if (isNaN(d.getTime())) return 'Recently';
      return d.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return 'Recently';
    }
  }

  /**
   * Safe Markdown Parser.
   * Converts escaped plain text with markdown conventions into sanitized semantic HTML.
   */
  function safeRenderMarkdown(markdownText) {
    if (!markdownText || typeof markdownText !== 'string') {
      return '<p>No content provided.</p>';
    }

    // Step 1: Escape all raw HTML entities first to prevent arbitrary HTML execution
    let text = escapeHTML(markdownText);

    // Step 2: Extract and replace code blocks
    const codeBlocks = [];
    text = text.replace(/```(?:[a-zA-Z0-9_-]+)?\n([\s\S]*?)```/g, function (_, code) {
      const idx = codeBlocks.length;
      codeBlocks.push(`<pre class="code-block"><code>${code.trim()}</code></pre>`);
      return `@@CODE_BLOCK_${idx}@@`;
    });

    // Step 3: Headings
    text = text.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    text = text.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    text = text.replace(/^# (.*$)/gim, '<h2>$1</h2>');

    // Step 4: Blockquotes
    text = text.replace(/^> (.*$)/gim, '<blockquote><p>$1</p></blockquote>');

    // Step 5: Inline formatting: bold, italic, code
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');
    text = text.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    text = text.replace(/^---$/gim, '<hr>');

    // Step 6: Lists
    // Unordered
    text = text.replace(/(?:^[*-] .*\n?)+/gm, function (match) {
      const items = match.trim().split('\n').map(line => `<li>${line.replace(/^[*-] /, '')}</li>`).join('');
      return `<ul>${items}</ul>`;
    });

    // Ordered
    text = text.replace(/(?:^\d+\. .*\n?)+/gm, function (match) {
      const items = match.trim().split('\n').map(line => `<li>${line.replace(/^\d+\. /, '')}</li>`).join('');
      return `<ol>${items}</ol>`;
    });

    // Step 7: Paragraphs for remaining text blocks
    const paragraphs = text.split(/\n{2,}/).map(block => {
      block = block.trim();
      if (!block) return '';
      // If block is already wrapped in a block-level tag, leave as is
      if (/^(<h[23]|<blockquote|<pre|<ul|<ol|<hr|@@CODE_BLOCK_)/.test(block)) {
        return block;
      }
      return `<p>${block.replace(/\n/g, '<br>')}</p>`;
    }).filter(Boolean);

    let output = paragraphs.join('\n');

    // Restore code blocks
    codeBlocks.forEach((block, i) => {
      output = output.replace(`@@CODE_BLOCK_${i}@@`, block);
    });

    return output;
  }

  /* --------------------------------------------------------------------------
     LocalStorage Persistence Layer
     -------------------------------------------------------------------------- */
  function loadStoredPosts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('LocalStorage read failed, initializing with seed data:', e);
    }

    // Default seed initialization
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_ARTICLES));
    return [...SEED_ARTICLES];
  }

  function persistPosts(posts) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
      return true;
    } catch (e) {
      console.error('Failed to write to localStorage:', e);
      showToast('Error saving data to local storage.', 'danger');
      return false;
    }
  }

  /* --------------------------------------------------------------------------
     Toast Notifications
     -------------------------------------------------------------------------- */
  function showToast(message, type = 'info') {
    if (!elements.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'status');

    let iconSvg = '';
    if (type === 'success') {
      iconSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';
    } else if (type === 'danger') {
      iconSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
    } else {
      iconSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
    }

    toast.innerHTML = `${iconSvg}<span>${escapeHTML(message)}</span>`;
    elements.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3500);
  }

  /* --------------------------------------------------------------------------
     Navigation & View Switching
     -------------------------------------------------------------------------- */
  function switchView(targetView, options = {}) {
    const views = {
      'dashboard': elements.viewDashboard,
      'posts': elements.viewPosts,
      'editor': elements.viewEditor,
      'reader': elements.viewReader,
      'public-feed': elements.viewPublicFeed
    };

    if (!views[targetView]) targetView = 'dashboard';

    // Store previous view for context
    state.previousView = state.currentView;
    state.currentView = targetView;

    // Toggle view section visibility
    Object.keys(views).forEach(key => {
      const section = views[key];
      if (key === targetView) {
        section.hidden = false;
        section.classList.add('active');
      } else {
        section.hidden = true;
        section.classList.remove('active');
      }
    });

    // Close mobile drawer if open
    closeMobileDrawer();

    // Update active state in desktop header navigation
    const navItems = [
      elements.navDashboard,
      elements.navAllPosts,
      elements.navPublished,
      elements.navDrafts,
      elements.navPublicFeed
    ];
    navItems.forEach(item => item && item.classList.remove('active'));

    const mobItems = [
      elements.mobNavDashboard,
      elements.mobNavAllPosts,
      elements.mobNavPublished,
      elements.mobNavDrafts,
      elements.mobNavPublicFeed
    ];
    mobItems.forEach(item => item && item.classList.remove('active'));

    if (targetView === 'dashboard') {
      elements.navDashboard && elements.navDashboard.classList.add('active');
      elements.mobNavDashboard && elements.mobNavDashboard.classList.add('active');
    } else if (targetView === 'posts') {
      if (state.statusFilter === 'published') {
        elements.navPublished && elements.navPublished.classList.add('active');
        elements.mobNavPublished && elements.mobNavPublished.classList.add('active');
      } else if (state.statusFilter === 'draft') {
        elements.navDrafts && elements.navDrafts.classList.add('active');
        elements.mobNavDrafts && elements.mobNavDrafts.classList.add('active');
      } else {
        elements.navAllPosts && elements.navAllPosts.classList.add('active');
        elements.mobNavAllPosts && elements.mobNavAllPosts.classList.add('active');
      }
    } else if (targetView === 'public-feed') {
      elements.navPublicFeed && elements.navPublicFeed.classList.add('active');
      elements.mobNavPublicFeed && elements.mobNavPublicFeed.classList.add('active');
    }

    // View specific rendering routines
    if (targetView === 'dashboard') {
      renderDashboard();
    } else if (targetView === 'posts') {
      renderPostsList();
    } else if (targetView === 'public-feed') {
      renderPublicFeed();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleMobileDrawer() {
    const isExpanded = elements.menuToggle.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMobileDrawer();
    } else {
      openMobileDrawer();
    }
  }

  function openMobileDrawer() {
    elements.menuToggle.setAttribute('aria-expanded', 'true');
    elements.mobileDrawer.hidden = false;
  }

  function closeMobileDrawer() {
    elements.menuToggle.setAttribute('aria-expanded', 'false');
    elements.mobileDrawer.hidden = true;
  }

  /* --------------------------------------------------------------------------
     Dashboard Rendering & Dynamic Stats Calculation
     -------------------------------------------------------------------------- */
  function renderDashboard() {
    const posts = state.posts;
    const total = posts.length;
    const published = posts.filter(p => p.status === 'published').length;
    const drafts = posts.filter(p => p.status === 'draft').length;
    const uniqueCategories = new Set(posts.map(p => p.category).filter(Boolean)).size;

    // Actual calculated stats from stored posts
    elements.statTotalPosts.textContent = total;
    elements.statPublishedPosts.textContent = published;
    elements.statDraftPosts.textContent = drafts;
    elements.statCategoriesCount.textContent = uniqueCategories;

    // Recently Updated list (up to 5 posts sorted by updatedAt desc)
    const sortedRecent = [...posts].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 5);

    if (sortedRecent.length === 0) {
      elements.dashboardRecentPosts.innerHTML = `
        <div class="empty-state-card" style="margin: 10px 0; padding: 24px;">
          <p class="empty-desc" style="margin-bottom: 0;">No articles in storage. Write your first article above!</p>
        </div>
      `;
      return;
    }

    elements.dashboardRecentPosts.innerHTML = sortedRecent.map(post => {
      const isPublished = post.status === 'published';
      const statusPill = isPublished
        ? '<span class="status-pill status-published">Published</span>'
        : '<span class="status-pill status-draft">Draft</span>';
      
      const coverThumb = post.coverImage
        ? `<img src="${escapeHTML(post.coverImage)}" alt="" class="recent-cover-thumb" onerror="this.src='images/cover-css-architecture.svg'">`
        : `<div class="recent-cover-thumb" style="display:flex;align-items:center;justify-content:center;color:var(--text-muted);font-size:10px;font-weight:700;">INK</div>`;

      return `
        <div class="recent-post-row" data-id="${escapeHTML(post.id)}">
          <div class="recent-post-main">
            ${coverThumb}
            <div class="recent-post-info">
              <div class="recent-post-title" data-action="preview" title="Read this article">${escapeHTML(post.title)}</div>
              <div class="recent-post-meta">
                <span class="category-badge" data-cat="${escapeHTML(post.category)}">${escapeHTML(post.category)}</span>
                <span class="meta-dot">&bull;</span>
                <span>Updated ${formatDate(post.updatedAt)}</span>
                <span class="meta-dot">&bull;</span>
                ${statusPill}
              </div>
            </div>
          </div>
          <div class="recent-actions">
            <button type="button" class="btn-icon" data-action="preview" title="Read / Preview Article" aria-label="Read ${escapeHTML(post.title)}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
            </button>
            <button type="button" class="btn-icon" data-action="edit" title="Edit Article" aria-label="Edit ${escapeHTML(post.title)}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button type="button" class="btn-icon btn-icon-danger" data-action="delete" title="Delete Article" aria-label="Delete ${escapeHTML(post.title)}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  /* --------------------------------------------------------------------------
     Post Management View: Filter, Search, Sort & List
     -------------------------------------------------------------------------- */
  function renderPostsList() {
    const posts = state.posts;

    // Update status tab counts
    const totalCount = posts.length;
    const pubCount = posts.filter(p => p.status === 'published').length;
    const draftCount = posts.filter(p => p.status === 'draft').length;

    elements.countAll.textContent = totalCount;
    elements.countPublished.textContent = pubCount;
    elements.countDraft.textContent = draftCount;

    // Update active tab visual
    const tabs = [elements.tabStatusAll, elements.tabStatusPublished, elements.tabStatusDraft];
    tabs.forEach(tab => {
      const isCurrent = tab.dataset.status === state.statusFilter;
      tab.classList.toggle('active', isCurrent);
      tab.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    // Synchronize search input and dropdown controls
    elements.inputSearch.value = state.searchQuery;
    elements.btnSearchClear.hidden = !state.searchQuery;
    elements.selectCategoryFilter.value = state.categoryFilter;
    elements.selectSort.value = state.sortOrder;

    // Filter pipeline
    let filtered = [...posts];

    // 1. Status Filter
    if (state.statusFilter === 'published') {
      filtered = filtered.filter(p => p.status === 'published');
    } else if (state.statusFilter === 'draft') {
      filtered = filtered.filter(p => p.status === 'draft');
    }

    // 2. Category Filter
    if (state.categoryFilter !== 'all') {
      filtered = filtered.filter(p => p.category === state.categoryFilter);
    }

    // 3. Search Filter (Title or Excerpt)
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.trim().toLowerCase();
      filtered = filtered.filter(p => {
        const titleMatch = (p.title || '').toLowerCase().includes(q);
        const excerptMatch = (p.excerpt || '').toLowerCase().includes(q);
        const contentMatch = (p.content || '').toLowerCase().includes(q);
        return titleMatch || excerptMatch || contentMatch;
      });
    }

    // 4. Sort Pipeline
    if (state.sortOrder === 'newest') {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (state.sortOrder === 'oldest') {
      filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (state.sortOrder === 'title-asc') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (state.sortOrder === 'title-desc') {
      filtered.sort((a, b) => b.title.localeCompare(a.title));
    }

    // Active filter banner notice
    const hasActiveFilters = state.statusFilter !== 'all' || state.categoryFilter !== 'all' || state.searchQuery.trim().length > 0;
    if (hasActiveFilters) {
      elements.activeFilterIndicator.hidden = false;
      const parts = [];
      if (state.statusFilter !== 'all') parts.push(`Status: <strong>${state.statusFilter}</strong>`);
      if (state.categoryFilter !== 'all') parts.push(`Category: <strong>${state.categoryFilter}</strong>`);
      if (state.searchQuery.trim()) parts.push(`Query: &ldquo;<strong>${escapeHTML(state.searchQuery.trim())}</strong>&rdquo;`);
      elements.indicatorText.innerHTML = `Showing ${filtered.length} of ${posts.length} articles (${parts.join(' &bull; ')})`;
    } else {
      elements.activeFilterIndicator.hidden = true;
    }

    // Render Cards or Empty State
    if (filtered.length === 0) {
      elements.postsGrid.innerHTML = '';
      elements.postsEmptyState.hidden = false;
    } else {
      elements.postsEmptyState.hidden = true;
      elements.postsGrid.innerHTML = filtered.map(post => {
        const isPublished = post.status === 'published';
        const statusBadge = isPublished
          ? '<span class="status-pill status-published card-status-badge">Published</span>'
          : '<span class="status-pill status-draft card-status-badge">Draft</span>';

        const coverSrc = post.coverImage || 'images/cover-css-architecture.svg';

        return `
          <article class="post-card" data-id="${escapeHTML(post.id)}">
            <div class="card-media">
              <img src="${escapeHTML(coverSrc)}" alt="Cover for ${escapeHTML(post.title)}" class="card-cover-img" onerror="this.src='images/cover-css-architecture.svg'">
              ${statusBadge}
            </div>
            <div class="card-body">
              <div class="card-meta-top">
                <span class="category-badge" data-cat="${escapeHTML(post.category)}">${escapeHTML(post.category)}</span>
                <span class="meta-dot">&bull;</span>
                <span class="read-time-pill">${post.readTime || 4} min read</span>
              </div>
              <h3 class="card-title" data-action="preview">${escapeHTML(post.title)}</h3>
              <p class="card-excerpt">${escapeHTML(post.excerpt || 'No excerpt provided.')}</p>
              <div class="card-footer">
                <span class="card-date">${formatDate(post.createdAt)}</span>
                <div class="card-actions">
                  <button type="button" class="btn-icon" data-action="preview" title="Read Article" aria-label="Read ${escapeHTML(post.title)}">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
                  </button>
                  <button type="button" class="btn-icon" data-action="edit" title="Edit Article" aria-label="Edit ${escapeHTML(post.title)}">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                  </button>
                  <button type="button" class="btn-icon btn-icon-danger" data-action="delete" title="Delete Article" aria-label="Delete ${escapeHTML(post.title)}">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }
  }

  /* --------------------------------------------------------------------------
     Public Blog Feed: Strictly Published Posts Only
     -------------------------------------------------------------------------- */
  function renderPublicFeed() {
    const posts = state.posts;

    // Filter strictly to published posts only — drafts must never appear here
    let publishedPosts = posts.filter(p => p.status === 'published');

    // Category filter in public feed
    if (state.publicCategoryFilter !== 'all') {
      publishedPosts = publishedPosts.filter(p => p.category === state.publicCategoryFilter);
    }

    // Sort newest first
    publishedPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Update public category pills
    elements.publicCategoryBtns.forEach(btn => {
      const match = btn.dataset.pubcategory === state.publicCategoryFilter;
      btn.classList.toggle('active', match);
    });

    if (publishedPosts.length === 0) {
      elements.publicPostsGrid.innerHTML = `
        <div class="empty-state-card" style="grid-column: 1 / -1; margin: 20px auto;">
          <h3 class="empty-title">No published articles</h3>
          <p class="empty-desc">There are no published articles currently matching this category.</p>
        </div>
      `;
      return;
    }

    elements.publicPostsGrid.innerHTML = publishedPosts.map(post => {
      const coverSrc = post.coverImage || 'images/cover-css-architecture.svg';
      return `
        <article class="post-card" data-id="${escapeHTML(post.id)}">
          <div class="card-media">
            <img src="${escapeHTML(coverSrc)}" alt="Cover for ${escapeHTML(post.title)}" class="card-cover-img" onerror="this.src='images/cover-css-architecture.svg'">
            <span class="status-pill status-published card-status-badge">Published</span>
          </div>
          <div class="card-body">
            <div class="card-meta-top">
              <span class="category-badge" data-cat="${escapeHTML(post.category)}">${escapeHTML(post.category)}</span>
              <span class="meta-dot">&bull;</span>
              <span class="read-time-pill">${post.readTime || 4} min read</span>
            </div>
            <h3 class="card-title" data-action="preview">${escapeHTML(post.title)}</h3>
            <p class="card-excerpt">${escapeHTML(post.excerpt || 'Read the full essay...')}</p>
            <div class="card-footer">
              <span class="card-date">${formatDate(post.createdAt)}</span>
              <button type="button" class="btn btn-outline btn-sm" data-action="preview">
                <span>Read Article &rarr;</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* --------------------------------------------------------------------------
     Dedicated Post Editor (Create & Edit)
     -------------------------------------------------------------------------- */
  function openEditor(postId = null) {
    clearEditorErrors();

    if (postId) {
      // Edit mode: locate existing post
      const post = state.posts.find(p => p.id === postId);
      if (!post) {
        showToast('Article not found.', 'danger');
        return;
      }
      state.activePostId = post.id;
      elements.editorHeading.textContent = 'Edit Article';
      elements.editorModeBadge.textContent = 'Editing Mode';
      elements.editorPostId.value = post.id;
      elements.editorOriginalCreated.value = post.createdAt;
      elements.editorTitle.value = post.title;
      elements.editorSlugPreview.textContent = post.slug || generateSlug(post.title);
      elements.editorCategory.value = post.category;
      elements.editorCover.value = post.coverImage || '';
      elements.editorExcerpt.value = post.excerpt || '';
      elements.editorContent.value = post.content || '';
    } else {
      // Create mode: blank slate
      state.activePostId = null;
      elements.editorHeading.textContent = 'Create New Article';
      elements.editorModeBadge.textContent = 'New Document';
      elements.editorPostId.value = '';
      elements.editorOriginalCreated.value = '';
      elements.editorTitle.value = '';
      elements.editorSlugPreview.textContent = 'new-article';
      elements.editorCategory.value = '';
      elements.editorCover.value = '';
      elements.editorExcerpt.value = '';
      elements.editorContent.value = '';
    }

    updateEditorStats();
    switchView('editor');
  }

  function clearEditorErrors() {
    elements.titleError.textContent = '';
    elements.categoryError.textContent = '';
    elements.coverError.textContent = '';
    elements.contentError.textContent = '';
  }

  function updateEditorStats() {
    const title = elements.editorTitle.value;
    elements.editorSlugPreview.textContent = generateSlug(title);

    const excerpt = elements.editorExcerpt.value;
    elements.excerptCounter.textContent = `${excerpt.length} / 220 chars`;

    const content = elements.editorContent.value;
    const words = content.trim() ? content.trim().split(/\s+/).filter(Boolean).length : 0;
    const readMin = calculateReadTime(content);

    elements.editorWordCount.textContent = `${words} words`;
    elements.editorReadTime.textContent = `${readMin} min read`;
  }

  function validateEditor() {
    clearEditorErrors();
    let isValid = true;

    const title = elements.editorTitle.value.trim();
    if (!title) {
      elements.titleError.textContent = 'Article title is required.';
      isValid = false;
    } else if (title.length < 3) {
      elements.titleError.textContent = 'Title must be at least 3 characters long.';
      isValid = false;
    }

    const category = elements.editorCategory.value;
    if (!category) {
      elements.categoryError.textContent = 'Please choose a category.';
      isValid = false;
    }

    const content = elements.editorContent.value.trim();
    if (!content) {
      elements.contentError.textContent = 'Article content is required.';
      isValid = false;
    } else if (content.length < 10) {
      elements.contentError.textContent = 'Content must be at least 10 characters long.';
      isValid = false;
    }

    // Optional cover URL validation
    const coverUrl = elements.editorCover.value.trim();
    if (coverUrl && !coverUrl.startsWith('images/') && !coverUrl.startsWith('http://') && !coverUrl.startsWith('https://')) {
      elements.coverError.textContent = 'Please provide a valid image URL (http/https) or local images/ path.';
      isValid = false;
    }

    return isValid;
  }

  function savePost(newStatus) {
    if (!validateEditor()) {
      showToast('Please correct the highlighted errors before saving.', 'danger');
      return false;
    }

    const existingId = elements.editorPostId.value;
    const nowIso = new Date().toISOString();
    const title = elements.editorTitle.value.trim();
    const slug = generateSlug(title);
    const category = elements.editorCategory.value;
    const excerpt = elements.editorExcerpt.value.trim() || title;
    const content = elements.editorContent.value.trim();
    const coverImage = elements.editorCover.value.trim() || 'images/cover-css-architecture.svg';
    const readTime = calculateReadTime(content);

    if (existingId) {
      // Update existing post (ensures no duplicate is created)
      const index = state.posts.findIndex(p => p.id === existingId);
      if (index === -1) {
        showToast('Error locating article to update.', 'danger');
        return false;
      }

      state.posts[index] = {
        ...state.posts[index],
        title,
        slug,
        category,
        excerpt,
        content,
        coverImage,
        readTime,
        status: newStatus,
        updatedAt: nowIso
      };

      persistPosts(state.posts);
      showToast(newStatus === 'published' ? 'Article updated and published!' : 'Draft changes saved.', 'success');
      state.activePostId = existingId;
    } else {
      // Create brand new post
      const newPost = {
        id: `post_${Date.now()}`,
        title,
        slug,
        category,
        excerpt,
        content,
        author: AUTHOR_NAME,
        createdAt: nowIso,
        updatedAt: nowIso,
        status: newStatus,
        coverImage,
        readTime
      };

      state.posts.unshift(newPost);
      persistPosts(state.posts);
      showToast(newStatus === 'published' ? 'New article successfully published!' : 'New draft saved successfully.', 'success');
      state.activePostId = newPost.id;
    }

    // Transition to appropriate view
    if (newStatus === 'published') {
      openReader(state.activePostId, 'posts');
    } else {
      state.statusFilter = 'draft';
      switchView('posts');
    }

    return true;
  }

  /* --------------------------------------------------------------------------
     Formatting Toolbar Controls (Insert Markdown at Cursor)
     -------------------------------------------------------------------------- */
  function handleToolbarAction(tool) {
    const textarea = elements.editorContent;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);

    let replacement = '';
    let cursorOffset = 0;

    switch (tool) {
      case 'bold':
        replacement = `**${selectedText || 'bold text'}**`;
        cursorOffset = selectedText ? replacement.length : 2;
        break;
      case 'italic':
        replacement = `*${selectedText || 'italic text'}*`;
        cursorOffset = selectedText ? replacement.length : 1;
        break;
      case 'h2':
        replacement = `\n## ${selectedText || 'Section Heading'}\n`;
        cursorOffset = replacement.length;
        break;
      case 'h3':
        replacement = `\n### ${selectedText || 'Subheading'}\n`;
        cursorOffset = replacement.length;
        break;
      case 'ul':
        replacement = selectedText
          ? selectedText.split('\n').map(l => `- ${l}`).join('\n')
          : '\n- List item 1\n- List item 2\n';
        cursorOffset = replacement.length;
        break;
      case 'ol':
        replacement = selectedText
          ? selectedText.split('\n').map((l, i) => `${i + 1}. ${l}`).join('\n')
          : '\n1. First item\n2. Second item\n';
        cursorOffset = replacement.length;
        break;
      case 'quote':
        replacement = `\n> ${selectedText || 'An editorial quote highlighting key insights.'}\n`;
        cursorOffset = replacement.length;
        break;
      case 'code':
        replacement = `\n\`\`\`javascript\n${selectedText || '// Code snippet here'}\n\`\`\`\n`;
        cursorOffset = replacement.length;
        break;
      case 'hr':
        replacement = `\n---\n`;
        cursorOffset = replacement.length;
        break;
      default:
        return;
    }

    textarea.setRangeText(replacement, start, end, 'end');
    textarea.focus();
    updateEditorStats();
  }

  /* --------------------------------------------------------------------------
     Editorial Reader View (Full Article Preview & Reading View)
     -------------------------------------------------------------------------- */
  function openReader(postId, originView = 'posts') {
    const post = state.posts.find(p => p.id === postId);
    if (!post) {
      showToast('Article not found.', 'danger');
      return;
    }

    state.activePostId = post.id;
    state.previousView = originView;

    // Header & Meta
    elements.readerCategory.textContent = post.category;
    elements.readerCategory.setAttribute('data-cat', post.category);
    elements.readerReadtime.textContent = `${post.readTime || calculateReadTime(post.content)} min read`;
    elements.readerTitle.textContent = post.title;
    elements.readerExcerpt.textContent = post.excerpt || '';
    elements.readerAuthor.textContent = post.author || AUTHOR_NAME;
    elements.readerDate.textContent = `Published on ${formatDate(post.createdAt)}`;
    elements.readerSlugVal.textContent = post.slug || generateSlug(post.title);

    // Status Pill
    if (post.status === 'published') {
      elements.readerStatusPill.className = 'status-pill status-published';
      elements.readerStatusPill.textContent = 'Published';
    } else {
      elements.readerStatusPill.className = 'status-pill status-draft';
      elements.readerStatusPill.textContent = 'Draft';
    }

    // Cover Image
    if (post.coverImage) {
      elements.readerCoverFrame.hidden = false;
      elements.readerCoverImg.src = post.coverImage;
      elements.readerCoverImg.onerror = function () {
        this.src = 'images/cover-css-architecture.svg';
      };
    } else {
      elements.readerCoverFrame.hidden = true;
    }

    // Securely Rendered Article Body
    elements.readerContentBody.innerHTML = safeRenderMarkdown(post.content);

    // Back button text
    if (originView === 'public-feed') {
      elements.readerBackText.textContent = 'Back to Public Blog';
    } else if (originView === 'dashboard') {
      elements.readerBackText.textContent = 'Back to Dashboard';
    } else {
      elements.readerBackText.textContent = 'Back to Articles';
    }

    switchView('reader');
  }

  /* --------------------------------------------------------------------------
     Delete Modal & Deletion Operations
     -------------------------------------------------------------------------- */
  function promptDeletePost(postId) {
    const post = state.posts.find(p => p.id === postId);
    if (!post) return;

    state.pendingDeleteId = post.id;
    elements.modalDeletePostTitle.textContent = `“${post.title}”`;
    elements.modalDelete.hidden = false;
    elements.btnCancelDelete.focus();
  }

  function confirmDeletePost() {
    if (!state.pendingDeleteId) return;

    const idToDelete = state.pendingDeleteId;
    state.posts = state.posts.filter(p => p.id !== idToDelete);
    persistPosts(state.posts);

    elements.modalDelete.hidden = true;
    state.pendingDeleteId = null;

    showToast('Article permanently deleted from workspace.', 'danger');

    // Refresh whichever view was active
    if (state.currentView === 'reader') {
      switchView('posts');
    } else if (state.currentView === 'dashboard') {
      renderDashboard();
    } else {
      renderPostsList();
    }
  }

  function cancelDeletePost() {
    elements.modalDelete.hidden = true;
    state.pendingDeleteId = null;
  }

  /* --------------------------------------------------------------------------
     Reset Demo Data Operations
     -------------------------------------------------------------------------- */
  function promptResetDemo() {
    elements.modalReset.hidden = false;
    elements.btnCancelReset.focus();
  }

  function confirmResetDemo() {
    localStorage.removeItem(STORAGE_KEY);
    state.posts = [...SEED_ARTICLES];
    persistPosts(state.posts);

    elements.modalReset.hidden = true;
    showToast('Original demo articles restored successfully!', 'success');

    // Reset filters
    state.statusFilter = 'all';
    state.categoryFilter = 'all';
    state.searchQuery = '';
    state.sortOrder = 'newest';

    switchView('dashboard');
  }

  function cancelResetDemo() {
    elements.modalReset.hidden = true;
  }

  /* --------------------------------------------------------------------------
     Event Listeners & Dispatcher
     -------------------------------------------------------------------------- */
  function initEventListeners() {

    // Logo click -> Dashboard
    elements.brandLink.addEventListener('click', e => {
      e.preventDefault();
      switchView('dashboard');
    });

    // Mobile Hamburger Toggle
    elements.menuToggle.addEventListener('click', toggleMobileDrawer);

    // Desktop Nav Items
    elements.navDashboard.addEventListener('click', () => switchView('dashboard'));
    elements.navAllPosts.addEventListener('click', () => {
      state.statusFilter = 'all';
      switchView('posts');
    });
    elements.navPublished.addEventListener('click', () => {
      state.statusFilter = 'published';
      switchView('posts');
    });
    elements.navDrafts.addEventListener('click', () => {
      state.statusFilter = 'draft';
      switchView('posts');
    });
    elements.navPublicFeed.addEventListener('click', () => {
      state.publicCategoryFilter = 'all';
      switchView('public-feed');
    });

    // Mobile Drawer Links
    elements.mobNavDashboard.addEventListener('click', () => switchView('dashboard'));
    elements.mobNavAllPosts.addEventListener('click', () => {
      state.statusFilter = 'all';
      switchView('posts');
    });
    elements.mobNavPublished.addEventListener('click', () => {
      state.statusFilter = 'published';
      switchView('posts');
    });
    elements.mobNavDrafts.addEventListener('click', () => {
      state.statusFilter = 'draft';
      switchView('posts');
    });
    elements.mobNavPublicFeed.addEventListener('click', () => {
      state.publicCategoryFilter = 'all';
      switchView('public-feed');
    });

    // New Post CTAs
    elements.btnNewPostHeader.addEventListener('click', () => openEditor());
    elements.btnNewPostMobile.addEventListener('click', () => openEditor());
    elements.btnDashboardNewPost.addEventListener('click', () => openEditor());
    elements.btnNewPostPostsView.addEventListener('click', () => openEditor());
    elements.btnEmptyNewPost.addEventListener('click', () => openEditor());

    // Reset Demo Buttons
    elements.btnResetDemoHeader.addEventListener('click', promptResetDemo);
    elements.btnResetDemoMobile.addEventListener('click', promptResetDemo);
    elements.footerLinkReset.addEventListener('click', promptResetDemo);

    // Dashboard Quick Actions
    elements.btnDashboardViewPublic.addEventListener('click', () => {
      state.publicCategoryFilter = 'all';
      switchView('public-feed');
    });
    elements.btnViewAllFromDashboard.addEventListener('click', () => {
      state.statusFilter = 'all';
      switchView('posts');
    });

    // Post Management Toolbar: Search
    elements.inputSearch.addEventListener('input', e => {
      state.searchQuery = e.target.value;
      elements.btnSearchClear.hidden = !state.searchQuery;
      renderPostsList();
    });

    elements.btnSearchClear.addEventListener('click', () => {
      state.searchQuery = '';
      elements.inputSearch.value = '';
      elements.btnSearchClear.hidden = true;
      renderPostsList();
    });

    // Status Filter Tabs
    elements.tabStatusAll.addEventListener('click', () => {
      state.statusFilter = 'all';
      renderPostsList();
    });
    elements.tabStatusPublished.addEventListener('click', () => {
      state.statusFilter = 'published';
      renderPostsList();
    });
    elements.tabStatusDraft.addEventListener('click', () => {
      state.statusFilter = 'draft';
      renderPostsList();
    });

    // Category and Sort Dropdowns
    elements.selectCategoryFilter.addEventListener('change', e => {
      state.categoryFilter = e.target.value;
      renderPostsList();
    });

    elements.selectSort.addEventListener('change', e => {
      state.sortOrder = e.target.value;
      renderPostsList();
    });

    // Reset Filters Button
    elements.btnClearFilters.addEventListener('click', () => {
      state.statusFilter = 'all';
      state.categoryFilter = 'all';
      state.searchQuery = '';
      state.sortOrder = 'newest';
      renderPostsList();
    });

    elements.btnEmptyClear.addEventListener('click', () => {
      state.statusFilter = 'all';
      state.categoryFilter = 'all';
      state.searchQuery = '';
      state.sortOrder = 'newest';
      renderPostsList();
    });

    // Delegated Actions in Dashboard Recent List & Posts Grid
    function handleCardDelegation(e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const card = btn.closest('[data-id]');
      if (!card) return;
      const postId = card.dataset.id;
      const action = btn.dataset.action;

      if (action === 'preview') {
        openReader(postId, state.currentView);
      } else if (action === 'edit') {
        openEditor(postId);
      } else if (action === 'delete') {
        promptDeletePost(postId);
      }
    }

    elements.dashboardRecentPosts.addEventListener('click', handleCardDelegation);
    elements.postsGrid.addEventListener('click', handleCardDelegation);
    elements.publicPostsGrid.addEventListener('click', handleCardDelegation);

    // Editor Form Interactions
    elements.editorTitle.addEventListener('input', () => {
      elements.titleError.textContent = '';
      updateEditorStats();
    });

    elements.editorExcerpt.addEventListener('input', updateEditorStats);

    elements.editorContent.addEventListener('input', () => {
      elements.contentError.textContent = '';
      updateEditorStats();
    });

    elements.editorCategory.addEventListener('change', () => {
      elements.categoryError.textContent = '';
    });

    // Preset Cover Pills
    document.querySelectorAll('.preset-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        elements.editorCover.value = pill.dataset.preset;
        elements.coverError.textContent = '';
      });
    });

    // Formatting Toolbar
    document.querySelectorAll('.tool-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        handleToolbarAction(btn.dataset.tool);
      });
    });

    // Editor Action Buttons
    elements.btnSaveDraft.addEventListener('click', () => savePost('draft'));
    elements.btnSaveDraftBottom.addEventListener('click', () => savePost('draft'));
    elements.btnPublishPost.addEventListener('click', () => savePost('published'));
    elements.btnPublishBottom.addEventListener('click', () => savePost('published'));

    elements.btnEditorBack.addEventListener('click', () => {
      switchView(state.previousView || 'dashboard');
    });

    elements.btnEditorCancel.addEventListener('click', () => {
      switchView(state.previousView || 'dashboard');
    });

    // Editor Preview without permanent publish
    elements.btnEditorPreview.addEventListener('click', () => {
      if (!validateEditor()) {
        showToast('Please fix required fields to preview article.', 'danger');
        return;
      }
      // Populate reader with current form values
      const draftPost = {
        id: elements.editorPostId.value || 'preview_temp',
        title: elements.editorTitle.value.trim(),
        slug: generateSlug(elements.editorTitle.value.trim()),
        category: elements.editorCategory.value,
        excerpt: elements.editorExcerpt.value.trim(),
        content: elements.editorContent.value.trim(),
        author: AUTHOR_NAME,
        createdAt: elements.editorOriginalCreated.value || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'draft',
        coverImage: elements.editorCover.value.trim() || 'images/cover-css-architecture.svg',
        readTime: calculateReadTime(elements.editorContent.value)
      };

      // Temporary injection for preview
      const existingIdx = state.posts.findIndex(p => p.id === draftPost.id);
      if (existingIdx !== -1) {
        state.posts[existingIdx] = draftPost;
      } else {
        state.posts.push(draftPost);
      }

      openReader(draftPost.id, 'editor');
    });

    // Reader View Buttons
    elements.btnReaderBack.addEventListener('click', () => {
      switchView(state.previousView || 'posts');
    });

    elements.btnReaderReturn.addEventListener('click', () => {
      switchView('posts');
    });

    elements.btnReaderEdit.addEventListener('click', () => {
      if (state.activePostId) {
        openEditor(state.activePostId);
      }
    });

    // Public Feed Category Pills
    elements.publicCategoryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        state.publicCategoryFilter = btn.dataset.pubcategory;
        renderPublicFeed();
      });
    });

    // Modal Actions
    elements.btnCancelDelete.addEventListener('click', cancelDeletePost);
    elements.btnConfirmDelete.addEventListener('click', confirmDeletePost);

    elements.btnCancelReset.addEventListener('click', cancelResetDemo);
    elements.btnConfirmReset.addEventListener('click', confirmResetDemo);

    // Close modals on backdrop click or ESC key
    [elements.modalDelete, elements.modalReset].forEach(modal => {
      modal.addEventListener('click', e => {
        if (e.target === modal) modal.hidden = true;
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        elements.modalDelete.hidden = true;
        elements.modalReset.hidden = true;
        closeMobileDrawer();
      }
    });

    // Footer Links
    elements.footerLinkDashboard.addEventListener('click', () => switchView('dashboard'));
    elements.footerLinkPosts.addEventListener('click', () => {
      state.statusFilter = 'all';
      switchView('posts');
    });
    elements.footerLinkFeed.addEventListener('click', () => {
      state.publicCategoryFilter = 'all';
      switchView('public-feed');
    });
  }

  /* --------------------------------------------------------------------------
     Initialization Routine
     -------------------------------------------------------------------------- */
  function init() {
    state.posts = loadStoredPosts();
    initEventListeners();
    switchView('dashboard');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

