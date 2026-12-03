/**
 * The Baraati Club: website enquiries -> this Google Sheet, plus an email alert for each one.
 *
 * Setup (once):
 *  1. Create a Google Sheet, e.g. "Baraati Club Enquiries".
 *  2. Extensions -> Apps Script. Delete the sample code and paste this whole file.
 *  3. Set NOTIFY_EMAIL below to the inbox that should get alerts (comma-separate several).
 *  4. Deploy -> New deployment -> type "Web app".
 *       Execute as: Me.  Who has access: Anyone.  -> Deploy, then allow the permissions.
 *  5. Copy the Web app URL (https://script.google.com/macros/s/.../exec) into
 *     `enquirySheetUrl` in src/data/site.ts and redeploy the website.
 *
 * After editing this script later: Deploy -> Manage deployments -> edit -> Version: New version,
 * so the same URL keeps working.
 */

const NOTIFY_EMAIL = 'you@example.com';
const SHEET_NAME = 'Enquiries';
const COLUMNS = [
  'Received', 'Status', 'Name', 'Phone', 'Email', 'Role',
  'Wedding date', 'Date not fixed', 'Functions', 'Guests', 'Area', 'Budget', 'Plan', 'Note', 'Page',
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Spam guards: a hidden field only bots fill in, and the same checks the form makes.
    if (data.website) return done_();
    const name = clean_(data['Name']);
    const phone = clean_(data['Phone']);
    if (name.length < 2 || phone.replace(/\D/g, '').length < 10) return done_();

    const row = COLUMNS.map(function (col) {
      if (col === 'Received') return new Date();
      if (col === 'Status') return 'New';
      if (col === 'Phone') return "'" + phone; // keep as text: no lost leading 0, no number formatting
      return safeCell_(clean_(data[col]));
    });
    const sheet = sheet_();
    sheet.appendRow(row);

    const lines = COLUMNS.slice(2)
      .filter(function (col) { return clean_(data[col]); })
      .map(function (col) { return col + ': ' + clean_(data[col]); });
    const email = clean_(data['Email']);
    const mail = {
      to: NOTIFY_EMAIL,
      subject: 'New wedding enquiry: ' + name,
      body: lines.join('\n') + '\n\nAll enquiries: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      name: 'The Baraati Club website',
    };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) mail.replyTo = email;
    MailApp.sendEmail(mail);
  } finally {
    lock.releaseLock();
  }
  return done_();
}

/** Lets you open the Web app URL in a browser to check it is deployed. */
function doGet() {
  return ContentService.createTextOutput('The Baraati Club enquiries endpoint is running.');
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
  }
  return sheet;
}

function clean_(value) {
  return String(value == null ? '' : value).trim().slice(0, 2000);
}

/** Stop text that starts with = + - @ being run as a spreadsheet formula (also keeps +91 numbers as text). */
function safeCell_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function done_() {
  return ContentService.createTextOutput('ok');
}
