/**
 * =======================================================================
 * 🌸 DR. ALEKHYA & HARI KRISHNA WEDDING • GOOGLE SHEETS RSVP SCRIPT 🌸
 * =======================================================================
 *
 * FEATURES:
 * 1. ROYAL MAROON & GOLD EXECUTIVE DASHBOARD (Rows 1–5):
 *    - Total Responses, Total Attending Parties, Total Guests,
 *      Declined RSVPs, Confirmation Rate, + Live Count Per Ceremony:
 *      (Mehendi, Pradhanam, Haldi, Sangeeth, Wedding & Sumuhurtham)
 *
 * 2. STRUCTURED GUEST DATA (Rows 9+):
 *    - Col A: Timestamp (IST)
 *    - Col B: Guest / Family Name
 *    - Col C: Attendance Status (Attending / Declined)
 *    - Col D: Total Guests
 *    - Col E: Ceremonies Attending
 *    - Col F: Wishes & Blessings
 *
 * 3. SMART IN-PLACE ROW EDITING:
 *    - If a guest resubmits / updates their RSVP using the same name,
 *      it updates their existing row in-place instead of creating duplicates.
 *
 * =======================================================================
 * HOW TO SET UP (Takes ~1 Minute):
 * 1. Open Google Sheets: https://sheets.new
 *    Rename the bottom sheet tab from "Sheet1" to: RSVP Responses
 * 2. Click Extensions > Apps Script.
 * 3. Delete any starter code in Code.gs and PASTE THIS ENTIRE SCRIPT.
 * 4. Press Ctrl + S to save.
 * 5. In the toolbar dropdown, select "setupSheet" and click "Run" (▶).
 *    - Authorize when prompted: Review permissions > Choose account >
 *      Advanced > Go to Untitled project (unsafe) > Allow.
 * 6. Click "Deploy" (top right) > "New deployment".
 *    - Select type (⚙): Web app
 *    - Description: Alekhya & Hari Krishna RSVP Webhook
 *    - Execute as: Me
 *    - Who has access: Anyone   <-- (MUST be "Anyone")
 *    - Click "Deploy".
 * 7. Copy the Web App URL (https://script.google.com/macros/s/.../exec)
 *    and share it so it can be connected to the website!
 * =======================================================================
 */

var SHEET_NAME = "RSVP Responses";

var HEADERS = [
  "Timestamp",
  "Guest / Family Name",
  "Attendance Status",
  "Total Guests",
  "Ceremonies Attending",
  "Wishes & Blessings"
];

/**
 * Normalizes text for case-insensitive matching
 */
function cleanText(t) {
  if (!t) return "";
  return String(t).trim().toLowerCase();
}

/**
 * Locates an existing guest row by Guest / Family Name (Col B)
 */
function findExistingRowIndex(sheet, data, startRow) {
  var lastRow = sheet.getLastRow();
  if (lastRow < startRow) return -1;

  var numRows = lastRow - startRow + 1;
  var names = sheet.getRange(startRow, 2, numRows, 1).getValues();
  var targetName = cleanText(data.fullName || data.name);

  if (targetName && targetName.length >= 2) {
    for (var i = names.length - 1; i >= 0; i--) {
      if (cleanText(names[i][0]) === targetName) {
        return startRow + i;
      }
    }
  }
  return -1;
}

/**
 * Receives POST submissions from the website RSVP form
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (lockErr) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: "Server busy, please retry" }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = setupSheet();
    }

    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var now = new Date();
    var timestamp = Utilities.formatDate(now, "Asia/Kolkata", "dd MMM yyyy, hh:mm a");

    var name = String(data.fullName || data.name || "").trim();
    var rawStatus = String(data.status || data.attendance || "Attending").trim();
    var status = "Attending";
    if (rawStatus.toLowerCase().indexOf("declin") !== -1) {
      status = "Declined";
    }

    var guests = 0;
    if (status === "Attending") {
      guests = parseInt(data.guestCount || data.guests || "1", 10);
      if (isNaN(guests) || guests < 1) guests = 1;
    }

    var eventsAttending = "";
    if (Array.isArray(data.events)) {
      eventsAttending = data.events.join(", ");
    } else {
      eventsAttending = String(data.events || data.ceremonies || "").trim();
    }
    if (status === "Declined") {
      eventsAttending = "—";
    }

    var wishes = String(data.message || data.wishes || "").trim();

    var DATA_START_ROW = 9;
    var existingRow = findExistingRowIndex(sheet, data, DATA_START_ROW);

    if (existingRow > 0) {
      sheet.getRange(existingRow, 1, 1, 6).setValues([[
        timestamp + " (Updated)",
        name,
        status,
        guests,
        eventsAttending,
        wishes
      ]]);
      formatDataRow(sheet, existingRow, status);
    } else {
      var nextRow = Math.max(sheet.getLastRow() + 1, DATA_START_ROW);
      sheet.getRange(nextRow, 1, 1, 6).setValues([[
        timestamp,
        name,
        status,
        guests,
        eventsAttending,
        wishes
      ]]);
      formatDataRow(sheet, nextRow, status);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", action: existingRow > 0 ? "updated" : "created" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Health check endpoint (visit Web App URL in browser to verify)
 */
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: "active",
      wedding: "Dr. Alekhya & Hari Krishna Wedding Celebration",
      muhurtham: "1 January 2027 (3:31 AM, Early Hours of Sat Jan 2)",
      venue: "SVA Grand Conventions & Resorts, Peddapadu, Srikakulam"
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Styles individual guest response rows
 */
function formatDataRow(sheet, row, status) {
  var range = sheet.getRange(row, 1, 1, 6);
  range.setFontFamily("Plus Jakarta Sans");
  range.setFontSize(10);
  range.setVerticalAlignment("middle");
  range.setWrap(true);

  var statusCell = sheet.getRange(row, 3);
  statusCell.setHorizontalAlignment("center");
  statusCell.setFontWeight("bold");

  if (status === "Attending") {
    statusCell.setBackground("#E8F5E9");
    statusCell.setFontColor("#1B5E20");
  } else {
    statusCell.setBackground("#FFEBEE");
    statusCell.setFontColor("#B71C1C");
  }

  sheet.getRange(row, 4).setHorizontalAlignment("center");
}

/**
 * Helper to render a styled KPI tile block
 */
function setKpiTile(sheet, col, labelRow, valRow, label, formula) {
  var lblCell = sheet.getRange(col + labelRow);
  lblCell.setValue(label);
  lblCell.setBackground("#6D1429");
  lblCell.setFontColor("#E3C98A");
  lblCell.setFontFamily("Plus Jakarta Sans");
  lblCell.setFontSize(9);
  lblCell.setFontWeight("bold");
  lblCell.setHorizontalAlignment("center");
  lblCell.setVerticalAlignment("middle");

  var valCell = sheet.getRange(col + valRow);
  valCell.setValue(formula);
  valCell.setBackground("#FFF8E9");
  valCell.setFontColor("#4A0B1A");
  valCell.setFontFamily("Cinzel");
  valCell.setFontSize(15);
  valCell.setFontWeight("bold");
  valCell.setHorizontalAlignment("center");
  valCell.setVerticalAlignment("middle");
}

/**
 * Master Setup Function: Run this ONCE to build the Royal Maroon & Gold Dashboard
 */
function setupSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME, 0);
  }

  sheet.clear();

  // Row Heights
  sheet.setRowHeight(1, 46); // Title Header
  sheet.setRowHeight(2, 26); // Summary KPI Labels
  sheet.setRowHeight(3, 36); // Summary KPI Numbers
  sheet.setRowHeight(4, 26); // Ceremony KPI Labels
  sheet.setRowHeight(5, 36); // Ceremony KPI Numbers
  sheet.setRowHeight(6, 14); // Spacer
  sheet.setRowHeight(7, 22); // Section Banner
  sheet.setRowHeight(8, 34); // Table Column Headers

  // Column Widths
  sheet.setColumnWidth(1, 185); // Timestamp
  sheet.setColumnWidth(2, 240); // Guest Name
  sheet.setColumnWidth(3, 150); // Status
  sheet.setColumnWidth(4, 130); // Guests
  sheet.setColumnWidth(5, 320); // Ceremonies
  sheet.setColumnWidth(6, 320); // Wishes

  // 1. MASTER TITLE HEADER (Row 1)
  var titleRange = sheet.getRange("A1:F1");
  titleRange.merge();
  titleRange.setValue("🌸  DR. ALEKHYA & HARI KRISHNA WEDDING • EXECUTIVE RSVP DASHBOARD  🌸");
  titleRange.setBackground("#520C1C");
  titleRange.setFontColor("#FFE5A3");
  titleRange.setFontFamily("Cinzel");
  titleRange.setFontSize(14);
  titleRange.setFontWeight("bold");
  titleRange.setHorizontalAlignment("center");
  titleRange.setVerticalAlignment("middle");

  // 2. OVERALL SUMMARY KPIs (Rows 2–3)
  var summaryMetrics = [
    { col: "A", label: "TOTAL RESPONSES", formula: '=COUNTA(B9:B)' },
    { col: "B", label: "ATTENDING PARTIES", formula: '=COUNTIF(C9:C, "Attending")' },
    { col: "C", label: "TOTAL ATTENDING GUESTS", formula: '=SUM(D9:D)' },
    { col: "D", label: "DECLINED RSVPs", formula: '=COUNTIF(C9:C, "Declined")' },
    { col: "E", label: "CONFIRMATION RATE", formula: '=IF(COUNTA(B9:B)>0, TEXT(COUNTIF(C9:C,"Attending")/COUNTA(B9:B),"0.0%"), "0.0%")' },
    { col: "F", label: "MAIN WEDDING GUESTS", formula: '=SUMIFS(D9:D, C9:C, "Attending", E9:E, "*Sumuhurtham*")' }
  ];
  for (var i = 0; i < summaryMetrics.length; i++) {
    setKpiTile(sheet, summaryMetrics[i].col, 2, 3, summaryMetrics[i].label, summaryMetrics[i].formula);
  }

  // 3. CEREMONY ATTENDANCE BREAKDOWN (Rows 4–5)
  var ceremonyMetrics = [
    { col: "A", label: "MEHENDI (DEC 29)", formula: '=COUNTIFS(C9:C, "Attending", E9:E, "*Mehendi*")' },
    { col: "B", label: "PRADHANAM (DEC 30)", formula: '=COUNTIFS(C9:C, "Attending", E9:E, "*Pradhanam*")' },
    { col: "C", label: "HALDI (DEC 31)", formula: '=COUNTIFS(C9:C, "Attending", E9:E, "*Haldi*")' },
    { col: "D", label: "SANGEETH (DEC 31)", formula: '=COUNTIFS(C9:C, "Attending", E9:E, "*Sangeeth*")' },
    { col: "E", label: "WEDDING & SUMUHURTHAM (JAN 1)", formula: '=COUNTIFS(C9:C, "Attending", E9:E, "*Sumuhurtham*")' },
    { col: "F", label: "GUESTS WITH WISHES", formula: '=COUNTIF(F9:F, "?*")' }
  ];
  for (var j = 0; j < ceremonyMetrics.length; j++) {
    setKpiTile(sheet, ceremonyMetrics[j].col, 4, 5, ceremonyMetrics[j].label, ceremonyMetrics[j].formula);
  }

  // 4. TABLE SECTION BANNER (Row 7)
  var sectionRange = sheet.getRange("A7:F7");
  sectionRange.merge();
  sectionRange.setValue("GUEST ATTENDANCE & BLESSINGS LOG (AUTO-SYNCED FROM WEBSITE)");
  sectionRange.setBackground("#3B0713");
  sectionRange.setFontColor("#C9A45C");
  sectionRange.setFontFamily("Plus Jakarta Sans");
  sectionRange.setFontSize(9);
  sectionRange.setFontWeight("bold");
  sectionRange.setHorizontalAlignment("center");
  sectionRange.setVerticalAlignment("middle");

  // 5. COLUMN HEADERS (Row 8)
  var headerRange = sheet.getRange("A8:F8");
  headerRange.setValues([HEADERS]);
  headerRange.setBackground("#8B1E2D");
  headerRange.setFontColor("#FFF8E9");
  headerRange.setFontFamily("Plus Jakarta Sans");
  headerRange.setFontSize(10);
  headerRange.setFontWeight("bold");
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");

  // 6. SAMPLE TEST ENTRY (Row 9 — you can delete this row anytime)
  var sampleTime = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy, hh:mm a");
  sheet.getRange("A9:F9").setValues([[
    sampleTime,
    "Sample Guest Entry",
    "Attending",
    2,
    "Mehendi, Pradhanam, Haldi, Sangeeth, Wedding & Sumuhurtham",
    "Warmest blessings to Dr. Alekhya & Hari Krishna!"
  ]]);
  formatDataRow(sheet, 9, "Attending");

  sheet.setFrozenRows(8);
  SpreadsheetApp.flush();
  return sheet;
}
