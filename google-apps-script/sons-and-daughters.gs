/**
 * Google Apps Script for:
 * SONS AND DAUGHTERS REGISTRATION
 * Majalisan Ruhu Maitsarki Outreach Ministries Inc. (Holy Ghost Parliament Nigeria)
 *
 * Setup / Update steps:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Replace Code.gs with this code and click Save.
 * 3. Click Deploy -> Manage deployments -> Edit (pencil icon) ->
 *    select "New version" -> click Deploy.
 *    (Keeping the same deployment preserves your existing GOOGLE_APPS_SCRIPT_URL.)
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
  'Bank Name',
  'Account Number',
  'Account Name',
];

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    } else if (sheet.getLastColumn() < HEADERS.length) {
      const startCol = sheet.getLastColumn() + 1;
      const missingHeaders = HEADERS.slice(sheet.getLastColumn());
      sheet
        .getRange(1, startCol, 1, missingHeaders.length)
        .setValues([missingHeaders])
        .setFontWeight('bold');
    }

    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    // Keep digits only (max 10) and prefix with an apostrophe so leading zeros are preserved.
    const accountDigits = data.accountNumber
      ? String(data.accountNumber).replace(/\D/g, '').slice(0, 10)
      : '';
    const accountNumber = accountDigits ? "'" + accountDigits : '';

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
      data.bankName || '',
      accountNumber,
      data.accountName || '',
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
