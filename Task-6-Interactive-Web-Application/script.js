/**
 * PULSE — Personal Productivity Workspace & Focus Dashboard
 * Candidate: Sanskar Ravindra Bandekar (SKS/A2/C168188)
 * SaiKet Systems Web Development Internship — Task 6 (Final Task)
 * Pure Vanilla JavaScript & Browser LocalStorage Architecture
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     Constants & Initial Demo Seed Data
     -------------------------------------------------------------------------- */
  const STORAGE_KEY = 'pulse_app_state_v1';
  const RING_CIRCUMFERENCE = 578.05; // 2 * Math.PI * 92
  const GAUGE_CIRCUMFERENCE = 175.92; // 2 * Math.PI * 28

  const SEED_TASKS = [
    {
      id: 'task_1730419200001',
      title: 'Implement responsive focus timer in PULSE',
      description: 'Build timestamp-based countdown with drift prevention and animated SVG progress ring.',
      category: 'Development',
      priority: 'High',
      dueDate: getRelativeDate(0), // Today
      completed: false,
      createdAt: '2026-10-31T09:00:00.000Z',
      updatedAt: '2026-10-31T09:00:00.000Z'
    },
    {
      id: 'task_1730419200002',
      title: 'Audit 0px horizontal overflow across viewports',
      description: 'Verify 375px, 390px, 430px, and 1366px layout widths via Chrome DevTools Protocol.',
      category: 'Development',
      priority: 'High',
      dueDate: getRelativeDate(0), // Today
      completed: true,
      createdAt: '2026-10-30T14:30:00.000Z',
      updatedAt: '2026-10-31T11:20:00.000Z'
    },
    {
      id: 'task_1730419200003',
      title: 'Review SaiKet internship task deliverables',
      description: 'Cross-reference Tasks 1 through 5 specifications against official task rubric.',
      category: 'Study',
      priority: 'Medium',
      dueDate: getRelativeDate(1), // Tomorrow
      completed: true,
      createdAt: '2026-10-29T10:15:00.000Z',
      updatedAt: '2026-10-30T16:45:00.000Z'
    },
    {
      id: 'task_1730419200004',
      title: 'Refactor localStorage data serialization',
      description: 'Ensure defensive JSON parsing and schema fallback for persistent browser storage.',
      category: 'Work',
      priority: 'Medium',
      dueDate: getRelativeDate(2),
      completed: false,
      createdAt: '2026-10-31T15:00:00.000Z',
      updatedAt: '2026-10-31T15:00:00.000Z'
    },
    {
      id: 'task_1730419200005',
      title: 'Draft technical documentation for Task 6',
      description: 'Document architecture, Pomodoro drift calculations, and client-side storage constraints.',
      category: 'Personal',
      priority: 'Low',
      dueDate: getRelativeDate(3),
      completed: false,
      createdAt: '2026-10-31T16:30:00.000Z',
      updatedAt: '2026-10-31T16:30:00.000Z'
    }
  ];

  const SEED_NOTES = [
    {
      id: 'note_1730419200001',
      title: 'Performance & Timing Best Practice',
      content: 'Avoid relying strictly on recurring setInterval decrements; always compute remaining time against target wall-clock timestamps to eliminate timing drift.',
      createdAt: '2026-10-31T12:00:00.000Z'
    },
    {
      id: 'note_1730419200002',
      title: 'Internship Submission Checklist',
      content: 'Verify that Tasks 1 through 5 remain untouched. Ensure all PNG screenshot dimensions match exact reported viewports (1366px and 390px).',
      createdAt: '2026-10-31T14:00:00.000Z'
    }
  ];

  function getRelativeDate(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().split('T')[0];
  }

  /* --------------------------------------------------------------------------
     Application State
     -------------------------------------------------------------------------- */
  const state = {
    tasks: [],
    notes: [],
    settings: {
      theme: 'light'
    },
    activity: {
      completedSessions: 2,
      tasksCreated: 5,
      tasksCompleted: 2,
      log: [
        { id: 'log_1', text: 'Completed task: "Audit 0px horizontal overflow across viewports"', time: 'Earlier today' },
        { id: 'log_2', text: 'Completed focus session (25m)', time: 'Earlier today' },
        { id: 'log_3', text: 'Completed task: "Review SaiKet internship task deliverables"', time: 'Yesterday' }
      ]
    },
    // Filtering & Sorting State
    statusFilter: 'all',          // 'all' | 'pending' | 'completed' | 'high' | 'overdue'
    categoryFilter: 'all',
    searchQuery: '',
    sortOrder: 'due-asc',
    // Modals
    pendingDeleteTaskId: null,
    // Timer State
    timer: {
      mode: 'focus',              // 'focus' (25m) | 'shortBreak' (5m) | 'longBreak' (15m)
      durations: {
        focus: 25 * 60,
        shortBreak: 5 * 60,
        longBreak: 15 * 60
      },
      status: 'idle',             // 'idle' | 'running' | 'paused'
      remainingSeconds: 25 * 60,
      targetEndTime: null,
      intervalId: null
    }
  };

  /* --------------------------------------------------------------------------
     DOM Element References
     -------------------------------------------------------------------------- */
  const elements = {
    // Header & Nav
    themeToggle: document.getElementById('theme-toggle'),
    btnMobThemeToggle: document.getElementById('btn-mob-theme-toggle'),
    menuToggle: document.getElementById('menu-toggle'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    btnHeaderAddTask: document.getElementById('btn-header-add-task'),
    btnMobAddTask: document.getElementById('btn-mob-add-task'),
    headerClockDate: document.getElementById('header-clock-date'),
    headerClockTime: document.getElementById('header-clock-time'),
    mobileClockDate: document.getElementById('mobile-clock-date'),
    mobileClockTime: document.getElementById('mobile-clock-time'),
    navLinks: document.querySelectorAll('.desktop-nav .nav-item'),
    drawerLinks: document.querySelectorAll('.mobile-drawer .drawer-link'),

    // Welcome Section
    greetingPrefix: document.getElementById('greeting-prefix'),
    welcomeLiveDate: document.getElementById('welcome-live-date'),
    welcomeLiveClock: document.getElementById('welcome-live-clock'),
    productivityQuote: document.getElementById('productivity-quote'),
    btnWelcomeAddTask: document.getElementById('btn-welcome-add-task'),
    btnWelcomeStartTimer: document.getElementById('btn-welcome-start-timer'),
    activeSessionLabel: document.getElementById('active-session-label'),

    // Metrics Overview
    metricTotalTasks: document.getElementById('metric-total-tasks'),
    metricCompletedTasks: document.getElementById('metric-completed-tasks'),
    metricPendingTasks: document.getElementById('metric-pending-tasks'),
    metricCompletionRate: document.getElementById('metric-completion-rate'),
    metricCompletionSub: document.getElementById('metric-completion-sub'),
    gaugeBarCircle: document.getElementById('gauge-bar-circle'),
    metricProgressBar: document.getElementById('metric-progress-bar'),

    // Task Manager Hub
    btnPanelAddTask: document.getElementById('btn-panel-add-task'),
    inputTaskSearch: document.getElementById('input-task-search'),
    btnClearTaskSearch: document.getElementById('btn-clear-task-search'),
    filterTabs: document.querySelectorAll('.filter-tab'),
    badgeAll: document.getElementById('badge-all'),
    badgePending: document.getElementById('badge-pending'),
    badgeCompleted: document.getElementById('badge-completed'),
    badgeHigh: document.getElementById('badge-high'),
    badgeOverdue: document.getElementById('badge-overdue'),
    selectCategoryFilter: document.getElementById('select-category-filter'),
    selectTaskSort: document.getElementById('select-task-sort'),
    activeFilterBanner: document.getElementById('active-filter-banner'),
    activeFilterText: document.getElementById('active-filter-text'),
    btnResetFilters: document.getElementById('btn-reset-filters'),
    tasksList: document.getElementById('tasks-list'),
    tasksEmptyState: document.getElementById('tasks-empty-state'),
    btnEmptyAddTask: document.getElementById('btn-empty-add-task'),

    // Focus Timer
    btnModeFocus: document.getElementById('btn-mode-focus'),
    btnModeShort: document.getElementById('btn-mode-short'),
    btnModeLong: document.getElementById('btn-mode-long'),
    timerCircleProgress: document.getElementById('timer-circle-progress'),
    timerDigits: document.getElementById('timer-digits'),
    timerModeLabel: document.getElementById('timer-mode-label'),
    timerStatusText: document.getElementById('timer-status-text'),
    btnTimerToggle: document.getElementById('btn-timer-toggle'),
    iconTimerStart: document.getElementById('icon-timer-start'),
    iconTimerPause: document.getElementById('icon-timer-pause'),
    btnTimerText: document.getElementById('btn-timer-text'),
    btnTimerReset: document.getElementById('btn-timer-reset'),
    statCompletedSessions: document.getElementById('stat-completed-sessions'),

    // Quick Notes
    noteForm: document.getElementById('note-form'),
    noteEditId: document.getElementById('note-edit-id'),
    noteTitleInput: document.getElementById('note-title-input'),
    noteContentInput: document.getElementById('note-content-input'),
    btnCancelNoteEdit: document.getElementById('btn-cancel-note-edit'),
    btnSaveNote: document.getElementById('btn-save-note'),
    notesList: document.getElementById('notes-list'),

    // Activity & Settings
    actCreatedCount: document.getElementById('act-created-count'),
    actFinishedCount: document.getElementById('act-finished-count'),
    actSessionsCount: document.getElementById('act-sessions-count'),
    activityLogStream: document.getElementById('activity-log-stream'),
    btnClearCompletedTasks: document.getElementById('btn-clear-completed-tasks'),
    btnResetAppData: document.getElementById('btn-reset-app-data'),
    btnFooterReset: document.getElementById('btn-footer-reset'),

    // Modals
    modalTask: document.getElementById('modal-task'),
    modalTaskTitle: document.getElementById('modal-task-title'),
    btnCloseTaskModal: document.getElementById('btn-close-task-modal'),
    taskModalForm: document.getElementById('task-modal-form'),
    modalTaskId: document.getElementById('modal-task-id'),
    modalTaskTitleInput: document.getElementById('modal-task-title-input'),
    modalTaskCategory: document.getElementById('modal-task-category'),
    modalTaskPriority: document.getElementById('modal-task-priority'),
    modalTaskDate: document.getElementById('modal-task-date'),
    modalTaskDesc: document.getElementById('modal-task-desc'),
    modalDescCounter: document.getElementById('modal-desc-counter'),
    modalTitleError: document.getElementById('modal-title-error'),
    modalCategoryError: document.getElementById('modal-category-error'),
    modalPriorityError: document.getElementById('modal-priority-error'),
    modalDateError: document.getElementById('modal-date-error'),
    modalDescError: document.getElementById('modal-desc-error'),
    btnCancelTaskModal: document.getElementById('btn-cancel-task-modal'),
    btnSubmitTaskModal: document.getElementById('btn-submit-task-modal'),

    modalDelete: document.getElementById('modal-delete'),
    modalDeleteTaskName: document.getElementById('modal-delete-task-name'),
    btnCancelDelete: document.getElementById('btn-cancel-delete'),
    btnConfirmDelete: document.getElementById('btn-confirm-delete'),

    modalReset: document.getElementById('modal-reset'),
    btnCancelReset: document.getElementById('btn-cancel-reset'),
    btnConfirmReset: document.getElementById('btn-confirm-reset'),

    modalClearCompleted: document.getElementById('modal-clear-completed'),
    btnCancelClear: document.getElementById('btn-cancel-clear'),
    btnConfirmClear: document.getElementById('btn-confirm-clear'),

    toastContainer: document.getElementById('toast-container')
  };

  /* --------------------------------------------------------------------------
     Security & Utility Helpers
     -------------------------------------------------------------------------- */
  function escapeHTML(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr) return 'No due date';
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) {
        const d = new Date(parts[0], parts[1] - 1, parts[2]);
        return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  }

  function isTaskOverdue(task) {
    if (task.completed || !task.dueDate) return false;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const due = new Date(task.dueDate + 'T00:00:00');
    return due < now;
  }

  /* --------------------------------------------------------------------------
     LocalStorage Persistence Layer
     -------------------------------------------------------------------------- */
  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.tasks)) {
          state.tasks = parsed.tasks;
          state.notes = Array.isArray(parsed.notes) ? parsed.notes : [...SEED_NOTES];
          state.settings = parsed.settings || { theme: 'light' };
          state.activity = parsed.activity || {
            completedSessions: 2,
            tasksCreated: parsed.tasks.length,
            tasksCompleted: parsed.tasks.filter(t => t.completed).length,
            log: []
          };
          return;
        }
      }
    } catch (e) {
      console.warn('LocalStorage load failed, reinitializing seed data:', e);
    }

    // Default Seed Initialization
    state.tasks = [...SEED_TASKS];
    state.notes = [...SEED_NOTES];
    state.settings = { theme: 'light' };
    state.activity = {
      completedSessions: 2,
      tasksCreated: SEED_TASKS.length,
      tasksCompleted: SEED_TASKS.filter(t => t.completed).length,
      log: [
        { id: 'log_1', text: 'Completed task: "Audit 0px horizontal overflow across viewports"', time: 'Earlier today' },
        { id: 'log_2', text: 'Completed focus session (25m)', time: 'Earlier today' }
      ]
    };
    persistState();
  }

  function persistState() {
    try {
      const bundle = {
        tasks: state.tasks,
        notes: state.notes,
        settings: state.settings,
        activity: state.activity
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bundle));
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
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     Activity Logger Helper
     -------------------------------------------------------------------------- */
  function addActivityLog(text) {
    const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    state.activity.log.unshift({
      id: `log_${Date.now()}`,
      text,
      time
    });
    if (state.activity.log.length > 20) {
      state.activity.log.pop();
    }
    renderActivityPanel();
    persistState();
  }

  /* --------------------------------------------------------------------------
     Live Clock & Dynamic Greeting Engine
     -------------------------------------------------------------------------- */
  function updateLiveClock() {
    const now = new Date();

    // 1. Digital Clock String (e.g. 02:45:18 AM)
    const hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const hour12 = hours % 12 || 12;
    const timeStr = `${String(hour12).padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;

    // 2. Date Strings
    const shortDateStr = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    const fullDateStr = now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    // Update DOM
    if (elements.headerClockTime) elements.headerClockTime.textContent = timeStr;
    if (elements.headerClockDate) elements.headerClockDate.textContent = shortDateStr;
    if (elements.mobileClockTime) elements.mobileClockTime.textContent = timeStr;
    if (elements.mobileClockDate) elements.mobileClockDate.textContent = shortDateStr;
    if (elements.welcomeLiveClock) elements.welcomeLiveClock.textContent = timeStr;
    if (elements.welcomeLiveDate) elements.welcomeLiveDate.textContent = fullDateStr;

    // 3. Dynamic Greeting Calculation
    let greeting = 'Good Evening';
    if (hours >= 5 && hours < 12) {
      greeting = 'Good Morning';
    } else if (hours >= 12 && hours < 17) {
      greeting = 'Good Afternoon';
    }
    if (elements.greetingPrefix) elements.greetingPrefix.textContent = greeting;
  }

  /* --------------------------------------------------------------------------
     Theme Management (Light / Dark)
     -------------------------------------------------------------------------- */
  function applyTheme(theme) {
    state.settings.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    persistState();
  }

  function toggleTheme() {
    const nextTheme = state.settings.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    showToast(`Switched to ${nextTheme === 'dark' ? 'Dark' : 'Light'} appearance.`);
  }

  /* --------------------------------------------------------------------------
     Productivity Metrics & Progress Gauge Calculations
     -------------------------------------------------------------------------- */
  function updateProductivityMetrics() {
    const total = state.tasks.length;
    const completed = state.tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

    // Update Numerical Cards
    elements.metricTotalTasks.textContent = total;
    elements.metricCompletedTasks.textContent = completed;
    elements.metricPendingTasks.textContent = pending;
    elements.metricCompletionRate.textContent = `${rate}%`;
    elements.metricCompletionSub.textContent = `${completed} of ${total} tasks finished`;

    // Linear Progress Bar
    elements.metricProgressBar.style.width = `${rate}%`;

    // Circular SVG Progress Ring (circumference: 175.92)
    const offset = GAUGE_CIRCUMFERENCE - (GAUGE_CIRCUMFERENCE * (rate / 100));
    elements.gaugeBarCircle.style.strokeDashoffset = offset;

    // Update Filter Tab Badges
    const highCount = state.tasks.filter(t => !t.completed && t.priority === 'High').length;
    const overdueCount = state.tasks.filter(t => isTaskOverdue(t)).length;

    elements.badgeAll.textContent = total;
    elements.badgePending.textContent = pending;
    elements.badgeCompleted.textContent = completed;
    elements.badgeHigh.textContent = highCount;
    elements.badgeOverdue.textContent = overdueCount;
  }

  /* --------------------------------------------------------------------------
     Task Management: Filtering, Sorting & Rendering
     -------------------------------------------------------------------------- */
  function renderTasksList() {
    updateProductivityMetrics();

    // Synchronize UI filter states
    elements.filterTabs.forEach(tab => {
      const isCurrent = tab.dataset.filter === state.statusFilter;
      tab.classList.toggle('active', isCurrent);
      tab.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    elements.inputTaskSearch.value = state.searchQuery;
    elements.btnClearTaskSearch.hidden = !state.searchQuery;
    elements.selectCategoryFilter.value = state.categoryFilter;
    elements.selectTaskSort.value = state.sortOrder;

    // Filter Pipeline
    let filtered = [...state.tasks];

    // 1. Status Filter
    if (state.statusFilter === 'pending') {
      filtered = filtered.filter(t => !t.completed);
    } else if (state.statusFilter === 'completed') {
      filtered = filtered.filter(t => t.completed);
    } else if (state.statusFilter === 'high') {
      filtered = filtered.filter(t => t.priority === 'High');
    } else if (state.statusFilter === 'overdue') {
      filtered = filtered.filter(t => isTaskOverdue(t));
    }

    // 2. Category Filter
    if (state.categoryFilter !== 'all') {
      filtered = filtered.filter(t => t.category === state.categoryFilter);
    }

    // 3. Search Query
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.trim().toLowerCase();
      filtered = filtered.filter(t => {
        const titleMatch = (t.title || '').toLowerCase().includes(q);
        const descMatch = (t.description || '').toLowerCase().includes(q);
        return titleMatch || descMatch;
      });
    }

    // 4. Sort Pipeline
    if (state.sortOrder === 'due-asc') {
      filtered.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      });
    } else if (state.sortOrder === 'due-desc') {
      filtered.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return b.dueDate.localeCompare(a.dueDate);
      });
    } else if (state.sortOrder === 'priority-desc') {
      const weight = { 'High': 3, 'Medium': 2, 'Low': 1 };
      filtered.sort((a, b) => (weight[b.priority] || 0) - (weight[a.priority] || 0));
    } else if (state.sortOrder === 'created-desc') {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (state.sortOrder === 'title-asc') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    // Active Filter Indicator
    const hasFilter = state.statusFilter !== 'all' || state.categoryFilter !== 'all' || state.searchQuery.trim().length > 0;
    if (hasFilter) {
      elements.activeFilterBanner.hidden = false;
      elements.activeFilterBanner.style.display = 'flex';
      const parts = [];
      if (state.statusFilter !== 'all') parts.push(`Filter: <strong>${escapeHTML(state.statusFilter)}</strong>`);
      if (state.categoryFilter !== 'all') parts.push(`Category: <strong>${escapeHTML(state.categoryFilter)}</strong>`);
      if (state.searchQuery.trim()) parts.push(`Search: &ldquo;<strong>${escapeHTML(state.searchQuery.trim())}</strong>&rdquo;`);
      elements.activeFilterText.innerHTML = `Showing ${filtered.length} of ${state.tasks.length} tasks (${parts.join(' &bull; ')})`;
    } else {
      elements.activeFilterBanner.hidden = true;
      elements.activeFilterBanner.style.display = 'none';
    }

    // Render Cards or Empty State
    if (filtered.length === 0) {
      elements.tasksList.innerHTML = '';
      elements.tasksList.style.display = 'none';
      elements.tasksEmptyState.hidden = false;
      elements.tasksEmptyState.style.display = 'flex';
      return;
    }

    elements.tasksList.style.display = 'flex';
    elements.tasksEmptyState.hidden = true;
    elements.tasksEmptyState.style.display = 'none';
    elements.tasksList.innerHTML = filtered.map(task => {
      const isCompleted = task.completed;
      const overdue = isTaskOverdue(task);
      const priorityClass = `badge-priority-${task.priority.toLowerCase()}`;
      const overdueClass = overdue ? 'is-overdue' : '';

      return `
        <div class="task-item-card ${isCompleted ? 'is-completed' : ''}" data-id="${escapeHTML(task.id)}" role="listitem">
          <div class="task-checkbox-wrap">
            <button type="button" class="task-checkbox-btn" data-action="toggle" aria-label="${isCompleted ? 'Mark task as pending' : 'Mark task as complete'}" title="${isCompleted ? 'Reopen task' : 'Complete task'}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </button>
          </div>
          <div class="task-content-main">
            <div class="task-title-line">${escapeHTML(task.title)}</div>
            ${task.description ? `<p class="task-desc-line">${escapeHTML(task.description)}</p>` : ''}
            <div class="task-tags-row">
              <span class="badge-pill badge-cat" data-cat="${escapeHTML(task.category)}">${escapeHTML(task.category)}</span>
              <span class="badge-pill ${priorityClass}">${escapeHTML(task.priority)}</span>
              <span class="date-pill ${overdueClass}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>${overdue ? 'Overdue: ' : 'Due '}${formatDisplayDate(task.dueDate)}</span>
              </span>
            </div>
          </div>
          <div class="task-actions">
            <button type="button" class="task-action-btn" data-action="edit" title="Edit Task" aria-label="Edit ${escapeHTML(task.title)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button type="button" class="task-action-btn task-action-btn-danger" data-action="delete" title="Delete Task" aria-label="Delete ${escapeHTML(task.title)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  /* --------------------------------------------------------------------------
     Task CRUD: Add, Edit, Delete, Toggle Completion
     -------------------------------------------------------------------------- */
  function openTaskModal(taskId = null) {
    clearModalErrors();

    if (taskId) {
      const task = state.tasks.find(t => t.id === taskId);
      if (!task) return;
      elements.modalTaskTitle.textContent = 'Edit Task';
      elements.modalTaskId.value = task.id;
      elements.modalTaskTitleInput.value = task.title;
      elements.modalTaskCategory.value = task.category;
      elements.modalTaskPriority.value = task.priority;
      elements.modalTaskDate.value = task.dueDate || '';
      elements.modalTaskDesc.value = task.description || '';
    } else {
      elements.modalTaskTitle.textContent = 'Create New Task';
      elements.modalTaskId.value = '';
      elements.modalTaskTitleInput.value = '';
      elements.modalTaskCategory.value = 'Development';
      elements.modalTaskPriority.value = 'Medium';
      elements.modalTaskDate.value = getRelativeDate(1);
      elements.modalTaskDesc.value = '';
    }

    updateModalDescCounter();
    elements.modalTask.hidden = false;
    elements.modalTaskTitleInput.focus();
  }

  function closeTaskModal() {
    elements.modalTask.hidden = true;
    clearModalErrors();
  }

  function clearModalErrors() {
    elements.modalTitleError.textContent = '';
    elements.modalCategoryError.textContent = '';
    elements.modalPriorityError.textContent = '';
    elements.modalDateError.textContent = '';
    elements.modalDescError.textContent = '';
  }

  function updateModalDescCounter() {
    const len = elements.modalTaskDesc.value.length;
    elements.modalDescCounter.textContent = `${len} / 300 chars`;
  }

  function validateTaskModal() {
    clearModalErrors();
    let valid = true;

    const title = elements.modalTaskTitleInput.value.trim();
    if (!title) {
      elements.modalTitleError.textContent = 'Task title is required.';
      valid = false;
    } else if (title.length < 2) {
      elements.modalTitleError.textContent = 'Title must be at least 2 characters.';
      valid = false;
    }

    const category = elements.modalTaskCategory.value;
    if (!category) {
      elements.modalCategoryError.textContent = 'Please select a category.';
      valid = false;
    }

    const priority = elements.modalTaskPriority.value;
    if (!priority) {
      elements.modalPriorityError.textContent = 'Please select a priority.';
      valid = false;
    }

    return valid;
  }

  function handleTaskFormSubmit(e) {
    e.preventDefault();
    if (!validateTaskModal()) return;

    const id = elements.modalTaskId.value;
    const title = elements.modalTaskTitleInput.value.trim();
    const category = elements.modalTaskCategory.value;
    const priority = elements.modalTaskPriority.value;
    const dueDate = elements.modalTaskDate.value;
    const description = elements.modalTaskDesc.value.trim();
    const nowIso = new Date().toISOString();

    if (id) {
      // Edit existing task
      const idx = state.tasks.findIndex(t => t.id === id);
      if (idx !== -1) {
        state.tasks[idx] = {
          ...state.tasks[idx],
          title,
          category,
          priority,
          dueDate,
          description,
          updatedAt: nowIso
        };
        addActivityLog(`Updated task: "${title}"`);
        showToast('Task updated successfully.', 'success');
      }
    } else {
      // Create new task
      const newTask = {
        id: `task_${Date.now()}`,
        title,
        description,
        category,
        priority,
        dueDate,
        completed: false,
        createdAt: nowIso,
        updatedAt: nowIso
      };
      state.tasks.unshift(newTask);
      state.activity.tasksCreated++;
      addActivityLog(`Created new task: "${title}"`);
      showToast('New task added to workspace.', 'success');
    }

    persistState();
    closeTaskModal();
    renderTasksList();
  }

  function toggleTaskCompletion(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;

    task.completed = !task.completed;
    task.updatedAt = new Date().toISOString();

    if (task.completed) {
      state.activity.tasksCompleted++;
      addActivityLog(`Completed task: "${task.title}"`);
      showToast(`Completed: "${task.title}"`, 'success');
    } else {
      state.activity.tasksCompleted = Math.max(0, state.activity.tasksCompleted - 1);
      addActivityLog(`Reopened task: "${task.title}"`);
      showToast(`Reopened: "${task.title}"`);
    }

    persistState();
    renderTasksList();
  }

  function promptDeleteTask(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;

    state.pendingDeleteTaskId = task.id;
    elements.modalDeleteTaskName.textContent = `“${task.title}”`;
    elements.modalDelete.hidden = false;
    elements.btnCancelDelete.focus();
  }

  function confirmDeleteTask() {
    if (!state.pendingDeleteTaskId) return;

    const idToDelete = state.pendingDeleteTaskId;
    const task = state.tasks.find(t => t.id === idToDelete);
    const title = task ? task.title : 'Task';

    state.tasks = state.tasks.filter(t => t.id !== idToDelete);
    state.pendingDeleteTaskId = null;
    elements.modalDelete.hidden = true;

    addActivityLog(`Deleted task: "${title}"`);
    showToast('Task deleted from workspace.', 'danger');

    persistState();
    renderTasksList();
  }

  function cancelDeleteTask() {
    state.pendingDeleteTaskId = null;
    elements.modalDelete.hidden = true;
  }

  function promptClearCompleted() {
    const count = state.tasks.filter(t => t.completed).length;
    if (count === 0) {
      showToast('No completed tasks to clear.');
      return;
    }
    elements.modalClearCompleted.hidden = false;
    elements.btnCancelClear.focus();
  }

  function confirmClearCompleted() {
    const before = state.tasks.length;
    state.tasks = state.tasks.filter(t => !t.completed);
    const cleared = before - state.tasks.length;

    elements.modalClearCompleted.hidden = false;
    elements.modalClearCompleted.hidden = true;

    addActivityLog(`Cleared ${cleared} completed task(s)`);
    showToast(`Cleared ${cleared} completed task(s).`, 'success');

    persistState();
    renderTasksList();
  }

  function cancelClearCompleted() {
    elements.modalClearCompleted.hidden = true;
  }

  /* --------------------------------------------------------------------------
     Focus Timer Engine (Timestamp-based with Drift Prevention)
     -------------------------------------------------------------------------- */
  function formatTimerDigits(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function updateTimerDisplay() {
    elements.timerDigits.textContent = formatTimerDigits(state.timer.remainingSeconds);

    // Update Progress Ring (Circumference: 578.05)
    const total = state.timer.durations[state.timer.mode];
    const fraction = state.timer.remainingSeconds / total;
    const offset = RING_CIRCUMFERENCE * (1 - fraction);
    elements.timerCircleProgress.style.strokeDashoffset = offset;

    // Status Text
    if (state.timer.status === 'running') {
      elements.timerStatusText.textContent = `Active ${state.timer.mode === 'focus' ? 'Focus Session' : 'Break'} in progress`;
      elements.activeSessionLabel.textContent = `Focus Session: ${formatTimerDigits(state.timer.remainingSeconds)}`;
    } else if (state.timer.status === 'paused') {
      elements.timerStatusText.textContent = 'Session paused';
      elements.activeSessionLabel.textContent = 'Focus Session: Paused';
    } else {
      elements.timerStatusText.textContent = 'Ready for session';
      elements.activeSessionLabel.textContent = 'Focus Session: Ready';
    }
  }

  function setTimerMode(newMode) {
    if (state.timer.status === 'running') {
      pauseTimer();
    }
    state.timer.mode = newMode;
    state.timer.status = 'idle';
    state.timer.remainingSeconds = state.timer.durations[newMode];

    // Update buttons
    elements.btnModeFocus.classList.toggle('active', newMode === 'focus');
    elements.btnModeShort.classList.toggle('active', newMode === 'shortBreak');
    elements.btnModeLong.classList.toggle('active', newMode === 'longBreak');

    // Label
    const labels = {
      focus: 'FOCUS SESSION',
      shortBreak: 'SHORT BREAK',
      longBreak: 'LONG BREAK'
    };
    elements.timerModeLabel.textContent = labels[newMode];

    resetTimerControlsUI();
    updateTimerDisplay();
  }

  function startTimer() {
    if (state.timer.status === 'running') return;

    // Timestamp-based calculation: calculate exact end timestamp to eliminate drift
    state.timer.status = 'running';
    state.timer.targetEndTime = Date.now() + (state.timer.remainingSeconds * 1000);

    elements.iconTimerStart.hidden = true;
    elements.iconTimerPause.hidden = false;
    elements.btnTimerText.textContent = 'Pause';

    clearInterval(state.timer.intervalId);
    state.timer.intervalId = setInterval(onTimerTick, 250);

    updateTimerDisplay();
  }

  function pauseTimer() {
    if (state.timer.status !== 'running') return;

    clearInterval(state.timer.intervalId);
    state.timer.status = 'paused';

    // Calculate exact remaining seconds from target timestamp
    const diffMs = state.timer.targetEndTime - Date.now();
    state.timer.remainingSeconds = Math.max(0, Math.ceil(diffMs / 1000));

    elements.iconTimerStart.hidden = false;
    elements.iconTimerPause.hidden = true;
    elements.btnTimerText.textContent = 'Resume';

    updateTimerDisplay();
  }

  function resetTimer() {
    clearInterval(state.timer.intervalId);
    state.timer.status = 'idle';
    state.timer.remainingSeconds = state.timer.durations[state.timer.mode];
    state.timer.targetEndTime = null;

    resetTimerControlsUI();
    updateTimerDisplay();
  }

  function resetTimerControlsUI() {
    elements.iconTimerStart.hidden = false;
    elements.iconTimerPause.hidden = true;
    elements.btnTimerText.textContent = 'Start Focus';
  }

  function onTimerTick() {
    const diffMs = state.timer.targetEndTime - Date.now();
    const remaining = Math.max(0, Math.ceil(diffMs / 1000));
    state.timer.remainingSeconds = remaining;

    if (remaining <= 0) {
      clearInterval(state.timer.intervalId);
      onTimerComplete();
    } else {
      updateTimerDisplay();
    }
  }

  function onTimerComplete() {
    state.timer.status = 'idle';
    state.timer.remainingSeconds = 0;
    resetTimerControlsUI();
    updateTimerDisplay();

    if (state.timer.mode === 'focus') {
      state.activity.completedSessions++;
      elements.statCompletedSessions.textContent = state.activity.completedSessions;
      addActivityLog('Completed 25-minute Focus Session!');
      showToast('Focus session complete! Excellent progress.', 'success');
      // Prompt short break
      setTimeout(() => setTimerMode('shortBreak'), 1200);
    } else {
      addActivityLog('Break session completed.');
      showToast('Break complete! Ready to refocus.', 'info');
      setTimeout(() => setTimerMode('focus'), 1200);
    }
    persistState();
  }

  /* --------------------------------------------------------------------------
     Quick Notes Scratchpad CRUD
     -------------------------------------------------------------------------- */
  function renderNotesList() {
    if (state.notes.length === 0) {
      elements.notesList.innerHTML = `
        <div style="text-align:center; padding: 16px; color: var(--text-muted); font-size: 0.8125rem;">
          No notes saved. Write your first thought above!
        </div>
      `;
      return;
    }

    elements.notesList.innerHTML = state.notes.map(note => {
      const dateStr = new Date(note.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
      return `
        <div class="note-card" data-note-id="${escapeHTML(note.id)}">
          <div class="note-card-head">
            <h5 class="note-card-title">${escapeHTML(note.title)}</h5>
            <div class="note-card-actions">
              <button type="button" class="note-btn" data-action="edit-note" title="Edit note" aria-label="Edit note ${escapeHTML(note.title)}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button type="button" class="note-btn note-btn-danger" data-action="delete-note" title="Delete note" aria-label="Delete note ${escapeHTML(note.title)}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </div>
          </div>
          <p class="note-card-body">${escapeHTML(note.content)}</p>
          <span class="note-card-date">${dateStr}</span>
        </div>
      `;
    }).join('');
  }

  function handleNoteSubmit(e) {
    e.preventDefault();
    const title = elements.noteTitleInput.value.trim();
    const content = elements.noteContentInput.value.trim();

    if (!title || !content) {
      showToast('Note requires both a title and content.', 'danger');
      return;
    }

    const editId = elements.noteEditId.value;
    if (editId) {
      const idx = state.notes.findIndex(n => n.id === editId);
      if (idx !== -1) {
        state.notes[idx].title = title;
        state.notes[idx].content = content;
        showToast('Note updated.', 'success');
      }
      elements.noteEditId.value = '';
      elements.btnCancelNoteEdit.hidden = true;
      elements.btnSaveNote.textContent = 'Save Note';
    } else {
      const newNote = {
        id: `note_${Date.now()}`,
        title,
        content,
        createdAt: new Date().toISOString()
      };
      state.notes.unshift(newNote);
      addActivityLog(`Added note: "${title}"`);
      showToast('Quick note saved.', 'success');
    }

    elements.noteTitleInput.value = '';
    elements.noteContentInput.value = '';
    persistState();
    renderNotesList();
  }

  function handleNoteAction(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const card = btn.closest('[data-note-id]');
    if (!card) return;
    const noteId = card.dataset.noteId;
    const action = btn.dataset.action;

    if (action === 'edit-note') {
      const note = state.notes.find(n => n.id === noteId);
      if (!note) return;
      elements.noteEditId.value = note.id;
      elements.noteTitleInput.value = note.title;
      elements.noteContentInput.value = note.content;
      elements.btnCancelNoteEdit.hidden = false;
      elements.btnSaveNote.textContent = 'Update Note';
      elements.noteTitleInput.focus();
    } else if (action === 'delete-note') {
      state.notes = state.notes.filter(n => n.id !== noteId);
      showToast('Note deleted.', 'danger');
      persistState();
      renderNotesList();
    }
  }

  function cancelNoteEdit() {
    elements.noteEditId.value = '';
    elements.noteTitleInput.value = '';
    elements.noteContentInput.value = '';
    elements.btnCancelNoteEdit.hidden = true;
    elements.btnSaveNote.textContent = 'Save Note';
  }

  /* --------------------------------------------------------------------------
     Activity Summary & Reset Data Handlers
     -------------------------------------------------------------------------- */
  function renderActivityPanel() {
    elements.actCreatedCount.textContent = state.activity.tasksCreated;
    elements.actFinishedCount.textContent = state.activity.tasksCompleted;
    elements.actSessionsCount.textContent = state.activity.completedSessions;
    elements.statCompletedSessions.textContent = state.activity.completedSessions;

    elements.activityLogStream.innerHTML = state.activity.log.map(item => `
      <div class="log-item">
        <span class="log-dot"></span>
        <span class="log-text">${escapeHTML(item.text)}</span>
        <span class="log-time">${escapeHTML(item.time)}</span>
      </div>
    `).join('');
  }

  function promptResetApp() {
    elements.modalReset.hidden = false;
    elements.btnCancelReset.focus();
  }

  function confirmResetApp() {
    localStorage.removeItem(STORAGE_KEY);
    loadPersistedState();
    elements.modalReset.hidden = true;

    // Reset filters
    state.statusFilter = 'all';
    state.categoryFilter = 'all';
    state.searchQuery = '';
    state.sortOrder = 'due-asc';

    renderTasksList();
    renderNotesList();
    renderActivityPanel();
    resetTimer();

    showToast('Workspace reset to demonstration state!', 'success');
  }

  function cancelResetApp() {
    elements.modalReset.hidden = true;
  }

  /* --------------------------------------------------------------------------
     Event Listeners & Dispatcher
     -------------------------------------------------------------------------- */
  function initEventListeners() {
    // Live Clock Interval (1 second)
    setInterval(updateLiveClock, 1000);
    updateLiveClock();

    // Theme Toggles
    elements.themeToggle.addEventListener('click', toggleTheme);
    elements.btnMobThemeToggle.addEventListener('click', toggleTheme);

    // Mobile Hamburger Toggle
    elements.menuToggle.addEventListener('click', () => {
      const expanded = elements.menuToggle.getAttribute('aria-expanded') === 'true';
      elements.menuToggle.setAttribute('aria-expanded', String(!expanded));
      elements.mobileDrawer.hidden = expanded;
    });

    // Close Mobile Drawer on Link Click
    elements.drawerLinks.forEach(link => {
      link.addEventListener('click', () => {
        elements.menuToggle.setAttribute('aria-expanded', 'false');
        elements.mobileDrawer.hidden = true;
      });
    });

    // Add Task Triggers
    elements.btnHeaderAddTask.addEventListener('click', () => openTaskModal());
    elements.btnMobAddTask.addEventListener('click', () => {
      elements.mobileDrawer.hidden = true;
      openTaskModal();
    });
    elements.btnWelcomeAddTask.addEventListener('click', () => openTaskModal());
    elements.btnPanelAddTask.addEventListener('click', () => openTaskModal());
    elements.btnEmptyAddTask.addEventListener('click', () => openTaskModal());

    // Task Modal Form Events
    elements.taskModalForm.addEventListener('submit', handleTaskFormSubmit);
    elements.btnCloseTaskModal.addEventListener('click', closeTaskModal);
    elements.btnCancelTaskModal.addEventListener('click', closeTaskModal);
    elements.modalTaskDesc.addEventListener('input', updateModalDescCounter);

    // Filter Toolbar Interactions
    elements.filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        state.statusFilter = tab.dataset.filter;
        renderTasksList();
      });
    });

    elements.inputTaskSearch.addEventListener('input', e => {
      state.searchQuery = e.target.value;
      elements.btnClearTaskSearch.hidden = !state.searchQuery;
      renderTasksList();
    });

    elements.btnClearTaskSearch.addEventListener('click', () => {
      state.searchQuery = '';
      elements.inputTaskSearch.value = '';
      elements.btnClearTaskSearch.hidden = true;
      renderTasksList();
    });

    elements.selectCategoryFilter.addEventListener('change', e => {
      state.categoryFilter = e.target.value;
      renderTasksList();
    });

    elements.selectTaskSort.addEventListener('change', e => {
      state.sortOrder = e.target.value;
      renderTasksList();
    });

    elements.btnResetFilters.addEventListener('click', () => {
      state.statusFilter = 'all';
      state.categoryFilter = 'all';
      state.searchQuery = '';
      state.sortOrder = 'due-asc';
      renderTasksList();
    });

    // Delegated Actions on Task Cards
    elements.tasksList.addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const card = btn.closest('[data-id]');
      if (!card) return;
      const taskId = card.dataset.id;
      const action = btn.dataset.action;

      if (action === 'toggle') {
        toggleTaskCompletion(taskId);
      } else if (action === 'edit') {
        openTaskModal(taskId);
      } else if (action === 'delete') {
        promptDeleteTask(taskId);
      }
    });

    // Delete Modal Actions
    elements.btnCancelDelete.addEventListener('click', cancelDeleteTask);
    elements.btnConfirmDelete.addEventListener('click', confirmDeleteTask);

    // Reset Modal Actions
    elements.btnResetAppData.addEventListener('click', promptResetApp);
    elements.btnFooterReset.addEventListener('click', promptResetApp);
    elements.btnCancelReset.addEventListener('click', cancelResetApp);
    elements.btnConfirmReset.addEventListener('click', confirmResetApp);

    // Clear Completed Modal Actions
    elements.btnClearCompletedTasks.addEventListener('click', promptClearCompleted);
    elements.btnCancelClear.addEventListener('click', cancelClearCompleted);
    elements.btnConfirmClear.addEventListener('click', confirmClearCompleted);

    // Close Modals on ESC Key or Backdrop Click
    [elements.modalTask, elements.modalDelete, elements.modalReset, elements.modalClearCompleted].forEach(modal => {
      modal.addEventListener('click', e => {
        if (e.target === modal) modal.hidden = true;
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        elements.modalTask.hidden = true;
        elements.modalDelete.hidden = true;
        elements.modalReset.hidden = true;
        elements.modalClearCompleted.hidden = true;
      }
    });

    // Focus Timer Events
    elements.btnModeFocus.addEventListener('click', () => setTimerMode('focus'));
    elements.btnModeShort.addEventListener('click', () => setTimerMode('shortBreak'));
    elements.btnModeLong.addEventListener('click', () => setTimerMode('longBreak'));

    elements.btnTimerToggle.addEventListener('click', () => {
      if (state.timer.status === 'running') {
        pauseTimer();
      } else {
        startTimer();
      }
    });

    elements.btnTimerReset.addEventListener('click', resetTimer);

    elements.btnWelcomeStartTimer.addEventListener('click', () => {
      setTimerMode('focus');
      startTimer();
      document.getElementById('section-timer').scrollIntoView({ behavior: 'smooth' });
    });

    // Notes Scratchpad Events
    elements.noteForm.addEventListener('submit', handleNoteSubmit);
    elements.notesList.addEventListener('click', handleNoteAction);
    elements.btnCancelNoteEdit.addEventListener('click', cancelNoteEdit);
  }

  /* --------------------------------------------------------------------------
     Initialization
     -------------------------------------------------------------------------- */
  function init() {
    loadPersistedState();
    applyTheme(state.settings.theme);
    initEventListeners();
    renderTasksList();
    renderNotesList();
    renderActivityPanel();
    updateTimerDisplay();

    // Expose programmatic test hooks
    window.__pulse__ = {
      state,
      onTimerComplete,
      setTimerMode,
      startTimer,
      pauseTimer,
      resetTimer
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
