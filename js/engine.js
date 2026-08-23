/**
 * Group Generator Pro - Core Grouping Engine & Algorithms (engine.js)
 * Balanced distribution, round-robin, pinning & role assignment.
 */
(function (window) {
  'use strict';

  const MAX_MEMBERS = 500;
  const MAX_NAME_LENGTH = 120;

  function parseNames(text) {
    if (!text) return [];
    return text
      .split('\n')
      .map(name => name.trim().slice(0, MAX_NAME_LENGTH))
      .filter(name => name.length > 0)
      .slice(0, MAX_MEMBERS);
  }

  function deduplicateNames(text) {
    const raw = parseNames(text);
    const seen = new Set();
    const result = [];
    raw.forEach(name => {
      const clean = name.replace(/\s+/g, ' ');
      if (!seen.has(clean.toLowerCase())) {
        seen.add(clean.toLowerCase());
        result.push(clean);
      }
    });
    return result.join('\n');
  }

  function formatTitleCase(text) {
    const lines = parseNames(text);
    const formatted = lines.map(line => {
      return line
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    });
    return formatted.join('\n');
  }

  function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function assignRoles(groups, lang = 'vi') {
    const roles = lang === 'vi'
      ? ['Trưởng nhóm', 'Thư ký', 'Thuyết trình', 'Quản lý giờ']
      : ['Leader', 'Secretary', 'Presenter', 'Timekeeper'];

    groups.forEach(g => {
      if (g.members.length > 0) {
        g.members[0].role = roles[0];
      }
      if (g.members.length > 1) {
        g.members[1].role = roles[1];
      }
    });
  }

  function generateGroups(names, options = {}, existingGroups = []) {
    const {
      mode = 'by_groups',
      groupCount = 4,
      groupSize = 4,
      namingScheme = 'numbers',
      autoRoles = false,
      preservePinned = true,
      lang = 'vi'
    } = options;

    if (!names || names.length < 2) {
      return { success: false, reason: 'empty_input', groups: [], unassigned: [] };
    }

    // Determine target group count
    let numGroups = groupCount;
    if (mode === 'by_size') {
      const size = Math.max(2, groupSize);
      numGroups = Math.max(2, Math.ceil(names.length / size));
    }
    numGroups = Math.max(2, Math.min(50, numGroups));
    numGroups = Math.min(numGroups, names.length);

    // Preserve pinned members if enabled
    const pinnedInGroups = [];
    const pinnedNamesSet = new Set();

    if (preservePinned && existingGroups && existingGroups.length > 0) {
      existingGroups.forEach((g, gIdx) => {
        g.members.forEach(m => {
          if (m.isPinned && names.includes(m.name)) {
            pinnedInGroups.push({
              id: m.id,
              name: m.name,
              isPinned: true,
              role: m.role || '',
              targetGroupIndex: gIdx < numGroups ? gIdx : null
            });
            pinnedNamesSet.add(m.name);
          }
        });
      });
    }

    // Unpinned names to distribute
    const unpinnedNames = names.filter(n => !pinnedNamesSet.has(n));
    const shuffled = shuffleArray(unpinnedNames);

    const palettes = window.GroupPresets ? window.GroupPresets.GROUP_PALETTES : [
      '#6366f1', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#ef4444'
    ];

    // Initialize new groups
    const newGroups = Array.from({ length: numGroups }, (_, i) => ({
      id: `group-${Date.now()}-${i + 1}`,
      title: window.GroupPresets ? window.GroupPresets.getGroupName(i, namingScheme, lang) : `Nhóm ${i + 1}`,
      color: palettes[i % palettes.length],
      members: []
    }));

    // Place pinned members
    const overflowPinned = [];
    pinnedInGroups.forEach(m => {
      if (m.targetGroupIndex !== null && m.targetGroupIndex < numGroups) {
        newGroups[m.targetGroupIndex].members.push({
          id: m.id,
          name: m.name,
          isPinned: true,
          role: m.role
        });
      } else {
        overflowPinned.push(m);
      }
    });

    // Merge overflow pinned back into unpinned pool
    const allRemaining = [
      ...overflowPinned.map(m => ({ id: m.id, name: m.name, isPinned: false, role: '' })),
      ...shuffled.map((name, i) => ({ id: `mem-${Date.now()}-${i}`, name, isPinned: false, role: '' }))
    ];

    // Balanced round-robin distribution into the group currently with the fewest members
    allRemaining.forEach(member => {
      let minGroup = newGroups[0];
      for (let i = 1; i < newGroups.length; i++) {
        if (newGroups[i].members.length < minGroup.members.length) {
          minGroup = newGroups[i];
        }
      }
      minGroup.members.push(member);
    });

    // Auto assign roles if enabled
    if (autoRoles) {
      assignRoles(newGroups, lang);
    }

    return {
      success: true,
      groups: newGroups,
      unassigned: []
    };
  }

  function reshuffleRemaining(groups, unassigned = [], options = {}) {
    if (!groups || groups.length === 0) return { groups: [], unassigned: [] };

    const { autoRoles = false, lang = 'vi' } = options;
    const allMembers = [];

    // Collect all unpinned members from groups
    groups.forEach(g => {
      const remainingInGroup = [];
      g.members.forEach(m => {
        if (m.isPinned) {
          remainingInGroup.push(m);
        } else {
          allMembers.push(m);
        }
      });
      g.members = remainingInGroup;
    });

    // Also collect unassigned members
    unassigned.forEach(m => {
      if (!m.isPinned) allMembers.push(m);
    });

    // Shuffle all free members
    const shuffled = shuffleArray(allMembers);

    // Distribute evenly
    shuffled.forEach(member => {
      let minGroup = groups[0];
      for (let i = 1; i < groups.length; i++) {
        if (groups[i].members.length < minGroup.members.length) {
          minGroup = groups[i];
        }
      }
      minGroup.members.push(member);
    });

    if (autoRoles) {
      assignRoles(groups, lang);
    }

    return {
      groups,
      unassigned: []
    };
  }

  function distributeUnassigned(groups, unassigned) {
    if (!unassigned || unassigned.length === 0 || !groups || groups.length === 0) {
      return { groups, unassigned };
    }

    const remaining = [...unassigned];
    remaining.forEach(member => {
      let minGroup = groups[0];
      for (let i = 1; i < groups.length; i++) {
        if (groups[i].members.length < minGroup.members.length) {
          minGroup = groups[i];
        }
      }
      minGroup.members.push(member);
    });

    return {
      groups,
      unassigned: []
    };
  }

  window.GroupEngine = {
    parseNames,
    deduplicateNames,
    formatTitleCase,
    shuffleArray,
    assignRoles,
    generateGroups,
    reshuffleRemaining,
    distributeUnassigned
  };
})(window);
