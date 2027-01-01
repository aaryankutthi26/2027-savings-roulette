// 2027 Savings Roulette - Google Sheets receiver
// Deploy as a Web App: Execute as "Me", access "Anyone".
// Use a long random secret in the app's Sync & Backup tab.
const SHEET_NAME = 'Savings Log';
const SECRET = 'REPLACE_WITH_A_LONG_RANDOM_SECRET';

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    if (!body.secret || body.secret !== SECRET) return output({ok:false,error:'Unauthorized'});
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) sh = ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(['Entry ID','Date','Amount (INR)','Created At','Sync Received At']);
    const last = sh.getLastRow();
    const known = new Set(last > 1 ? sh.getRange(2,1,last-1,1).getValues().flat().map(String) : []);
    const incoming = Array.isArray(body.entries) ? body.entries : [];
    const rows = [];
    incoming.forEach(x => {
      if (!x.id || known.has(String(x.id))) return;
      const amount = Number(x.amount);
      if (!Number.isFinite(amount) || amount < 1 || amount > 365) return;
      rows.push([String(x.id),String(x.date || ''),amount,String(x.createdAt || ''),new Date()]);
      known.add(String(x.id));
    });
    if (rows.length) sh.getRange(sh.getLastRow()+1,1,rows.length,5).setValues(rows);
    sh.getRange('A:E').setVerticalAlignment('middle');
    sh.getRange('C:C').setNumberFormat('"₹"#,##0');
    return output({ok:true,added:rows.length});
  } catch(err) { return output({ok:false,error:String(err)}); }
}
function output(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}