/**
 * Group Generator Pro - Bilingual i18n System (i18n.js)
 * Full Vietnamese & English localization dictionary for phongdang.io.vn
 */

(function (window) {
  'use strict';

  const DICTIONARY = {
    vi: {
      // Header & Navigation
      brandTitle: 'Group Generator Pro',
      brandSub: 'Chia nhóm ngẫu nhiên & Quản lý lớp học',
      langBtnTitle: 'Chuyển sang Tiếng Anh (EN)',
      themeBtnTitle: 'Chuyển chế độ Sáng / Tối',
      themeLight: 'Sáng',
      themeDark: 'Tối',
      fullscreenBtnTitle: 'Toàn màn hình / Trình chiếu (F)',
      soundBtnTitle: 'Bật / Tắt âm thanh',

      // Hero
      badgeQuick: '✨ Chia Nhóm Nhanh',
      badgePin: '📌 Ghim Vị Trí',
      badgeDnD: '🖐️ Kéo Thả Trực Quan',
      badgeExport: '📊 Xuất Excel / CSV',
      heroTitle: 'Group Generator Pro',
      heroSub: 'Chia nhóm ngẫu nhiên, cân bằng số lượng, ghim thành viên và trình chiếu lớp học chuyên nghiệp.',
      btnTrySample: 'Dùng thử dữ liệu mẫu',

      // Sidebar / Input Panel
      panelInputTitle: 'Danh Sách Thành Viên',
      panelInputSub: 'Nhập hoặc dán tên, mỗi dòng 1 người',
      memberCountBadge: 'thành viên',
      pinnedCountBadge: 'đã ghim',
      inputPlaceholder: 'Nhập danh sách thành viên tại đây...\nVí dụ:\nNguyễn Văn An\nTrần Thị Bình\nLê Hoàng Cường\nPhạm Mai Dung',
      
      // Sample presets
      sampleVnClass: '🇻🇳 Lớp học Việt Nam (24 bạn)',
      sampleEnClass: '🇬🇧 Lớp tiếng Anh (20 bạn)',
      sampleAgileTeam: '💼 Nhóm dự án Agile (16 người)',
      sampleNumbers: '🎲 Dãy số thứ tự (1 - 30)',

      btnSample: 'Mẫu',
      btnClear: 'Xóa',
      btnDedup: 'Lọc trùng',
      btnFormat: 'Chuẩn hóa',
      btnDedupToast: 'Đã loại bỏ các dòng trùng và khoảng trắng thừa!',
      btnFormatToast: 'Đã chuẩn hóa viết hoa chữ cái đầu!',

      // Grouping Mode
      modeTitle: 'Chế độ phân chia:',
      modeByGroups: 'Theo số nhóm',
      modeBySize: 'Theo số người / nhóm',
      lblNumGroups: 'Số lượng nhóm cần tạo',
      lblGroupSize: 'Số người trong mỗi nhóm',
      groupCountHint: 'Từ 2 đến 50 nhóm',
      groupSizeHint: 'Từ 2 đến 30 người / nhóm',
      estDistribution: 'Ước tính: Mỗi nhóm có khoảng {min} - {max} thành viên.',

      // Advanced Options
      optSectionTitle: 'Tùy chọn nâng cao',
      optNamingScheme: 'Quy tắc đặt tên nhóm',
      nameSchemeNumbers: 'Số thứ tự (Nhóm 1, Nhóm 2...)',
      nameSchemeLetters: 'Bảng chữ cái (Team A, Team B...)',
      nameSchemeColors: 'Màu sắc (Đỏ, Xanh, Vàng...)',
      nameSchemeMascots: 'Linh vật (Đại Bàng, Hổ, Rồng...)',
      nameSchemePlanets: 'Hành tinh (Sao Hỏa, Sao Kim...)',
      optAutoRoles: 'Tự động chỉ định Trưởng nhóm & Thư ký',
      optPreservePinned: 'Giữ nguyên vị trí các thành viên đã ghim',

      // Action Buttons
      btnGenerate: 'CHIA NHÓM NGAY',
      btnGenerating: 'ĐANG CHIA NHÓM...',
      btnReshuffle: 'Chia Lại (Reshuffle)',
      btnReset: 'Làm Mới Tất Cả',
      btnExportExcel: 'Xuất Excel (.xlsx)',
      btnExportCsv: 'Xuất CSV',
      btnCopyText: 'Sao chép văn bản',
      btnPrint: 'In kết quả',

      // Unassigned Pool
      unassignedTitle: 'Chưa Xếp Chỗ (Pool)',
      unassignedHint: 'Kéo thả vào nhóm hoặc bấm xếp nốt',
      btnDistributeUnassigned: 'Xếp nốt ngẫu nhiên',

      // Board Panel
      boardTitle: 'Kết Quả Phân Nhóm',
      summaryGroups: 'nhóm',
      summaryMembers: 'thành viên',
      searchPlaceholder: 'Tìm kiếm tên thành viên...',
      btnUnpinAll: 'Bỏ ghim tất cả',
      btnAssignRoles: 'Gán vai trò',
      btnPresentation: 'Trình Chiếu',
      emptyTitle: 'Sẵn sàng để chia nhóm?',
      emptyDesc: 'Nhập danh sách học sinh bên trái hoặc chọn Dữ liệu mẫu, sau đó bấm “Chia nhóm ngay”.',
      dropPlaceholder: 'Thả thành viên vào đây...',

      // Member Card
      pinTooltip: 'Ghim vào nhóm này (không bị đổi khi chia lại)',
      unpinTooltip: 'Bỏ ghim thành viên',
      moveNextTooltip: 'Chuyển sang nhóm kế tiếp',
      removeTooltip: 'Đưa về danh sách chưa xếp chỗ',
      roleLeader: 'Trưởng nhóm',
      roleSecretary: 'Thư ký',
      rolePresenter: 'Thuyết trình',
      roleTimekeeper: 'Quản lý giờ',

      // Presentation Mode
      presTitle: 'KẾT QUẢ CHIA NHÓM LỚP HỌC',
      presExit: 'Thoát Trình Chiếu (Esc)',
      presReshuffle: 'Chia lại (Space)',

      // Toasts & Alerts
      toastEmptyInput: 'Vui lòng nhập ít nhất 2 thành viên để chia nhóm!',
      toastGenerated: 'Đã chia thành công {count} nhóm cân bằng!',
      toastReshuffled: 'Đã xáo trộn và chia lại nhóm!',
      toastUnpinnedAll: 'Đã bỏ ghim tất cả thành viên!',
      toastRolesAssigned: 'Đã phân công vai trò ngẫu nhiên cho từng nhóm!',
      toastCopied: 'Đã sao chép danh sách nhóm vào bộ nhớ tạm!',
      toastExportExcel: 'Đã xuất file Excel thành công!',
      toastExportCsv: 'Đã xuất file CSV thành công!',

      // Footer
      footerCopy: 'Một công cụ thuộc hệ sinh thái',
      footerHome: '🌐 phongdang.io.vn',
      footerGitHub: '💻 GitHub',
      footerDomain: 'Phong Đặng',
      footerRights: 'Bản quyền © 2026. Thiết kế chuẩn cho lớp học & giáo dục.'
    },

    en: {
      // Header & Navigation
      brandTitle: 'Group Generator Pro',
      brandSub: 'Random Group Maker & Classroom Manager',
      langBtnTitle: 'Switch to Vietnamese (VI)',
      themeBtnTitle: 'Toggle Light / Dark theme',
      themeLight: 'Light',
      themeDark: 'Dark',
      fullscreenBtnTitle: 'Presentation / Fullscreen (F)',
      soundBtnTitle: 'Toggle Sound Effects',

      // Hero
      badgeQuick: '✨ Fast Grouping',
      badgePin: '📌 Pin Members',
      badgeDnD: '🖐️ Interactive Drag & Drop',
      badgeExport: '📊 Export Excel / CSV',
      heroTitle: 'Group Generator Pro',
      heroSub: 'Generate balanced random teams, pin key members, drag & drop easily and present live on classroom projectors.',
      btnTrySample: 'Load Sample Data',

      // Sidebar / Input Panel
      panelInputTitle: 'Member List',
      panelInputSub: 'Type or paste names, one person per line',
      memberCountBadge: 'members',
      pinnedCountBadge: 'pinned',
      inputPlaceholder: 'Enter member names here...\nFor example:\nAlice Johnson\nBob Smith\nCharlie Brown\nDiana Prince',
      
      // Sample presets
      sampleVnClass: '🇻🇳 Vietnamese Classroom (24 students)',
      sampleEnClass: '🇬🇧 English Classroom (20 students)',
      sampleAgileTeam: '💼 Agile Scrum Team (16 people)',
      sampleNumbers: '🎲 Sequential Numbers (1 - 30)',

      btnSample: 'Sample',
      btnClear: 'Clear',
      btnDedup: 'Deduplicate',
      btnFormat: 'Clean Names',
      btnDedupToast: 'Removed duplicate lines and extra whitespace!',
      btnFormatToast: 'Normalized names with Title Case!',

      // Grouping Mode
      modeTitle: 'Grouping Mode:',
      modeByGroups: 'By Number of Groups',
      modeBySize: 'By Members per Group',
      lblNumGroups: 'Total Groups to Create',
      lblGroupSize: 'Members per Group',
      groupCountHint: 'From 2 to 50 groups',
      groupSizeHint: 'From 2 to 30 people / group',
      estDistribution: 'Estimate: Each group will have ~{min} - {max} members.',

      // Advanced Options
      optSectionTitle: 'Advanced Options',
      optNamingScheme: 'Group Naming Scheme',
      nameSchemeNumbers: 'Numbers (Group 1, Group 2...)',
      nameSchemeLetters: 'Letters (Team A, Team B...)',
      nameSchemeColors: 'Colors (Red, Blue, Gold...)',
      nameSchemeMascots: 'Mascots (Eagles, Tigers, Dragons...)',
      nameSchemePlanets: 'Planets (Mars, Venus, Jupiter...)',
      optAutoRoles: 'Automatically assign Leader & Secretary',
      optPreservePinned: 'Keep pinned members in their current groups',

      // Action Buttons
      btnGenerate: 'GENERATE GROUPS',
      btnGenerating: 'GENERATING...',
      btnReshuffle: 'Reshuffle Groups',
      btnReset: 'Reset All',
      btnExportExcel: 'Export Excel (.xlsx)',
      btnExportCsv: 'Export CSV',
      btnCopyText: 'Copy to Clipboard',
      btnPrint: 'Print Roster',

      // Unassigned Pool
      unassignedTitle: 'Unassigned Pool',
      unassignedHint: 'Drag to a group or click distribute',
      btnDistributeUnassigned: 'Distribute Remaining',

      // Board Panel
      boardTitle: 'Generated Groups',
      summaryGroups: 'groups',
      summaryMembers: 'members',
      searchPlaceholder: 'Search member name...',
      btnUnpinAll: 'Unpin All',
      btnAssignRoles: 'Assign Roles',
      btnPresentation: 'Present',
      emptyTitle: 'Ready to create groups?',
      emptyDesc: 'Enter your member list on the left or use Sample Data, then click “Generate Groups”.',
      dropPlaceholder: 'Drop members here...',

      // Member Card
      pinTooltip: 'Pin to this group (locks position during reshuffle)',
      unpinTooltip: 'Unpin member',
      moveNextTooltip: 'Move to next group',
      removeTooltip: 'Move to unassigned pool',
      roleLeader: 'Leader',
      roleSecretary: 'Secretary',
      rolePresenter: 'Presenter',
      roleTimekeeper: 'Timekeeper',

      // Presentation Mode
      presTitle: 'CLASSROOM GROUP ASSIGNMENTS',
      presExit: 'Exit Presentation (Esc)',
      presReshuffle: 'Reshuffle (Space)',

      // Toasts & Alerts
      toastEmptyInput: 'Please enter at least 2 members to generate groups!',
      toastGenerated: 'Successfully generated {count} balanced groups!',
      toastReshuffled: 'Reshuffled remaining members!',
      toastUnpinnedAll: 'Unpinned all members!',
      toastRolesAssigned: 'Randomly assigned team roles!',
      toastCopied: 'Copied group rosters to clipboard!',
      toastExportExcel: 'Excel file exported successfully!',
      toastExportCsv: 'CSV file exported successfully!',

      // Footer
      footerCopy: 'A tool in the ecosystem of',
      footerHome: '🌐 phongdang.io.vn',
      footerGitHub: '💻 GitHub',
      footerDomain: 'Phong Đặng',
      footerRights: 'Copyright © 2026. Designed for classrooms & education.'
    }
  };

  let currentLang = 'vi';

  function init() {
    const saved = localStorage.getItem('pd_group_lang');
    if (saved && (saved === 'vi' || saved === 'en')) {
      currentLang = saved;
    } else {
      currentLang = 'vi';
    }
    apply();
  }

  function setLanguage(lang) {
    if (lang !== 'vi' && lang !== 'en') return;
    currentLang = lang;
    localStorage.setItem('pd_group_lang', lang);
    apply();
  }

  function toggle() {
    setLanguage(currentLang === 'vi' ? 'en' : 'vi');
  }

  function t(key, params = {}) {
    let str = (DICTIONARY[currentLang] && DICTIONARY[currentLang][key]) ||
              (DICTIONARY.vi && DICTIONARY.vi[key]) ||
              key;
    for (const [k, v] of Object.entries(params)) {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    }
    return str;
  }

  function apply() {
    document.documentElement.lang = currentLang;

    // Update data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = t(key);
      }
    });

    // Update data-i18n-title
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key) {
        el.setAttribute('title', t(key));
      }
    });

    // Update data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.setAttribute('placeholder', t(key));
      }
    });

    // Update Header Lang Button UI
    const langLabel = document.getElementById('lang-label');
    const langToggle = document.getElementById('lang-toggle');
    if (langLabel) langLabel.textContent = currentLang.toUpperCase();
    if (langToggle) langToggle.setAttribute('title', t('langBtnTitle'));

    // Trigger custom event for dynamic components
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: currentLang } }));
  }

  const i18n = {
    init,
    t,
    getLang: () => currentLang,
    setLanguage,
    toggle,
    apply
  };

  window.i18n = i18n;
})(window);
