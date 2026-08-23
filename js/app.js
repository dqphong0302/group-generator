/**
 * Group Generator Pro - Application Controller (app.js)
 * Modular coordinator connecting Engine, Presets, Sound, Export & UI.
 * Standard PhongDang UI Design System architecture.
 */
(function (window, document) {
  'use strict';

  // ==========================================================================
  // 1. Toast Notification Helper
  // ==========================================================================
  const Toast = {
    timer: null,
    show(message, type = 'success', duration = 2500) {
      const toastEl = document.getElementById('toast');
      const iconEl = document.getElementById('toastIcon');
      const msgEl = document.getElementById('toastMsg');
      if (!toastEl) return;

      const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
      };

      if (iconEl) iconEl.textContent = icons[type] || '🔔';
      if (msgEl) msgEl.textContent = message;

      toastEl.classList.add('show');
      if (this.timer) clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        toastEl.classList.remove('show');
      }, duration);
    }
  };

  // ==========================================================================
  // 2. Theme Manager
  // ==========================================================================
  const ThemeManager = {
    // Khóa theme dùng chung PDUI (pd_theme); di trú từ khóa cũ "pd_group_theme".
    STORAGE_KEY: 'pd_theme',
    LEGACY_KEY: 'pd_group_theme',

    init() {
      let savedTheme = localStorage.getItem(this.STORAGE_KEY);
      if (savedTheme !== 'dark' && savedTheme !== 'light') {
        const legacy = localStorage.getItem(this.LEGACY_KEY);
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        savedTheme = (legacy === 'dark' || legacy === 'light')
          ? legacy
          : (prefersDark ? 'dark' : 'light');
      }

      this.setTheme(savedTheme);
      this.bindToggle();
    },

    setTheme(theme) {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem(this.STORAGE_KEY, theme);
      this.updateButtonUI(theme);
    },

    toggle() {
      const isDark = document.documentElement.classList.contains('dark');
      this.setTheme(isDark ? 'light' : 'dark');
      if (window.SoundEngine) SoundEngine.playClick();
    },

    updateButtonUI(theme) {
      const themeIcon = document.getElementById('theme-icon');
      const themeLabel = document.getElementById('theme-label');
      const isDark = theme === 'dark';

      if (themeIcon) themeIcon.textContent = isDark ? '☀️' : '🌙';
      if (themeLabel && window.i18n) {
        themeLabel.textContent = isDark ? i18n.t('themeLight') : i18n.t('themeDark');
      }
    },

    bindToggle() {
      const toggleBtn = document.getElementById('theme-toggle');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => this.toggle());
      }
    }
  };

  // ==========================================================================
  // 3. Application State
  // ==========================================================================
  const State = {
    STORAGE_KEY: 'pd_group_generator_v2',

    membersText: '',
    mode: 'by_groups', // 'by_groups' | 'by_size'
    groupCount: 4,
    groupSize: 4,
    namingScheme: 'numbers',
    autoRoles: false,
    preservePinned: true,
    groups: [],
    unassigned: [],
    searchQuery: '',
    draggedMemberId: null,
    dragSourceGroupId: null,

    init() {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        try {
          const data = JSON.parse(saved);
          this.membersText = typeof data.membersText === 'string' ? data.membersText.slice(0, 65535) : '';
          this.mode = data.mode === 'by_size' ? 'by_size' : 'by_groups';
          this.groupCount = Math.max(2, Math.min(50, Number(data.groupCount) || 4));
          this.groupSize = Math.max(2, Math.min(50, Number(data.groupSize) || 4));
          this.namingScheme = 'numbers';
          this.autoRoles = Boolean(data.autoRoles);
          this.preservePinned = data.preservePinned !== false;
          this.groups = sanitizeGroups(data.groups);
          this.unassigned = sanitizeMembers(data.unassigned, 'unassigned');
        } catch (e) {
          console.warn('Could not load saved group state', e);
          localStorage.removeItem(this.STORAGE_KEY);
        }
      }
      this.namingScheme = 'numbers';
      if (!this.membersText && window.GroupPresets) {
        this.membersText = GroupPresets.SAMPLES.vn.slice(0, 16).join('\n');
      }
    },

    save() {
      const data = {
        membersText: this.membersText,
        mode: this.mode,
        groupCount: this.groupCount,
        groupSize: this.groupSize,
        namingScheme: this.namingScheme,
        autoRoles: this.autoRoles,
        preservePinned: this.preservePinned,
        groups: this.groups,
        unassigned: this.unassigned
      };
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
      } catch (error) {
        console.warn('Could not save group state', error);
      }
    }
  };

  function safeId(value, fallback) {
    const id = typeof value === 'string' ? value.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80) : '';
    return id || fallback;
  }

  function safeColor(value, fallback = '#6366f1') {
    return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
  }

  function sanitizeMembers(value, prefix) {
    if (!Array.isArray(value)) return [];
    return value.slice(0, 500).map((member, index) => {
      if (!member || typeof member !== 'object') return null;
      const name = typeof member.name === 'string' ? member.name.trim().slice(0, 120) : '';
      if (!name) return null;
      return {
        id: safeId(member.id, `${prefix}-member-${index}`),
        name,
        isPinned: Boolean(member.isPinned),
        role: typeof member.role === 'string' ? member.role.slice(0, 80) : ''
      };
    }).filter(Boolean);
  }

  function sanitizeGroups(value) {
    if (!Array.isArray(value)) return [];
    return value.slice(0, 50).map((group, index) => {
      if (!group || typeof group !== 'object') return null;
      const id = safeId(group.id, `group-restored-${index}`);
      return {
        id,
        title: typeof group.title === 'string' ? group.title.slice(0, 100) : `Nhóm ${index + 1}`,
        color: safeColor(group.color),
        members: sanitizeMembers(group.members, id)
      };
    }).filter(Boolean);
  }

  // ==========================================================================
  // 4. Grouping & Member Operations
  // ==========================================================================
  function syncLiveStepper() {
    const stepperInput = document.getElementById('stepper-input');
    if (stepperInput) {
      let val = Number(stepperInput.value) || 4;
      val = Math.max(2, Math.min(50, val));
      if (State.mode === 'by_groups') State.groupCount = val;
      else State.groupSize = val;
    }
  }

  function generateGroups() {
    syncLiveStepper();
    const names = GroupEngine.parseNames(State.membersText);
    const lang = window.i18n ? i18n.getLang() : 'vi';

    if (names.length < 2) {
      Toast.show(i18n.t('toastEmptyInput'), 'warning');
      return;
    }

    const result = GroupEngine.generateGroups(names, {
      mode: State.mode,
      groupCount: State.groupCount,
      groupSize: State.groupSize,
      namingScheme: State.namingScheme,
      autoRoles: State.autoRoles,
      preservePinned: State.preservePinned,
      lang: lang
    }, State.groups);

    if (result.success) {
      State.groups = result.groups;
      State.unassigned = result.unassigned;
      State.save();

      if (window.SoundEngine) {
        SoundEngine.playShuffle();
        setTimeout(() => SoundEngine.playSuccess(), 250);
      }

      renderGroups();
      Toast.show(i18n.t('toastGenerated', { count: State.groups.length }), 'success');
    }
  }

  function reshuffleRemaining() {
    syncLiveStepper();
    const names = GroupEngine.parseNames(State.membersText);
    
    let targetNumGroups = State.mode === 'by_groups' 
      ? State.groupCount 
      : Math.max(2, Math.ceil(names.length / Math.max(2, State.groupSize)));
    targetNumGroups = Math.max(2, Math.min(targetNumGroups, names.length || 2));

    // If groups were empty or group count changed, do a full generation
    if (!State.groups || State.groups.length === 0 || State.groups.length !== targetNumGroups) {
      generateGroups();
      return;
    }

    const lang = window.i18n ? i18n.getLang() : 'vi';
    const result = GroupEngine.reshuffleRemaining(State.groups, State.unassigned, {
      autoRoles: State.autoRoles,
      lang: lang
    });

    State.groups = result.groups;
    State.unassigned = result.unassigned;
    State.save();

    if (window.SoundEngine) SoundEngine.playShuffle();
    renderGroups();
    Toast.show(i18n.t('toastReshuffled'), 'info');
  }

  function distributeUnassigned() {
    if (State.unassigned.length === 0 || State.groups.length === 0) return;

    const result = GroupEngine.distributeUnassigned(State.groups, State.unassigned);
    State.groups = result.groups;
    State.unassigned = result.unassigned;
    State.save();

    if (window.SoundEngine) SoundEngine.playDrop();
    renderGroups();
    Toast.show(i18n.t('toastReshuffled'), 'success');
  }

  function togglePin(memberId) {
    let found = false;
    let isNowPinned = false;

    State.groups.forEach(g => {
      g.members.forEach(m => {
        if (m.id === memberId) {
          m.isPinned = !m.isPinned;
          isNowPinned = m.isPinned;
          found = true;
        }
      });
    });

    if (!found) {
      State.unassigned.forEach(m => {
        if (m.id === memberId) {
          m.isPinned = !m.isPinned;
          isNowPinned = m.isPinned;
          found = true;
        }
      });
    }

    if (found) {
      State.save();
      if (window.SoundEngine) {
        if (isNowPinned) SoundEngine.playPin();
        else SoundEngine.playUnpin();
      }
      renderGroups();
    }
  }

  function moveMember(memberId, sourceGroupId, targetGroupId) {
    if (sourceGroupId === targetGroupId) return;

    let member = null;

    if (sourceGroupId === 'unassigned') {
      const idx = State.unassigned.findIndex(m => m.id === memberId);
      if (idx !== -1) member = State.unassigned.splice(idx, 1)[0];
    } else {
      const srcGroup = State.groups.find(g => g.id === sourceGroupId);
      if (srcGroup) {
        const idx = srcGroup.members.findIndex(m => m.id === memberId);
        if (idx !== -1) member = srcGroup.members.splice(idx, 1)[0];
      }
    }

    if (!member) return;

    if (targetGroupId === 'unassigned') {
      State.unassigned.push(member);
    } else {
      const tgtGroup = State.groups.find(g => g.id === targetGroupId);
      if (tgtGroup) tgtGroup.members.push(member);
    }

    State.save();
    if (window.SoundEngine) SoundEngine.playDrop();
    renderGroups();
  }

  function moveMemberToNext(memberId, currentGroupId) {
    const currentIdx = State.groups.findIndex(g => g.id === currentGroupId);
    if (currentIdx === -1 || State.groups.length < 2) return;

    const nextIdx = (currentIdx + 1) % State.groups.length;
    const nextGroupId = State.groups[nextIdx].id;
    moveMember(memberId, currentGroupId, nextGroupId);
  }

  function unpinAll() {
    let unpinnedCount = 0;
    State.groups.forEach(g => {
      g.members.forEach(m => {
        if (m.isPinned) {
          m.isPinned = false;
          unpinnedCount++;
        }
      });
    });
    State.unassigned.forEach(m => {
      if (m.isPinned) {
        m.isPinned = false;
        unpinnedCount++;
      }
    });

    if (unpinnedCount > 0) {
      State.save();
      if (window.SoundEngine) SoundEngine.playUnpin();
      renderGroups();
      Toast.show(i18n.t('toastUnpinnedAll'), 'info');
    }
  }

  function assignRoles() {
    if (State.groups.length === 0) return;
    const lang = window.i18n ? i18n.getLang() : 'vi';
    GroupEngine.assignRoles(State.groups, lang);
    State.save();
    if (window.SoundEngine) SoundEngine.playPin();
    renderGroups();
    Toast.show(i18n.t('toastRolesAssigned'), 'success');
  }

  // ==========================================================================
  // 5. Drag and Drop Handlers
  // ==========================================================================
  function handleDragStart(e) {
    const item = e.target.closest('.member-item');
    if (!item) return;

    State.draggedMemberId = item.getAttribute('data-member-id');
    State.dragSourceGroupId = item.getAttribute('data-group-id');

    item.classList.add('is-dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', State.draggedMemberId);
  }

  function handleDragEnd(e) {
    const item = e.target.closest('.member-item');
    if (item) item.classList.remove('is-dragging');

    document.querySelectorAll('.group-members-list, #unassigned-list').forEach(el => {
      el.classList.remove('drag-over');
    });

    State.draggedMemberId = null;
    State.dragSourceGroupId = null;
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    const container = e.currentTarget;
    if (container) container.classList.add('drag-over');
  }

  function handleDragLeave(e) {
    const container = e.currentTarget;
    if (container && !container.contains(e.relatedTarget)) {
      container.classList.remove('drag-over');
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    const container = e.currentTarget;
    if (container) container.classList.remove('drag-over');

    const memberId = State.draggedMemberId || e.dataTransfer.getData('text/plain');
    const sourceGroupId = State.dragSourceGroupId;
    const targetGroupId = container.getAttribute('data-group-id');

    if (memberId && sourceGroupId && targetGroupId) {
      moveMember(memberId, sourceGroupId, targetGroupId);
    }
  }

  // ==========================================================================
  // 6. UI Rendering & Counters
  // ==========================================================================
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function updateInputCounters() {
    const names = GroupEngine.parseNames(State.membersText);
    const countBadge = document.getElementById('member-count-badge');

    if (countBadge && window.i18n) {
      countBadge.textContent = `${names.length} ${i18n.t('memberCountBadge')}`;
    }

    const estEl = document.getElementById('est-distribution');
    if (estEl && names.length > 0 && window.i18n) {
      let numG = State.mode === 'by_groups' ? State.groupCount : Math.max(2, Math.ceil(names.length / State.groupSize));
      numG = Math.max(2, numG);
      const minPerG = Math.floor(names.length / numG);
      const maxPerG = Math.ceil(names.length / numG);
      estEl.textContent = i18n.t('estDistribution', { min: minPerG, max: maxPerG });
    }
  }

  function renderGroups() {
    const grid = document.getElementById('groups-grid');
    const emptyState = document.getElementById('board-empty');
    const summaryEl = document.getElementById('board-summary');
    const presGrid = document.getElementById('pres-groups-grid');

    if (!grid) return;

    const totalMembers = State.groups.reduce((acc, g) => acc + g.members.length, 0);

    if (summaryEl && window.i18n) {
      summaryEl.textContent = `${State.groups.length} ${i18n.t('summaryGroups')} • ${totalMembers} ${i18n.t('summaryMembers')}`;
    }

    if (State.groups.length === 0) {
      grid.style.display = 'none';
      if (emptyState) emptyState.style.display = 'flex';
      renderUnassigned();
      updateInputCounters();
      return;
    }

    grid.style.display = 'grid';
    if (emptyState) emptyState.style.display = 'none';

    const q = (State.searchQuery || '').trim().toLowerCase();

    const html = State.groups.map(group => {
      const filteredMembers = group.members.filter(m => {
        if (!q) return true;
        return m.name.toLowerCase().includes(q) || (m.role && m.role.toLowerCase().includes(q));
      });

      const ICON_PINNED = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" stroke-width="2.5"></path></svg>`;
      const ICON_UNPINNED = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>`;

      const memberItemsHtml = filteredMembers.map(m => `
        <div class="member-item ${m.isPinned ? 'is-pinned' : ''}" 
             draggable="true" 
             data-member-id="${m.id}" 
             data-group-id="${group.id}">
          <span class="member-drag-handle" title="Kéo để di chuyển">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="9" cy="5" r="1"></circle><circle cx="9" cy="12" r="1"></circle><circle cx="9" cy="19" r="1"></circle><circle cx="15" cy="5" r="1"></circle><circle cx="15" cy="12" r="1"></circle><circle cx="15" cy="19" r="1"></circle></svg>
          </span>
          <span class="member-avatar" style="background:${group.color}20; color:${group.color};">
            ${escapeHtml(m.name.charAt(0).toUpperCase())}
          </span>
          <span class="member-name" title="${escapeHtml(m.name)}">${escapeHtml(m.name)}</span>
          ${m.role ? `<span class="member-role-tag">${escapeHtml(m.role)}</span>` : ''}
          <div class="member-actions">
            <button type="button" class="btn-icon-mini ${m.isPinned ? 'pinned' : ''}" 
                    data-action="pin" data-member-id="${m.id}" 
                    title="${m.isPinned ? i18n.t('unpinTooltip') : i18n.t('pinTooltip')}">
              ${m.isPinned ? ICON_PINNED : ICON_UNPINNED}
            </button>
            <button type="button" class="btn-icon-mini" 
                    data-action="move-next" data-member-id="${m.id}" data-group-id="${group.id}" 
                    title="${i18n.t('moveNextTooltip')}">
              ➡️
            </button>
            <button type="button" class="btn-icon-mini" 
                    data-action="remove" data-member-id="${m.id}" data-group-id="${group.id}" 
                    title="${i18n.t('removeTooltip')}">
              ✕
            </button>
          </div>
        </div>
      `).join('');

      return `
        <article class="group-card" data-group-id="${group.id}">
          <header class="group-card-header" style="border-top: 3px solid ${group.color};">
            <div class="group-title-wrap">
              <span class="group-color-dot" style="background:${group.color};"></span>
              <input type="text" class="group-title-input" value="${escapeHtml(group.title)}" 
                     title="Bấm để đổi tên nhóm"
                     data-group-id="${group.id}" />
              <span class="group-title-edit-hint" title="Bấm để đổi tên">✏️</span>
            </div>
            <span class="group-badge-count" style="background:${group.color}20; color:${group.color}; border-color:${group.color}40;">
              ${group.members.length}
            </span>
          </header>
          <div class="group-members-list" data-group-id="${group.id}">
            ${memberItemsHtml || `<div class="drop-placeholder">${i18n.t('dropPlaceholder')}</div>`}
          </div>
        </article>
      `;
    }).join('');

    grid.innerHTML = html;
    if (presGrid) presGrid.innerHTML = html;

    bindGroupEvents();
    renderUnassigned();
    updateInputCounters();
  }

  function renderUnassigned() {
    const box = document.getElementById('unassigned-section');
    const list = document.getElementById('unassigned-list');
    const countBadge = document.getElementById('unassigned-count');

    if (!box || !list) return;

    if (State.unassigned.length === 0) {
      box.style.display = 'none';
      return;
    }

    box.style.display = 'block';
    if (countBadge) countBadge.textContent = State.unassigned.length;

    list.innerHTML = State.unassigned.map(m => `
      <div class="member-item" draggable="true" data-member-id="${m.id}" data-group-id="unassigned">
        <span class="member-drag-handle">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="9" cy="5" r="1"></circle><circle cx="9" cy="12" r="1"></circle><circle cx="9" cy="19" r="1"></circle><circle cx="15" cy="5" r="1"></circle><circle cx="15" cy="12" r="1"></circle><circle cx="15" cy="19" r="1"></circle></svg>
        </span>
        <span class="member-avatar" style="background:rgba(245, 158, 11, 0.2); color:#f59e0b;">?</span>
        <span class="member-name">${escapeHtml(m.name)}</span>
        <div class="member-actions">
          <button type="button" class="btn-icon-mini" data-action="delete-unassigned" data-member-id="${m.id}" title="Xóa">✕</button>
        </div>
      </div>
    `).join('');

    bindUnassignedEvents();
  }

  function bindGroupEvents() {
    document.querySelectorAll('.member-item').forEach(el => {
      el.addEventListener('dragstart', handleDragStart);
      el.addEventListener('dragend', handleDragEnd);
    });

    document.querySelectorAll('.group-members-list').forEach(el => {
      el.addEventListener('dragover', handleDragOver);
      el.addEventListener('dragleave', handleDragLeave);
      el.addEventListener('drop', handleDrop);
    });

    document.querySelectorAll('[data-action="pin"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePin(btn.getAttribute('data-member-id'));
      });
    });

    document.querySelectorAll('[data-action="move-next"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        moveMemberToNext(btn.getAttribute('data-member-id'), btn.getAttribute('data-group-id'));
      });
    });

    document.querySelectorAll('[data-action="remove"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        moveMember(btn.getAttribute('data-member-id'), btn.getAttribute('data-group-id'), 'unassigned');
      });
    });

    document.querySelectorAll('.group-title-input').forEach(input => {
      input.addEventListener('input', (e) => {
        const gId = input.getAttribute('data-group-id');
        const group = State.groups.find(g => g.id === gId);
        if (group) {
          group.title = e.target.value.trim() || group.title;
          State.save();
        }
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          input.blur();
        }
      });
    });
  }

  function bindUnassignedEvents() {
    const list = document.getElementById('unassigned-list');
    const shelf = document.getElementById('unassigned-section');
    if (!list) return;

    [list, shelf].forEach(container => {
      if (!container) return;
      container.addEventListener('dragover', handleDragOver);
      container.addEventListener('dragleave', handleDragLeave);
      container.addEventListener('drop', handleDrop);
    });

    list.querySelectorAll('.member-item').forEach(el => {
      el.addEventListener('dragstart', handleDragStart);
      el.addEventListener('dragend', handleDragEnd);
    });

    list.querySelectorAll('[data-action="delete-unassigned"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-member-id');
        State.unassigned = State.unassigned.filter(m => m.id !== id);
        State.save();
        renderUnassigned();
      });
    });
  }

  // ==========================================================================
  // 7. Event Listeners & Binding
  // ==========================================================================
  function bindUI() {
    const textarea = document.getElementById('input-names');
    const btnGenerate = document.getElementById('btn-generate');
    const btnReshuffle = document.getElementById('btn-reshuffle');
    const btnReset = document.getElementById('btn-reset');
    const btnSample = document.getElementById('btn-sample');
    const btnClear = document.getElementById('btn-clear');
    const btnDedup = document.getElementById('btn-dedup');
    const btnFormat = document.getElementById('btn-format');
    const btnUnpinAll = document.getElementById('btn-unpin-all');
    const btnAssignRoles = document.getElementById('btn-assign-roles');
    const btnDistribute = document.getElementById('btn-distribute-unassigned');
    const searchInput = document.getElementById('search-member');
    const checkAutoRoles = document.getElementById('check-auto-roles');
    const checkPreservePinned = document.getElementById('check-preserve-pinned');
    const btnSoundToggle = document.getElementById('sound-toggle');
    const langToggle = document.getElementById('lang-toggle');

    // Export Buttons
    const btnExportExcel = document.getElementById('btn-export-excel');
    const btnExportCsv = document.getElementById('btn-export-csv');
    const btnCopy = document.getElementById('btn-copy');
    const btnPrint = document.getElementById('btn-print');

    // Textarea input
    if (textarea) {
      textarea.value = State.membersText;
      textarea.addEventListener('input', (e) => {
        State.membersText = e.target.value;
        State.save();
        updateInputCounters();
      });
    }

    // Mode Pill Selector
    document.querySelectorAll('[data-mode]').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('[data-mode]').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        State.mode = pill.getAttribute('data-mode');
        updateModeUI();
        State.save();
        updateInputCounters();
        if (window.SoundEngine) SoundEngine.playClick();
      });
    });

    // Stepper buttons
    const stepperInput = document.getElementById('stepper-input');
    const btnMinus = document.getElementById('stepper-minus');
    const btnPlus = document.getElementById('stepper-plus');

    function syncStepperValue(val) {
      if (State.mode === 'by_groups') State.groupCount = val;
      else State.groupSize = val;
      State.save();
      updateInputCounters();
      if (window.SoundEngine) SoundEngine.playClick();
    }

    if (btnMinus && stepperInput) {
      btnMinus.addEventListener('click', () => {
        let val = Number(stepperInput.value) || 4;
        val = Math.max(2, val - 1);
        stepperInput.value = val;
        syncStepperValue(val);
      });
    }

    if (btnPlus && stepperInput) {
      btnPlus.addEventListener('click', () => {
        let val = Number(stepperInput.value) || 4;
        val = Math.min(50, val + 1);
        stepperInput.value = val;
        syncStepperValue(val);
      });
    }

    if (stepperInput) {
      stepperInput.addEventListener('input', (e) => {
        let val = Number(e.target.value) || 2;
        val = Math.max(2, Math.min(50, val));
        syncStepperValue(val);
      });
      stepperInput.addEventListener('change', (e) => {
        let val = Number(e.target.value) || 4;
        val = Math.max(2, Math.min(50, val));
        stepperInput.value = val;
        syncStepperValue(val);
      });
    }

    // Options checkboxes

    if (checkAutoRoles) {
      checkAutoRoles.checked = State.autoRoles;
      checkAutoRoles.addEventListener('change', (e) => {
        State.autoRoles = e.target.checked;
        State.save();
      });
    }

    if (checkPreservePinned) {
      checkPreservePinned.checked = State.preservePinned;
      checkPreservePinned.addEventListener('change', (e) => {
        State.preservePinned = e.target.checked;
        State.save();
      });
    }

    // Buttons
    if (btnGenerate) btnGenerate.addEventListener('click', generateGroups);
    if (btnReshuffle) btnReshuffle.addEventListener('click', reshuffleRemaining);
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        State.groups = [];
        State.unassigned = [];
        State.save();
        renderGroups();
        if (window.SoundEngine) SoundEngine.playClick();
      });
    }

    if (btnSample) {
      btnSample.addEventListener('click', () => {
        const lang = window.i18n ? i18n.getLang() : 'vi';
        const sampleList = lang === 'vi' ? GroupPresets.SAMPLES.vn : GroupPresets.SAMPLES.en;
        State.membersText = sampleList.join('\n');
        if (textarea) textarea.value = State.membersText;
        State.save();
        updateInputCounters();
        if (window.SoundEngine) SoundEngine.playClick();
        Toast.show(i18n.t('btnFormatToast'), 'info');
      });
    }

    if (btnClear) {
      btnClear.addEventListener('click', () => {
        State.membersText = '';
        if (textarea) textarea.value = '';
        State.save();
        updateInputCounters();
        if (window.SoundEngine) SoundEngine.playClick();
      });
    }

    if (btnDedup) {
      btnDedup.addEventListener('click', () => {
        State.membersText = GroupEngine.deduplicateNames(State.membersText);
        if (textarea) textarea.value = State.membersText;
        State.save();
        updateInputCounters();
        if (window.SoundEngine) SoundEngine.playClick();
        Toast.show(i18n.t('btnDedupToast'), 'success');
      });
    }

    if (btnFormat) {
      btnFormat.addEventListener('click', () => {
        State.membersText = GroupEngine.formatTitleCase(State.membersText);
        if (textarea) textarea.value = State.membersText;
        State.save();
        updateInputCounters();
        if (window.SoundEngine) SoundEngine.playClick();
        Toast.show(i18n.t('btnFormatToast'), 'success');
      });
    }

    if (btnUnpinAll) btnUnpinAll.addEventListener('click', unpinAll);
    if (btnAssignRoles) btnAssignRoles.addEventListener('click', assignRoles);
    if (btnDistribute) btnDistribute.addEventListener('click', distributeUnassigned);

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        State.searchQuery = e.target.value;
        renderGroups();
      });
    }

    // Sound toggle
    if (btnSoundToggle) {
      btnSoundToggle.addEventListener('click', () => {
        if (window.SoundEngine) {
          const enabled = SoundEngine.toggle();
          btnSoundToggle.textContent = enabled ? '🔊' : '🔇';
          Toast.show(enabled ? 'Đã bật âm thanh' : 'Đã tắt âm thanh', 'info');
        }
      });
    }

    // Language toggle
    if (langToggle) {
      langToggle.addEventListener('click', () => {
        if (window.i18n) {
          i18n.toggle();
          ThemeManager.updateButtonUI(localStorage.getItem('pd_group_theme') || 'dark');
          updateModeUI();
          updateInputCounters();
          renderGroups();
        }
      });
    }

    // Exports
    if (btnExportExcel) {
      btnExportExcel.addEventListener('click', () => {
        if (ExportManager.exportToExcel(State.groups)) {
          Toast.show(i18n.t('toastExportExcel'), 'success');
        } else {
          Toast.show(i18n.t('toastEmptyInput'), 'warning');
        }
      });
    }

    if (btnExportCsv) {
      btnExportCsv.addEventListener('click', () => {
        if (ExportManager.exportToCsv(State.groups)) {
          Toast.show(i18n.t('toastExportCsv'), 'success');
        } else {
          Toast.show(i18n.t('toastEmptyInput'), 'warning');
        }
      });
    }

    if (btnCopy) {
      btnCopy.addEventListener('click', async () => {
        const ok = await ExportManager.copyToClipboard(State.groups);
        if (ok) Toast.show(i18n.t('toastCopied'), 'success');
        else Toast.show(i18n.t('toastEmptyInput'), 'warning');
      });
    }

    if (btnPrint) {
      btnPrint.addEventListener('click', () => window.print());
    }

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      if (e.code === 'Space' || e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        if (State.groups.length === 0) generateGroups();
        else reshuffleRemaining();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        if (window.PresentationMode) PresentationMode.toggle();
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        ThemeManager.toggle();
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        if (window.i18n) {
          i18n.toggle();
          renderGroups();
        }
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        reshuffleRemaining();
      } else if (e.key === 'Escape') {
        if (window.PresentationMode) PresentationMode.exit();
      }
    });
  }

  function updateModeUI() {
    const stepperLabel = document.getElementById('stepper-label');
    const stepperInput = document.getElementById('stepper-input');
    const stepperHint = document.getElementById('stepper-hint');

    document.querySelectorAll('[data-mode]').forEach(p => {
      if (p.getAttribute('data-mode') === State.mode) p.classList.add('active');
      else p.classList.remove('active');
    });

    if (State.mode === 'by_groups') {
      if (stepperLabel && window.i18n) stepperLabel.textContent = i18n.t('lblNumGroups');
      if (stepperInput) stepperInput.value = State.groupCount;
      if (stepperHint && window.i18n) stepperHint.textContent = i18n.t('groupCountHint');
    } else {
      if (stepperLabel && window.i18n) stepperLabel.textContent = i18n.t('lblGroupSize');
      if (stepperInput) stepperInput.value = State.groupSize;
      if (stepperHint && window.i18n) stepperHint.textContent = i18n.t('groupSizeHint');
    }
  }

  // ==========================================================================
  // 8. Bootstrap
  // ==========================================================================
  function init() {
    ThemeManager.init();
    if (window.i18n) i18n.init();
    if (window.SoundEngine) SoundEngine.init();

    State.init();
    bindUI();
    updateModeUI();
    updateInputCounters();
    renderGroups();

    if (window.PresentationMode) {
      PresentationMode.init({
        onReshuffle: () => reshuffleRemaining()
      });
    }
  }

  window.App = {
    init,
    generateGroups,
    reshuffleRemaining,
    renderGroups,
    State,
    Toast
  };

  document.addEventListener('DOMContentLoaded', init);
})(window, document);
