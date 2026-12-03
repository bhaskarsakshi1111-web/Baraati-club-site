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

    MailApp.sendEmail(buildEmail_(data, name, phone));
  } finally {
    lock.releaseLock();
  }
  return done_();
}

/* ---------- Alert email ---------- */

const BRAND = {
  maroon: '#4a0e1c', maroonDeep: '#350914', gold: '#c8963e', goldText: '#8a6420',
  ink: '#231a17', inkSoft: '#5c4d47', porcelain: '#faf9f7', paper: '#f1ece6', line: '#e7e0d9',
};
const TZ = 'Asia/Kolkata';

/** Branded HTML alert (with a plain-text fallback) for one enquiry. */
function buildEmail_(data, name, phone) {
  const v = function (col) { return clean_(data[col]); };
  const email = v('Email');
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const digits = phone.replace(/\D/g, '');
  const waNumber = digits.length === 10 ? '91' + digits : digits.replace(/^0/, '91');
  const sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const received = Utilities.formatDate(new Date(), TZ, "EEE d MMM yyyy, h:mm a");
  const weddingDate = v('Date not fixed') ? 'Not fixed yet' : prettyDate_(v('Wedding date'));
  const functions = v('Functions');

  const details = [
    ['Wedding date', weddingDate],
    ['Functions', functions],
    ['Guests', v('Guests')],
    ['Area', v('Area')],
    ['Budget', v('Budget')],
    ['Plan', v('Plan')],
  ].filter(function (d) { return d[1]; });

  // Plain-text fallback for mail apps that do not show HTML.
  const text = [
    'New wedding enquiry from ' + name, '',
    'Phone: ' + phone, validEmail ? 'Email: ' + email : '', v('Role') ? 'They are the: ' + v('Role') : '', '',
  ].concat(details.map(function (d) { return d[0] + ': ' + d[1]; }))
    .concat(v('Note') ? ['', 'Note: ' + v('Note')] : [])
    .concat(['', 'WhatsApp: https://wa.me/' + waNumber, 'All enquiries: ' + sheetUrl])
    .filter(function (l, i, a) { return !(l === '' && a[i - 1] === ''); })
    .join('\n');

  const button = function (href, label, solid) {
    return '<a href="' + esc_(href) + '" style="display:inline-block;margin:0 8px 8px 0;padding:12px 20px;'
      + 'font:600 13px/1 Arial,Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;'
      + (solid ? 'background:' + BRAND.gold + ';color:' + BRAND.maroonDeep + ';border:1px solid ' + BRAND.gold + ';'
               : 'background:transparent;color:' + BRAND.maroon + ';border:1px solid ' + BRAND.maroon + ';')
      + '">' + esc_(label) + '</a>';
  };
  const chips = functions ? functions.split(/,\s*/).map(function (f) {
    return '<span style="display:inline-block;margin:0 6px 6px 0;padding:5px 11px;border:1px solid ' + BRAND.gold
      + ';color:' + BRAND.maroon + ';font:500 13px/1.2 Arial,Helvetica,sans-serif;">' + esc_(f) + '</span>';
  }).join('') : '';
  const rows = details.map(function (d) {
    const value = d[0] === 'Functions' ? chips : esc_(d[1]);
    return '<tr><td style="padding:12px 0;border-bottom:1px solid ' + BRAND.line + ';width:38%;vertical-align:top;'
      + 'font:500 12px/1.5 Arial,Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:' + BRAND.inkSoft + ';">'
      + esc_(d[0]) + '</td><td style="padding:12px 0;border-bottom:1px solid ' + BRAND.line + ';vertical-align:top;'
      + 'font:15px/1.5 Arial,Helvetica,sans-serif;color:' + BRAND.ink + ';">' + value + '</td></tr>';
  }).join('');
  const heading = function (t) {
    return '<p style="margin:28px 0 6px;font:600 12px/1 Arial,Helvetica,sans-serif;letter-spacing:.16em;'
      + 'text-transform:uppercase;color:' + BRAND.goldText + ';">' + esc_(t) + '</p>';
  };

  const html = ''
    + '<div style="margin:0;padding:24px 12px;background:' + BRAND.paper + ';">'
    + '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background:' + BRAND.porcelain + ';border-collapse:collapse;">'
    // Header band
    + '<tr><td style="background:' + BRAND.maroon + ';padding:28px 32px 26px;border-bottom:3px solid ' + BRAND.gold + ';">'
    + '<p style="margin:0 0 10px;font:600 11px/1 Arial,Helvetica,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:' + BRAND.gold + ';">The Baraati Club</p>'
    + '<p style="margin:0;font:400 26px/1.25 Georgia,\'Times New Roman\',serif;color:#fbf6ef;">New wedding enquiry</p>'
    + '<p style="margin:8px 0 0;font:13px/1.4 Arial,Helvetica,sans-serif;color:rgba(251,246,239,.75);">Received ' + esc_(received) + '</p>'
    + '</td></tr>'
    // Who
    + '<tr><td style="padding:28px 32px 8px;">'
    + '<p style="margin:0;font:400 28px/1.2 Georgia,\'Times New Roman\',serif;color:' + BRAND.ink + ';">' + esc_(name)
    + (v('Role') ? ' <span style="font:500 12px/1 Arial,Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:' + BRAND.goldText + ';vertical-align:middle;">&nbsp;' + esc_(v('Role')) + '</span>' : '')
    + '</p>'
    + '<p style="margin:10px 0 20px;font:15px/1.6 Arial,Helvetica,sans-serif;color:' + BRAND.inkSoft + ';">'
    + '<a href="tel:+' + esc_(waNumber) + '" style="color:' + BRAND.ink + ';text-decoration:none;">' + esc_(phone) + '</a>'
    + (validEmail ? '&nbsp;&nbsp;·&nbsp;&nbsp;<a href="mailto:' + esc_(email) + '" style="color:' + BRAND.ink + ';">' + esc_(email) + '</a>' : '')
    + '</p>'
    + button('https://wa.me/' + waNumber + '?text=' + encodeURIComponent('Namaste ' + name.split(' ')[0] + ', thank you for your wedding enquiry with The Baraati Club.'), 'WhatsApp ' + name.split(' ')[0], true)
    + button('tel:+' + waNumber, 'Call', false)
    + (validEmail ? button('mailto:' + email + '?subject=' + encodeURIComponent('Your wedding enquiry with The Baraati Club'), 'Email', false) : '')
    + '</td></tr>'
    // Wedding details
    + (rows ? '<tr><td style="padding:0 32px;">' + heading('The wedding')
      + '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border-top:1px solid ' + BRAND.line + ';">' + rows + '</table></td></tr>' : '')
    // Note
    + (v('Note') ? '<tr><td style="padding:0 32px;">' + heading('Their note')
      + '<p style="margin:8px 0 0;padding:4px 0 4px 16px;border-left:3px solid ' + BRAND.gold + ';font:italic 16px/1.6 Georgia,\'Times New Roman\',serif;color:' + BRAND.ink + ';">'
      + esc_(v('Note')).replace(/\n/g, '<br>') + '</p></td></tr>' : '')
    // Footer
    + '<tr><td style="padding:32px 32px 30px;">'
    + '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border-top:1px solid ' + BRAND.line + ';"><tr><td style="padding-top:20px;">'
    + button(sheetUrl, 'Open all enquiries', false)
    + '<p style="margin:8px 0 0;font:12px/1.6 Arial,Helvetica,sans-serif;color:' + BRAND.inkSoft + ';">Saved to the sheet with status “New”.'
    + (v('Page') ? ' Sent from thebaraaticlub.com' + esc_(v('Page')) : '') + '</p>'
    + '</td></tr></table></td></tr>'
    + '</table></div>';

  const mail = {
    to: NOTIFY_EMAIL,
    subject: 'New wedding enquiry: ' + name + (functions ? ' · ' + functions : ''),
    body: text,
    htmlBody: html,
    name: 'The Baraati Club website',
  };
  if (validEmail) mail.replyTo = email;
  return mail;
}

/** "2026-12-10" -> "Thu 10 Dec 2026"; anything else is shown as typed. */
function prettyDate_(value) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return value;
  return Utilities.formatDate(new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12), TZ, 'EEE d MMM yyyy');
}

function esc_(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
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
