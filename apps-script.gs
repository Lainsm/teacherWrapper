/**
 * Production Intake Backend Option 1 (£0, easiest): Google Sheets + Apps Script Web App
 *
 * Setup (2 minutes):
 * 1. Create a blank Google Sheet for MSt HDS Teacher Wrapped responses.
 * 2. Open Extensions -> Apps Script, replace the default code with this file, and Save.
 * 3. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the Web App URL into CONFIG.endpointUrl in index.html
 *    and set CONFIG.storageMode = "apps-script".
 *
 * Privacy: Stores ONLY the form answers and a server timestamp.
 * No login required for students. No IP addresses, cookies, or device IDs recorded.
 */

const SHEET_NAME = "Responses";
const HEADERS = [
  "timestamp",
  "moduleNumber",
  "moduleName",
  "role",
  "teacherId",
  "teacherName",
  "clarity",
  "energy",
  "oneWord",
  "roleComments",
  "seeAgain",
];

function clean(value, maxLen) {
  const limit = maxLen || 80;
  const s = String(value ?? "").trim().slice(0, limit);
  // Neutralise spreadsheet formula injection (=, +, -, @)
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getActiveSheet();
    sheet.setName(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const body = JSON.parse(e.postData.contents);
    const entries = Array.isArray(body.entries) ? body.entries : [body];
    const sheet = getOrCreateSheet();

    const now = new Date();
    const rows = entries.slice(0, 100).map(item => [
      now,
      clean(item.moduleNumber, 10),
      clean(item.moduleName, 80),
      clean(item.role, 60),
      clean(item.teacherId, 80),
      clean(item.teacherName, 80),
      clean(item.clarity, 10),
      clean(item.energy, 40),
      clean(item.oneWord, 40),
      clean(item.roleComments, 1000),
      clean(item.seeAgain, 10),
    ]);

    if (rows.length > 0) {
      sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, HEADERS.length).setValues(rows);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true, saved: rows.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
