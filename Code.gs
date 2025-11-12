const SHEET_ID = '15-TbguQ-m036a89oBByiV5FSdSShxSBHEU6jgpw5kjY';
const SHEET_NAME = 'Sheet1'; // make sure your first tab is named "Sheet1"

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('All Foods App')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function addFoodEntry(name, store, food, quantity, donateOrSell, price, datetime, address) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  sheet.appendRow([new Date(), name, store, food, quantity, donateOrSell, price, datetime, address]);
  return '✅ Food entry added successfully!';
}

function getFoodEntries() {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  const headers = data.shift();
  return data.map(row => {
    let entry = {};
    headers.forEach((h, i) => entry[h] = row[i]);
    return entry;
  });
}
