const SHEET_ID = '1EW0DuFpY-vZNzxD3NYKSggmyY9l2sPKFVov-vrDAShU';

function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'online', sheetId: SHEET_ID, message: 'Chomthong Sports 2569 API Ready' })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
    const action = payload.action;
    const args = payload.args || [];
    let result;

    switch (action) {
      case 'getAllInitialData':
        result = getAllInitialData();
        break;
      case 'addRecordToSheet':
        result = addRecordToSheet(args[0], args[1]);
        break;
      case 'updateRecordInSheet':
        result = updateRecordInSheet(args[0], args[1], args[2], args[3]);
        break;
      case 'deleteRecordFromSheet':
        result = deleteRecordFromSheet(args[0], args[1], args[2]);
        break;
      default:
        result = { success: false, message: 'ไม่พบคำสั่ง API: ' + action };
    }

    return ContentService.createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, message: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
