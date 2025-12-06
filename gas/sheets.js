/*******************
** GLOBAL CONSTANTS
*******************/
const GID_NEW_MOVIES = 1100561211; // TITLES
const GID_WATCHLIST  = 2068881501; // Watch List
const GID_WATCHED    = 2077288828; // Watched

const WL_TITLE_COL      = 2;
const WL_CHECKBOX_COL   = 11;
const WL_DATA_START_ROW = 2;

const WD_TITLE_COL      = 2;
const WD_DATA_START_ROW = 2;


/**********************************************************
** HELPER FUNCTION TO FETCH THE SHEET BY ITS GID (Grid ID)
**********************************************************/
function getSheetByGid(ss, gid) {
  const sheets = ss.getSheets();
  for (let i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId() === gid) {
      return sheets[i];
    }
  }
  return null;
}


/******************************************************************************
** CONVENIENCE WRAPPER IF YOU WANT THIS SCRIPT TO BE BOUND TO YOUR SPREADSHEET
******************************************************************************/
function getActiveSheetByGid(gid) {
  const ss = SpreadsheetApp.getActive();
  return getSheetByGid(ss, gid);
}