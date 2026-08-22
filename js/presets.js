/**
 * Group Generator Pro - Preset Data & Color Palettes (presets.js)
 */
(function (window) {
  'use strict';

  const SAMPLES = {
    vn: [
      'Nguyễn Văn An', 'Trần Thị Bình', 'Lê Hoàng Cường', 'Phạm Mai Dung',
      'Đặng Trung Hiếu', 'Vũ Ngọc Hân', 'Bùi Khánh Linh', 'Đỗ Nhật Minh',
      'Hồ Kim Ngân', 'Nguyễn Phương Thảo', 'Trương Anh Tuấn', 'Lý Thanh Vy',
      'Hoàng Gia Bảo', 'Võ Quốc Huy', 'Dương Thúy Kiều', 'Chu Văn Nam',
      'Tạ Bích Phượng', 'Phan Thanh Sơn', 'Quách Ngọc Trinh', 'Mai Đức Chung',
      'Đoàn Bảo Ngọc', 'Cao Minh Triết', 'Lâm Khánh Vân', 'Trịnh Hữu Phúc'
    ],
    en: [
      'Oliver Smith', 'Emma Johnson', 'Liam Williams', 'Sophia Brown',
      'Noah Jones', 'Isabella Garcia', 'James Miller', 'Mia Davis',
      'Lucas Rodriguez', 'Harper Martinez', 'Benjamin Hernandez', 'Evelyn Lopez',
      'Alexander Gonzalez', 'Charlotte Wilson', 'Henry Anderson', 'Amelia Thomas',
      'Daniel Taylor', 'Emily Moore', 'Matthew Jackson', 'Ava Martin'
    ],
    agile: [
      'Alice (Frontend Lead)', 'Bob (Backend Dev)', 'Charlie (QA Engineer)', 'Diana (Product Owner)',
      'Ethan (DevOps)', 'Fiona (UI/UX Designer)', 'George (Fullstack Dev)', 'Hannah (Data Engineer)',
      'Ian (Scrum Master)', 'Julia (Mobile Dev)', 'Kevin (Security)', 'Laura (Tech Writer)',
      'Michael (Cloud Architect)', 'Nina (QA Auto)', 'Oscar (ML Engineer)', 'Paula (Frontend Dev)'
    ],
    numbers: Array.from({ length: 30 }, (_, i) => `Số ${String(i + 1).padStart(2, '0')}`)
  };

  const GROUP_PALETTES = [
    '#6366f1', // Indigo
    '#3b82f6', // Blue
    '#06b6d4', // Cyan
    '#10b981', // Emerald
    '#f59e0b', // Amber
    '#ec4899', // Pink
    '#8b5cf6', // Purple
    '#ef4444', // Red
    '#14b8a6', // Teal
    '#f97316'  // Orange
  ];

  const NAMING_SCHEMES = {
    numbers: {
      vi: (idx) => `Nhóm ${idx + 1}`,
      en: (idx) => `Group ${idx + 1}`
    }
  };

  function getGroupName(index, scheme = 'numbers', lang = 'vi') {
    return lang === 'en' ? `Group ${index + 1}` : `Nhóm ${index + 1}`;
  }

  window.GroupPresets = {
    SAMPLES,
    GROUP_PALETTES,
    NAMING_SCHEMES,
    getGroupName
  };
})(window);
