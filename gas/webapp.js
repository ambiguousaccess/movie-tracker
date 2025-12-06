/*****************************************************************************************************
** function doGet
** READS COLUMN K IN TAB "Watch List" (const GID_WATCHLIST) AND VERIFIES CHECKBOX IS TRUE OR FALSE 
** ONLY RETURNS ROWS WHERE ROW K = FALSE
*****************************************************************************************************/
function doGet() {
  const sheet = getActiveSheetByGid(GID_WATCHLIST);
  if (!sheet) {
    return ContentService
      .createTextOutput("ERROR: no sheet with gid=" + GID_WATCHLIST)
      .setMimeType(ContentService.MimeType.TEXT);
  }

  const lastRow = sheet.getLastRow();
  if (lastRow < WL_DATA_START_ROW) {
    return ContentService
      .createTextOutput("")
      .setMimeType(ContentService.MimeType.TEXT);
  }

  const numRows = lastRow - WL_DATA_START_ROW + 1;
  const lastCol = sheet.getLastColumn();

  const rows = sheet
    .getRange(WL_DATA_START_ROW, 1, numRows, lastCol)
    .getValues();

  const titles = [];

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const title = row[WL_TITLE_COL - 1];
    const watchedVal = row[WL_CHECKBOX_COL - 1];

    const isWatched = (watchedVal === true || watchedVal === "TRUE");

    if (title && !isWatched) {
      titles.push(String(title).trim());
    }
  }

  return ContentService
    .createTextOutput(titles.join("\n"))
    .setMimeType(ContentService.MimeType.TEXT);
}



/******************************************************************************
** function doPost
** APPENDS NEW SHOW/MOVIE TITLES TO TAB "TITLES" (const GID_NEW_MOVIES)
** MARKS MOVIES AS WATCHED IN TAB "Watch List" AND COPIES ROW TO TAB "Watched"
******************************************************************************/
function doPost(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return ContentService.createTextOutput("ERROR: no postData.contents");
  }

  let payload;
  try {
    payload = JSON.parse(e.postData.contents);
  } catch (err) {
    return ContentService.createTextOutput("ERROR: bad JSON → " + e.postData.contents);
  }

  const action = payload.action || "addNew";

  if (typeof payload.value === "undefined") {
    return ContentService.createTextOutput("ERROR: missing 'value' in payload");
  }

  const value = String(payload.value).trim();
  if (!value) {
    return ContentService.createTextOutput("ERROR: value is blank after trim");
  }

  const ss = SpreadsheetApp.getActive();

  if (action === "addNew") {
    const titlesSheet = getSheetByGid(ss, GID_NEW_MOVIES);
    if (!titlesSheet) {
      return ContentService.createTextOutput(
        "ERROR: sheet not found for gid " + GID_NEW_MOVIES + " (addNew)"
      );
    }

    titlesSheet.appendRow([value]);

    return ContentService.createTextOutput(
      "OK(addNew) → '" + value + "' appended to sheet '" +
      titlesSheet.getName() + "' (gid " + GID_NEW_MOVIES + ")"
    );
  }

  if (action === "markWatched") {
    const watchListSheet = getSheetByGid(ss, GID_WATCHLIST);
    if (!watchListSheet) {
      return ContentService.createTextOutput(
        "ERROR: sheet not found for gid " + GID_WATCHLIST + " (Watch List)"
      );
    }

    const watchedSheet = getSheetByGid(ss, GID_WATCHED);
    if (!watchedSheet) {
      return ContentService.createTextOutput(
        "ERROR: sheet not found for gid " + GID_WATCHED + " (Watched)"
      );
    }

    const lastRow = watchListSheet.getLastRow();
    if (lastRow < WL_DATA_START_ROW) {
      return ContentService.createTextOutput("ERROR: no rows to search");
    }

    const numRows = lastRow - WL_DATA_START_ROW + 1;
    const lastCol = watchListSheet.getLastColumn();

    const rows = watchListSheet
      .getRange(WL_DATA_START_ROW, 1, numRows, lastCol)
      .getValues();

    let foundRow = null;
    let rowValues = null;

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const cellTitle = String(row[WL_TITLE_COL - 1]).trim();
      if (cellTitle === value) {  // exact match
        foundRow = WL_DATA_START_ROW + i;
        rowValues = row;
        break;
      }
    }

    if (!foundRow || !rowValues) {
      return ContentService.createTextOutput("ERROR: title not found → " + value);
    }

    // mark checkbox TRUE in Watch List
    watchListSheet.getRange(foundRow, WL_CHECKBOX_COL).setValue(true);

    // find next available row in Watched
    const wdLastRow = watchedSheet.getMaxRows();
    const wdValues = watchedSheet
      .getRange(WD_DATA_START_ROW, WD_TITLE_COL, wdLastRow - WD_DATA_START_ROW + 1, 1)
      .getValues();

    let nextRow = WD_DATA_START_ROW;
    for (let i = 0; i < wdValues.length; i++) {
      if (wdValues[i][0]) {
        nextRow = WD_DATA_START_ROW + i + 1;
      }
    }

    watchedSheet
      .getRange(nextRow, 1, 1, lastCol)
      .setValues([rowValues]);

    return ContentService.createTextOutput(
      "OK(markWatched) → '" + value + "' marked watched in '" +
      watchListSheet.getName() + "' (gid " + GID_WATCHLIST +
      ") and written to row " + nextRow + " in '" +
      watchedSheet.getName() + "' (gid " + GID_WATCHED + ")"
    );
  }

  return ContentService.createTextOutput("ERROR: unknown action '" + action + "'");
}