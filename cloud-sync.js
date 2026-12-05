/* ==========================================================================
   GOOGLE SHEETS CLOUD SYNC & TEACHER DASHBOARD (KHANGTEACHENGLISH)
   Author: Đặng Thái Khang (0374726829)
   ========================================================================== */

// Sau khi deploy Google Apps Script Web App (.../exec), dán link vào đây hoặc lưu trong Cài đặt Giáo viên
const DEFAULT_GSHEET_WEBAPP_URL = '';
const GSHEET_STORAGE_KEY = 'khang_teachenglish_gsheet_url_v1';

const APPS_SCRIPT_SNIPPET = `const SHEET_NAME = 'Submissions';

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['Thời gian nộp', 'Họ và tên', 'Lớp', 'Loại nộp', 'Bài / Unit', 'Số câu đúng', 'Tổng số câu', 'Điểm (hệ 10)', 'Chi tiết / Ghi chú']);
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
    const timeStr = Utilities.formatDate(data.createdAt ? new Date(data.createdAt) : new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
    const breakdownText = Array.isArray(data.breakdown)
      ? data.breakdown.map(b => (b.short || ('B' + (b.exId || b.chId))) + ': ' + b.correct + '/' + b.total).join(' | ')
      : '';
    sheet.appendRow([timeStr, data.studentName || 'Học sinh ẩn danh', data.studentClass || '', data.type === 'full' ? 'Nộp toàn bài' : 'Kiểm tra từng phần', data.title || '', Number(data.correct || 0), Number(data.total || 0), String(data.score10 || '0.0'), breakdownText]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  try {
    const sheet = getOrCreateSheet();
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) return ContentService.createTextOutput(JSON.stringify({ ok: true, rows: [] })).setMimeType(ContentService.MimeType.JSON);
    const values = sheet.getRange(2, 1, lastRow - 1, 9).getValues();
    const rows = values.map(r => ({ time: r[0], studentName: r[1], studentClass: r[2], type: r[3], title: r[4], correct: r[5], total: r[6], score10: r[7], details: r[8] })).reverse();
    return ContentService.createTextOutput(JSON.stringify({ ok: true, rows: rows.slice(0, 300) })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}`;

let CLOUD_ROWS_CACHE = [];

function getGSheetWebAppUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromParam = params.get('sheet');
    if (fromParam && fromParam.startsWith('https://script.google.com/')) {
      localStorage.setItem(GSHEET_STORAGE_KEY, fromParam.trim());
      return fromParam.trim();
    }
    const saved = localStorage.getItem(GSHEET_STORAGE_KEY);
    if (saved) return saved.trim();
  } catch {
    // ignore
  }
  return DEFAULT_GSHEET_WEBAPP_URL;
}

function updateCloudStatusBadge() {
  const url = getGSheetWebAppUrl();
  const statusBadge = document.getElementById('cloudSyncBadge');
  if (statusBadge) {
    statusBadge.textContent = url ? '☁️ Đã nối Google Sheet' : '☁️ Chưa nối Sheet';
    statusBadge.classList.toggle('connected', Boolean(url));
  }
  const input = document.getElementById('gsheetUrlInput');
  if (input && url && !input.value) {
    input.value = url;
  }
}

async function syncSubmissionToGoogleSheet(entry) {
  const url = getGSheetWebAppUrl();
  if (!url) return false;

  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(entry)
    });
    const pill = document.getElementById('modalCloudSyncMsg');
    if (pill) pill.textContent = '☁️ Đã tự động đồng bộ điểm lên Google Sheet của Thầy Khang!';
    return true;
  } catch {
    return false;
  }
}

function openTeacherCloudModal() {
  updateCloudStatusBadge();
  const modal = document.getElementById('teacherCloudModal');
  if (modal) modal.classList.add('open');
  if (getGSheetWebAppUrl()) {
    fetchGoogleSheetRows();
  }
}

function closeTeacherCloudModal() {
  document.getElementById('teacherCloudModal')?.classList.remove('open');
}

function saveGSheetUrlFromInput() {
  const input = document.getElementById('gsheetUrlInput');
  const val = (input?.value || '').trim();
  if (!val || !val.startsWith('https://script.google.com/')) {
    showToast('⚠️ Vui lòng dán đúng link Google Apps Script (bắt đầu bằng https://script.google.com/...)');
    return;
  }
  try {
    localStorage.setItem(GSHEET_STORAGE_KEY, val);
  } catch {
    // ignore
  }
  updateCloudStatusBadge();
  showToast('✅ Đã lưu link Google Sheet! Đang tải danh sách bài nộp của học sinh...');
  fetchGoogleSheetRows();
}

function clearGSheetUrlConfig() {
  if (!confirm('Ngắt kết nối Google Sheet trên trình duyệt này?')) return;
  try {
    localStorage.removeItem(GSHEET_STORAGE_KEY);
  } catch {
    // ignore
  }
  const input = document.getElementById('gsheetUrlInput');
  if (input) input.value = '';
  CLOUD_ROWS_CACHE = [];
  renderCloudRowsTable();
  updateCloudStatusBadge();
  showToast('🔌 Đã ngắt kết nối Google Sheet.');
}

function copyAppsScriptCode() {
  navigator.clipboard.writeText(APPS_SCRIPT_SNIPPET).then(() => {
    showToast('📋 Đã copy code Google Apps Script! Hãy dán vào Extensions → Apps Script trên Google Sheet.');
  });
}

function copyStudentLinkWithSheet() {
  const url = getGSheetWebAppUrl();
  const base = window.location.origin + window.location.pathname;
  const fullLink = url ? `${base}?sheet=${encodeURIComponent(url)}` : base;
  navigator.clipboard.writeText(fullLink).then(() => {
    showToast(url
      ? '🔗 Đã copy Link KÈM KẾT NỐI Google Sheet! Học sinh mở link này nộp bài sẽ tự gửi điểm về Sheet của bạn.'
      : '🔗 Đã copy link web (Chưa gắn link Google Sheet).');
  });
}

async function fetchGoogleSheetRows() {
  const url = getGSheetWebAppUrl();
  const container = document.getElementById('cloudTableContainer');
  if (!url) {
    if (container) {
      container.innerHTML = `<div class="history-empty"><p>Chưa có link Google Apps Script. Hãy làm theo 4 bước hướng dẫn bên trên rồi dán link vào ô cài đặt!</p></div>`;
    }
    return;
  }
  if (container) {
    container.innerHTML = `<div class="history-empty"><p>⏳ Đang tải dữ liệu bài nộp từ Google Sheets...</p></div>`;
  }
  try {
    const res = await fetch(url);
    const json = await res.json();
    if (json && json.ok && Array.isArray(json.rows)) {
      CLOUD_ROWS_CACHE = json.rows;
      renderCloudRowsTable();
    } else {
      throw new Error('Invalid response');
    }
  } catch {
    if (container) {
      container.innerHTML = `<div class="history-empty"><p>⚠️ Không đọc được danh sách từ Google Sheet (kiểm tra lại quyền Deploy là <strong>Anyone</strong>). Tuy nhiên dữ liệu gửi đi (POST) vẫn hoạt động.</p></div>`;
    }
  }
}

function renderCloudRowsTable() {
  const container = document.getElementById('cloudTableContainer');
  if (!container) return;
  const q = (document.getElementById('cloudSearchInput')?.value || '').trim().toLowerCase();

  const filtered = q
    ? CLOUD_ROWS_CACHE.filter(r =>
        `${r.studentName} ${r.studentClass} ${r.title}`.toLowerCase().includes(q)
      )
    : CLOUD_ROWS_CACHE;

  if (filtered.length === 0) {
    container.innerHTML = `<div class="history-empty"><p>Chưa có bài nộp nào khớp điều kiện trên Google Sheet.</p></div>`;
    return;
  }

  container.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="extra-table" style="margin-top:0;">
        <thead>
          <tr>
            <th>Thời gian</th>
            <th>Học sinh</th>
            <th>Lớp</th>
            <th>Unit / Bài</th>
            <th>Điểm</th>
            <th>Chi tiết</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map(r => `
            <tr>
              <td style="white-space:nowrap; font-size:0.84rem;">${escapeHtml(r.time || '')}</td>
              <td><strong>${escapeHtml(r.studentName || '')}</strong></td>
              <td>${escapeHtml(r.studentClass || '—')}</td>
              <td>${escapeHtml(r.title || '')}</td>
              <td><strong style="color:var(--success);">${escapeHtml(r.score10)}/10</strong> <small>(${r.correct}/${r.total})</small></td>
              <td style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(r.details || r.type || '')}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  updateCloudStatusBadge();
  const modal = document.getElementById('teacherCloudModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.id === 'teacherCloudModal') closeTeacherCloudModal();
    });
  }
});
