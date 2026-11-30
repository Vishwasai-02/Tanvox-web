/**
 * ============================================================================
 * Tanvox Technologies Pvt. Ltd. - Website Contact Form Backend
 * File: Code.gs
 *
 * Target Google Spreadsheet:
 * URL: https://docs.google.com/spreadsheets/d/1RrBC-IVx1A_SXNKHKR5YEAbdIexyrK7DOipp_AWHbQ8/edit?gid=0#gid=0
 * Spreadsheet ID: 1RrBC-IVx1A_SXNKHKR5YEAbdIexyrK7DOipp_AWHbQ8
 * Destination Worksheet: First sheet (gid=0)
 * ============================================================================
 *
 * Spreadsheet Columns (Intelligently matched to existing sheet headers):
 * 1. Submission Date / Timestamp - Formatted submission date & time
 * 2. Full Name                   - Visitor's Full Name
 * 3. Email                       - Visitor's Work Email Address
 * 4. Phone Number                - Contact Phone / Mobile Number
 * 5. Company Name                - Organization / Company Name
 * 6. Subject                     - Primary Area of Interest / Subject
 * 7. Message                     - Project Details / Objectives & Scope
 *
 * Key Architecture & Security Features:
 * - Mutex write locking via LockService to prevent race conditions during concurrent writes.
 * - Rate limiting / submission throttling via CacheService.
 * - Honeypot spam trap detection.
 * - Formula injection prevention: sanitizes characters (=, +, -, @, \t, \r).
 * - Safe field length limits.
 * - Adaptive column mapper: checks row 1 headers and automatically aligns data into matching columns.
 * - Standard JSON output via ContentService.
 */

// Target Spreadsheet ID
var SPREADSHEET_ID = "1RrBC-IVx1A_SXNKHKR5YEAbdIexyrK7DOipp_AWHbQ8";

// Default column headers if the sheet is completely empty
var DEFAULT_HEADERS = [
  "Submission Date",
  "Full Name",
  "Email",
  "Phone Number",
  "Company Name",
  "Subject",
  "Message"
];

// Maximum allowed input lengths
var MAX_FIELD_LENGTHS = {
  fullName: 100,
  email: 120,
  phone: 30,
  companyName: 120,
  subject: 150,
  message: 3000
};

/**
 * Main Web App POST Handler
 * Receives contact form submissions from the Tanvox React website.
 *
 * @param {Object} e - Apps Script HTTP event object
 * @returns {TextOutput} JSON response
 */
function doPost(e) {
  var lock = LockService.getScriptLock();

  try {
    // Acquire exclusive script lock for up to 15 seconds to prevent concurrency collisions
    var lockAcquired = lock.tryLock(15000);
    if (!lockAcquired) {
      return createJsonResponse({
        status: "error",
        message: "Server is temporarily busy processing other requests. Please try again."
      });
    }

    // 1. Verify payload existence
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({
        status: "error",
        message: "Empty submission payload received."
      });
    }

    // 2. Parse payload safely
    var payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (parseError) {
      if (e.parameter && Object.keys(e.parameter).length > 0) {
        payload = e.parameter;
      } else {
        return createJsonResponse({
          status: "error",
          message: "Invalid JSON format in submission payload."
        });
      }
    }

    // 3. Spam Protection: Honeypot check
    // If hidden 'website_hp' was populated, it was submitted by an automated bot
    if (payload.website_hp && String(payload.website_hp).trim().length > 0) {
      return createJsonResponse({
        status: "success",
        message: "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon."
      });
    }

    // 4. Rate Limiting / Throttling (CacheService)
    var cache = CacheService.getScriptCache();
    var emailKey = "tnx_rate_" + (payload.email ? String(payload.email).toLowerCase().trim().replace(/[^a-z0-9]/g, "_") : "anon");
    if (cache.get(emailKey)) {
      return createJsonResponse({
        status: "error",
        message: "Too many requests. Please wait a few moments before submitting again."
      });
    }

    // 5. Extract, trim, and sanitize input fields
    var fullName = sanitizeValue(payload.fullName || payload.name, MAX_FIELD_LENGTHS.fullName);
    var email = sanitizeValue(payload.email, MAX_FIELD_LENGTHS.email);
    var phone = sanitizeValue(payload.phone || payload.phoneNumber, MAX_FIELD_LENGTHS.phone);
    var companyName = sanitizeValue(payload.companyName || payload.company, MAX_FIELD_LENGTHS.companyName);
    var subject = sanitizeValue(payload.subject || payload.serviceInterest, MAX_FIELD_LENGTHS.subject);
    var message = sanitizeValue(payload.message, MAX_FIELD_LENGTHS.message);

    // 6. Server-Side Validations
    if (!fullName) {
      return createJsonResponse({
        status: "error",
        message: "Full Name is required."
      });
    }

    if (!email) {
      return createJsonResponse({
        status: "error",
        message: "Email address is required."
      });
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return createJsonResponse({
        status: "error",
        message: "Invalid email address format. Please provide a valid work email."
      });
    }

    if (phone) {
      var phoneDigits = phone.replace(/[^0-9]/g, "");
      var phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9()]{5,20}$/;
      if (phoneDigits.length < 7 || phoneDigits.length > 15 || !phoneRegex.test(phone)) {
        return createJsonResponse({
          status: "error",
          message: "Invalid phone number format. Please check the entered phone number."
        });
      }
    }

    if (!message) {
      return createJsonResponse({
        status: "error",
        message: "Project Details / Message is required."
      });
    }

    if (!subject) {
      subject = "General Enquiry";
    }

    // 7. Locate destination Google Spreadsheet and first worksheet (gid=0)
    var sheet = getTargetSheet();
    if (!sheet) {
      return createJsonResponse({
        status: "error",
        message: "Could not access destination spreadsheet. Please verify SPREADSHEET_ID and permissions."
      });
    }

    // 8. Format submission timestamp using Spreadsheet Timezone
    var spreadsheet = sheet.getParent();
    var timezone = spreadsheet.getSpreadsheetTimeZone() || Session.getScriptTimeZone() || "GMT";
    var formattedDate = Utilities.formatDate(new Date(), timezone, "yyyy-MM-dd HH:mm:ss");

    // 9. Append enquiry row using adaptive column mapping
    var submissionData = {
      fullName: fullName,
      email: email,
      phone: phone,
      companyName: companyName,
      subject: subject,
      message: message
    };

    appendEnquiryRow(sheet, submissionData, formattedDate);

    // 10. Set throttle cache (10 seconds per email)
    cache.put(emailKey, "1", 10);

    // Return confirmed success JSON
    return createJsonResponse({
      status: "success",
      message: "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon."
    });

  } catch (err) {
    Logger.log("doPost Error: " + err.toString());
    return createJsonResponse({
      status: "error",
      message: "Unable to submit your enquiry due to a server error. Please try again."
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Handle GET requests
 * Useful to quickly verify that the Web App is deployed and reachable via a browser.
 */
function doGet(e) {
  var sheetInfo = "Unknown";
  try {
    var sheet = getTargetSheet();
    sheetInfo = sheet.getName() + " in '" + sheet.getParent().getName() + "'";
  } catch (err) {
    sheetInfo = "Error: " + err.message;
  }

  return createJsonResponse({
    status: "ok",
    service: "Tanvox Website Contact Form Apps Script API",
    spreadsheetId: SPREADSHEET_ID,
    destinationSheet: sheetInfo,
    timestamp: new Date().toISOString()
  });
}

/**
 * Connects to the destination Google Spreadsheet using SPREADSHEET_ID
 * and returns the first worksheet (gid=0).
 *
 * @returns {Sheet} First worksheet of target spreadsheet
 */
function getTargetSheet() {
  var spreadsheet = null;

  // 1. Primary method: Connect using Spreadsheet ID
  if (SPREADSHEET_ID && SPREADSHEET_ID.trim() !== "") {
    try {
      spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    } catch (idErr) {
      Logger.log("Could not open spreadsheet by ID: " + idErr.toString());
    }
  }

  // 2. Fallback: If script is container-bound to the spreadsheet
  if (!spreadsheet) {
    try {
      spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    } catch (activeErr) {
      Logger.log("No active container spreadsheet: " + activeErr.toString());
    }
  }

  if (!spreadsheet) {
    throw new Error("Unable to access spreadsheet with ID: " + SPREADSHEET_ID + ". Please verify ID and permissions.");
  }

  // Access the first worksheet (gid=0)
  var sheet = spreadsheet.getSheets()[0];

  // If the sheet is completely empty, initialize default headers
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(DEFAULT_HEADERS);
    formatHeaderRow(sheet, DEFAULT_HEADERS.length);
  }

  return sheet;
}

/**
 * Inserts the enquiry into the sheet, adapting to existing headers if present.
 *
 * @param {Sheet} sheet
 * @param {Object} data
 * @param {string} formattedDate
 */
function appendEnquiryRow(sheet, data, formattedDate) {
  var lastRow = sheet.getLastRow();
  var numCols = sheet.getLastColumn();

  // If sheet has existing headers in row 1, match columns dynamically
  if (lastRow > 0 && numCols > 0) {
    var rawHeaders = sheet.getRange(1, 1, 1, numCols).getValues()[0];
    var headers = rawHeaders.map(function(h) {
      return String(h).trim().toLowerCase();
    });

    var hasKnownHeader = headers.some(function(h) {
      return h.indexOf("name") !== -1 || h.indexOf("email") !== -1 || h.indexOf("message") !== -1;
    });

    if (hasKnownHeader) {
      var row = new Array(headers.length).fill("");
      for (var i = 0; i < headers.length; i++) {
        var h = headers[i];
        if (h.indexOf("date") !== -1 || h.indexOf("time") !== -1) {
          row[i] = formattedDate;
        } else if (h.indexOf("name") !== -1 && h.indexOf("company") === -1 && h.indexOf("org") === -1) {
          row[i] = data.fullName;
        } else if (h.indexOf("email") !== -1) {
          row[i] = data.email;
        } else if (h.indexOf("phone") !== -1 || h.indexOf("mobile") !== -1 || h.indexOf("contact") !== -1) {
          row[i] = data.phone || "N/A";
        } else if (h.indexOf("company") !== -1 || h.indexOf("org") !== -1) {
          row[i] = data.companyName || "N/A";
        } else if (h.indexOf("subject") !== -1 || h.indexOf("interest") !== -1) {
          row[i] = data.subject;
        } else if (h.indexOf("message") !== -1 || h.indexOf("detail") !== -1 || h.indexOf("scope") !== -1) {
          row[i] = data.message;
        } else {
          row[i] = "";
        }
      }
      sheet.appendRow(row);
      return;
    }
  }

  // Fallback: standard 7-column layout
  sheet.appendRow([
    formattedDate,
    data.fullName,
    data.email,
    data.phone || "N/A",
    data.companyName || "N/A",
    data.subject,
    data.message
  ]);
}

/**
 * Formats the header row with Tanvox indigo styling and proper column widths
 *
 * @param {Sheet} sheet
 * @param {number} colCount
 */
function formatHeaderRow(sheet, colCount) {
  var headerRange = sheet.getRange(1, 1, 1, colCount);
  headerRange.setFontWeight("bold");
  headerRange.setBackground("#4F46E5"); // Tanvox indigo brand color
  headerRange.setFontColor("#FFFFFF");
  headerRange.setHorizontalAlignment("center");
  sheet.setFrozenRows(1);

  // Set practical column widths for reading enquiries
  sheet.setColumnWidth(1, 170); // 1. Submission Date
  sheet.setColumnWidth(2, 180); // 2. Full Name
  sheet.setColumnWidth(3, 220); // 3. Email
  sheet.setColumnWidth(4, 160); // 4. Phone Number
  sheet.setColumnWidth(5, 180); // 5. Company Name
  sheet.setColumnWidth(6, 200); // 6. Subject
  sheet.setColumnWidth(7, 380); // 7. Message
}

/**
 * Sanitize input values:
 * - Trims whitespace
 * - Enforces maximum length
 * - Neutralizes formula injection risks (=, +, -, @, \t, \r)
 *
 * @param {*} val
 * @param {number} [maxLength]
 * @returns {string}
 */
function sanitizeValue(val, maxLength) {
  if (val === null || val === undefined) {
    return "";
  }
  var str = String(val).trim();

  if (maxLength && str.length > maxLength) {
    str = str.substring(0, maxLength);
  }

  // Spreadsheet formula injection mitigation:
  // Prepend single quote (') so spreadsheet engines parse as plain literal string
  if (/^[=+\-@\t\r]/.test(str)) {
    str = "'" + str;
  }

  return str;
}

/**
 * Helper to build JSON responses with proper ContentService MIME type
 *
 * @param {Object} data
 * @returns {TextOutput}
 */
function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Setup / Verification function
 * Run this function from the Apps Script editor toolbar to verify permissions and headers.
 */
function setup() {
  var sheet = getTargetSheet();
  Logger.log("Successfully connected to sheet: '" + sheet.getName() + "' in spreadsheet: '" + sheet.getParent().getName() + "'");
}
