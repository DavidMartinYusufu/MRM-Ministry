/**
 * Google Apps Script for:
 * SONS AND DAUGHTERS REGISTRATION
 * Majalisan Ruhu Maitsarki Outreach Ministries Inc. (Holy Ghost Parliament Nigeria)
 *
 * Setup steps:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this code into Code.gs and click Save.
 * 3. Click Deploy -> New deployment -> Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web app URL (/exec) and add it to Secrets as GOOGLE_APPS_SCRIPT_URL.
 */

const HEADERS = [
  'Submitted At',
  'Full Name',
  'Gender',
  'Phone Number',
  'Email Address',
  'State of Origin',
  'State of Residence',
  'Residential Address',
  'Occupation',
  'Marriage Status',
  'Birthday (Month & Day)',
  'Church Denomination',
  'Statement of Commitment',
];

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }

    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.fullName || '',
      data.gender || '',
      data.phone || '',
      data.email || '',
      data.stateOfOrigin || '',
      data.stateOfResidence || '',
      data.residentialAddress || '',
      data.occupation || '',
      data.marriageStatus || '',
      data.birthday || '',
      data.churchDenomination || '',
      data.statementOfCommitment || '',
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'success' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'ok', service: 'Sons and Daughters Registration' })
  ).setMimeType(ContentService.MimeType.JSON);
}
