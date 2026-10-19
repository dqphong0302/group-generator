/**
 * Group Generator Pro - Export Module (export.js)
 * Supports:
 * - Excel (.xlsx) via SheetJS with XML-Spreadsheet fallback
 * - CSV (.csv) with UTF-8 BOM for perfect Vietnamese character display in Excel
 * - Clipboard Formatted Text / Markdown
 * - Print optimization
 */

(function (window) {
  'use strict';

  // SheetJS chỉ tải ở lần xuất Excel đầu tiên (951 KB), không nằm trên đường tải trang.
  const SHEETJS_URL = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
  let sheetJsPromise = null;
  function loadSheetJs() {
    if (window.XLSX) return Promise.resolve(window.XLSX);
    sheetJsPromise ??= new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = SHEETJS_URL;
      s.integrity = 'sha384-EnyY0/GSHQGSxSgMwaIPzSESbqoOLSexfnSMN2AP+39Ckmn92stwABZynq1JyzdT';
      s.crossOrigin = 'anonymous';
      s.referrerPolicy = 'no-referrer';
      s.onload = () => resolve(window.XLSX);
      s.onerror = () => { sheetJsPromise = null; reject(new Error('SHEETJS_LOAD_FAILED')); };
      document.head.appendChild(s);
    });
    return sheetJsPromise;
  }

  /**
   * Export to Excel (.xlsx)
   * @param {Array} groups Array of group objects: [{ id, title, members: [{ id, name, isPinned, role }] }]
   * @param {String} filename Base file name
   */
  async function exportToExcel(groups, filename = 'DanhSachChiaNhom') {
    if (!groups || groups.length === 0) return false;

    const dateStr = new Date().toISOString().slice(0, 10);
    const fullFilename = `${filename}_${dateStr}.xlsx`;

    // 1. Nếu SheetJS tải được thì xuất .xlsx chuẩn
    try {
      await loadSheetJs();
      if (typeof window.XLSX !== 'undefined') {
        try {
          const maxRows = Math.max(...groups.map(g => g.members.length), 0);
          const data = [];

          // Build header row with group names
          for (let i = 0; i < maxRows; i++) {
            const row = {};
            groups.forEach((group) => {
              const member = group.members[i];
              let cellValue = '';
              if (member) {
                cellValue = member.name;
                if (member.role) cellValue += ` (${member.role})`;
                if (member.isPinned) cellValue += ' 🔒';
              }
              row[group.title] = cellValue;
            });
            data.push(row);
          }

          const ws = window.XLSX.utils.json_to_sheet(data);

          // Auto-fit column widths
          const colWidths = groups.map(g => ({
            wch: Math.max(g.title.length, ...g.members.map(m => m.name.length + (m.role ? m.role.length + 5 : 0)), 15) + 3
          }));
          ws['!cols'] = colWidths;

          const wb = window.XLSX.utils.book_new();
          window.XLSX.utils.book_append_sheet(wb, ws, 'Danh Sách Nhóm');
          window.XLSX.writeFile(wb, fullFilename);
          return true;
        } catch (err) {
          console.warn('SheetJS export failed, falling back to XML Spreadsheet', err);
        }
      }
    } catch (err) {
      // Tải SheetJS thất bại (offline / CDN bị chặn) → dùng bản XML bên dưới
      console.warn('SheetJS unavailable, falling back to XML Spreadsheet', err);
    }

    // 2. Fallback: XML Spreadsheet 2003 (.xml/.xls)
    exportToXmlExcel(groups, `${filename}_${dateStr}.xls`);
    return true;
  }

  /**
   * Fallback XML Spreadsheet format (Native Excel compatible without dependencies)
   */
  function exportToXmlExcel(groups, filename) {
    const maxRows = Math.max(...groups.map(g => g.members.length), 0);

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal">
   <Alignment ss:Vertical="Center"/>
   <Font ss:FontName="Segoe UI" ss:Size="11"/>
  </Style>
  <Style ss:ID="Header">
   <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1"/>
    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1"/>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1"/>
   </Borders>
   <Font ss:FontName="Segoe UI" ss:Size="12" ss:Bold="1" ss:Color="#FFFFFF"/>
   <Interior ss:Color="#4F46E5" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="Cell">
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/>
    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/>
   </Borders>
   <Font ss:FontName="Segoe UI" ss:Size="11"/>
  </Style>
 </Styles>
 <Worksheet ss:Name="DanhSachNhom">
  <Table>`;

    // Column widths
    groups.forEach(() => {
      xml += '<Column ss:Width="160"/>';
    });

    // Header Row
    xml += '<Row ss:Height="28">';
    groups.forEach((g) => {
      xml += `<Cell ss:StyleID="Header"><Data ss:Type="String">${escapeXml(g.title)} (${g.members.length})</Data></Cell>`;
    });
    xml += '</Row>';

    // Data Rows
    for (let r = 0; r < maxRows; r++) {
      xml += '<Row ss:Height="22">';
      groups.forEach((g) => {
        const m = g.members[r];
        let val = '';
        if (m) {
          val = m.name;
          if (m.role) val += ` [${m.role}]`;
          if (m.isPinned) val += ' 🔒';
        }
        xml += `<Cell ss:StyleID="Cell"><Data ss:Type="String">${escapeXml(val)}</Data></Cell>`;
      });
      xml += '</Row>';
    }

    xml += `  </Table>
 </Worksheet>
</Workbook>`;

    downloadBlob(xml, 'application/vnd.ms-excel', filename);
  }

  /**
   * Export to CSV with UTF-8 BOM
   */
  function exportToCsv(groups, filename = 'DanhSachChiaNhom') {
    if (!groups || groups.length === 0) return false;

    const maxRows = Math.max(...groups.map(g => g.members.length), 0);
    const dateStr = new Date().toISOString().slice(0, 10);
    const fullFilename = `${filename}_${dateStr}.csv`;

    let csvContent = '\uFEFF'; // UTF-8 BOM for Excel compatibility

    // Header row
    const headers = groups.map(g => `"${safeSpreadsheetText(g.title).replace(/"/g, '""')} (${g.members.length})"`).join(',');
    csvContent += headers + '\r\n';

    // Rows
    for (let r = 0; r < maxRows; r++) {
      const row = groups.map(g => {
        const m = g.members[r];
        if (!m) return '""';
        let val = m.name;
        if (m.role) val += ` (${m.role})`;
        if (m.isPinned) val += ' [Ghim]';
        return `"${safeSpreadsheetText(val).replace(/"/g, '""')}"`;
      });
      csvContent += row.join(',') + '\r\n';
    }

    downloadBlob(csvContent, 'text/csv;charset=utf-8', fullFilename);
    return true;
  }

  /**
   * Format groups to clean Plain Text / Markdown for clipboard
   */
  function toFormattedText(groups) {
    if (!groups || groups.length === 0) return '';

    const isEn = window.i18n && window.i18n.getLang() === 'en';
    const dateStr = new Date().toLocaleDateString(isEn ? 'en-US' : 'vi-VN');
    const totalMembers = groups.reduce((acc, g) => acc + g.members.length, 0);

    let text = isEn 
      ? `📋 GENERATED GROUPS - ${dateStr}\nTotal: ${groups.length} groups • ${totalMembers} members\n`
      : `📋 KẾT QUẢ CHIA NHÓM - ${dateStr}\nTổng số: ${groups.length} nhóm • ${totalMembers} thành viên\n`;
    text += '----------------------------------------\n\n';

    groups.forEach((g) => {
      text += isEn
        ? `🔷 ${g.title.toUpperCase()} (${g.members.length} members):\n`
        : `🔷 ${g.title.toUpperCase()} (${g.members.length} thành viên):\n`;

      if (g.members.length === 0) {
        text += isEn ? '   (No members)\n' : '   (Chưa có thành viên)\n';
      } else {
        g.members.forEach((m, mIdx) => {
          let line = `   ${mIdx + 1}. ${m.name}`;
          if (m.role) line += ` [${m.role}]`;
          if (m.isPinned) line += isEn ? ' [Locked]' : ' 🔒';
          text += `${line}\n`;
        });
      }
      text += '\n';
    });

    return text;
  }

  /**
   * Copy to clipboard
   */
  async function copyToClipboard(groups) {
    const text = toFormattedText(groups);
    if (!text) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        return true;
      }
    } catch (e) {
      console.error('Clipboard copy failed', e);
      return false;
    }
  }

  function escapeXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function safeSpreadsheetText(value) {
    const text = String(value || '');
    return /^[\t\r ]*[=+\-@]/.test(text) ? `'${text}` : text;
  }

  function downloadBlob(content, mimeType, filename) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
  }

  const ExportManager = {
    exportToExcel,
    exportToCsv,
    toFormattedText,
    copyToClipboard
  };

  window.ExportManager = ExportManager;
})(window);
