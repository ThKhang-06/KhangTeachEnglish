/**
 * ============================================================================
 * GOOGLE APPS SCRIPT - KHANGTEACHENGLISH SUBMISSIONS DATABASE
 * Tác giả: Đặng Thái Khang (0374726829)
 * Hướng dẫn:
 * 1. Mở Google Sheet mới -> Chọn Tiện ích mở rộng (Extensions) -> Apps Script
 * 2. Xóa code cũ, dán toàn bộ file này vào và nhấn Lưu (Ctrl + S)
 * 3. Chọn Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment)
 * 4. Loại: Ứng dụng web (Web app)
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Copy URL dạng https://script.google.com/macros/s/.../exec
 * ============================================================================
 */

const SHEET_NAME = 'Submissions';

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'Thời gian nộp',
      'Họ và tên',
      'Lớp',
      'Loại nộp',
      'Bài / Unit',
      'Số câu đúng',
      'Tổng số câu',
      'Điểm (hệ 10)',
      'Chi tiết / Ghi chú'
    ]);
    sheet.getRange(1, 1, 1, 9).setFontWeight('bold').setBackground('#0ea5e9').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet();

    const timeStr = Utilities.formatDate(
      data.createdAt ? new Date(data.createdAt) : new Date(),
      'Asia/Ho_Chi_Minh',
      'dd/MM/yyyy HH:mm:ss'
    );

    const breakdownText = Array.isArray(data.breakdown)
      ? data.breakdown.map(b => `${b.short || ('B' + (b.exId || b.chId))}: ${b.correct}/${b.total}`).join(' | ')
      : '';

    sheet.appendRow([
      timeStr,
      data.studentName || 'Học sinh ẩn danh',
      data.studentClass || '',
      data.type === 'full' ? 'Nộp toàn bài' : 'Kiểm tra từng phần',
      data.title || '',
      Number(data.correct || 0),
      Number(data.total || 0),
      String(data.score10 || '0.0'),
      breakdownText
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, message: 'Saved to Google Sheet' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const sheet = getOrCreateSheet();
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, rows: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const values = sheet.getRange(2, 1, lastRow - 1, 9).getValues();
    const rows = values.map(r => ({
      time: r[0],
      studentName: r[1],
      studentClass: r[2],
      type: r[3],
      title: r[4],
      correct: r[5],
      total: r[6],
      score10: r[7],
      details: r[8]
    })).reverse();

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, rows: rows.slice(0, 300) }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
