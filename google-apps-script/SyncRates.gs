/**
 * Google Apps Script — Sync Clinic Rate List (Google Sheet -> rates.translated.json)
 *
 * Features:
 * - Zero API keys needed for translation (uses built-in Google LanguageApp.translate)
 * - Auto-assigns serialized UIDs (RATE-0001, RATE-0002, ...) when left blank
 * - Only translates new/changed English names (preserves manual Marathi/Hindi edits)
 * - Detects real changes using SHA-256 hash; skips writing if nothing changed
 * - Writes rates.translated.json to GitHub (auto-deploys static sites) AND/OR Google Drive
 * - Adds a custom "Clinic Rates" menu inside Google Sheets + daily 2 AM trigger helper
 *
 * Store secrets in Apps Script: Project Settings -> Script Properties:
 *   GITHUB_TOKEN     = Fine-grained GitHub PAT with Contents: Read & write on your repo
 *   DRIVE_FILE_ID    = (Optional) Existing Google Drive file ID for rates.translated.json
 *
 * Non-secret configuration below:
 */
const CONFIG = {
  SHEET_NAME: "Rates",
  CURRENCY: "INR",
  SYMBOL: "₹",
  EFFECTIVE_FROM: "2026-12-29", // Update when the overall fee schedule effective date changes
  TIMEZONE: "Asia/Kolkata",
  OUTPUT_FILE_NAME: "rates.translated.json",

  // GitHub destination (set GITHUB_OWNER & GITHUB_REPO to enable auto-commits)
  GITHUB_OWNER: "", // e.g. "your-username"
  GITHUB_REPO: "",  // e.g. "clinic-website"
  GITHUB_BRANCH: "main",
  GITHUB_PATH: "rates.translated.json",

  // Column indices (1-based) in the "Rates" sheet
  COL: {
    UID: 1,          // A: Auto-filled (e.g. RATE-0001)
    NAME_EN: 2,      // B: Service Name (English) — client edits this
    FEE: 3,          // C: Fee (number or text) — client edits this
    ACTIVE: 4,       // D: TRUE/FALSE checkbox (blank = TRUE)
    NAME_MR: 5,      // E: Marathi (auto-filled, client/doctor may edit)
    NAME_HI: 6,      // F: Hindi (auto-filled, client/doctor may edit)
    LAST_SOURCE: 7   // G: Internal helper column (auto-managed, can hide this column)
  }
};

const PROPS_KEYS = {
  HASH: "RATES_CONTENT_HASH",
  LAST_UPDATED: "RATES_LAST_UPDATED",
  DRIVE_FILE_ID: "DRIVE_FILE_ID",
  GITHUB_TOKEN: "GITHUB_TOKEN"
};

/**
 * Adds a simple menu in Google Sheets for manual testing & setup.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Clinic Rates")
    .addItem("Create / Format Sheet Headers", "initSheetHeaders")
    .addItem("Sync Now (Check & Update JSON)", "syncRatesToJson")
    .addItem("Enable Daily Sync (2 AM)", "setupDailyTrigger")
    .addToUi();
}

/**
 * Run once to create clean column headers and checkboxes for a new Sheet.
 */
function initSheetHeaders() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }

  const headers = [
    "UID (Auto)",
    "Service Name (English)",
    "Fee (₹)",
    "Active",
    "Marathi (Auto / Editable)",
    "Hindi (Auto / Editable)",
    "Last Translated Source (Hidden)"
  ];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
  sheet.setFrozenRows(1);

  // Add checkboxes for Active column (rows 2 to 200)
  const checkboxRule = SpreadsheetApp.newDataValidation().requireCheckbox().build();
  sheet.getRange(2, CONFIG.COL.ACTIVE, 199, 1).setDataValidation(checkboxRule);

  // Hide internal tracking column G so non-tech clients don't accidentally edit it
  sheet.hideColumns(CONFIG.COL.LAST_SOURCE);
  sheet.autoResizeColumns(1, 6);
}

/**
 * Run once to schedule automatic daily execution at ~2 AM IST.
 */
function setupDailyTrigger() {
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach((t) => {
    if (t.getHandlerFunction() === "syncRatesToJson") {
      ScriptApp.deleteTrigger(t);
    }
  });

  ScriptApp.newTrigger("syncRatesToJson")
    .timeBased()
    .everyDays(1)
    .atHour(2)
    .inTimezone(CONFIG.TIMEZONE)
    .create();

  Logger.log("Daily trigger scheduled for syncRatesToJson (~2:00 AM " + CONFIG.TIMEZONE + ").");
}

/**
 * Main sync function (called daily by trigger or manually via menu).
 */
function syncRatesToJson() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    throw new Error('Sheet "' + CONFIG.SHEET_NAME + '" not found. Run initSheetHeaders() first.');
  }

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    Logger.log("No data rows found in sheet.");
    return;
  }

  const numRows = lastRow - 1;
  const range = sheet.getRange(2, 1, numRows, CONFIG.COL.LAST_SOURCE);
  const values = range.getValues();

  // Track highest numeric UID so new rows get unique serialized UIDs
  let maxUidNum = 0;
  for (let i = 0; i < values.length; i++) {
    const rawUid = String(values[i][CONFIG.COL.UID - 1] || "").trim();
    const match = rawUid.match(/^RATE-(\d+)$/i);
    if (match) {
      maxUidNum = Math.max(maxUidNum, Number(match[1]));
    }
  }

  let sheetDirty = false;
  const items = [];

  for (let i = 0; i < values.length; i++) {
    const row = values[i];
    const nameEn = String(row[CONFIG.COL.NAME_EN - 1] || "").trim();
    if (!nameEn) continue; // Skip empty rows

    // 1. Auto-assign serialized UID if missing
    let uid = String(row[CONFIG.COL.UID - 1] || "").trim();
    if (!uid) {
      maxUidNum += 1;
      uid = "RATE-" + String(maxUidNum).padStart(4, "0");
      row[CONFIG.COL.UID - 1] = uid;
      sheetDirty = true;
    }

    // 2. Active check (blank or TRUE = included; FALSE = hidden from website)
    const activeCell = row[CONFIG.COL.ACTIVE - 1];
    const isActive =
      activeCell === "" ||
      activeCell === true ||
      String(activeCell).toLowerCase() === "true" ||
      String(activeCell).toLowerCase() === "yes" ||
      activeCell === 1;

    // 3. Auto-translate into Marathi & Hindi only if new, empty, or English text changed
    const lastSource = String(row[CONFIG.COL.LAST_SOURCE - 1] || "").trim();
    let nameMr = String(row[CONFIG.COL.NAME_MR - 1] || "").trim();
    let nameHi = String(row[CONFIG.COL.NAME_HI - 1] || "").trim();
    const sourceChanged = lastSource !== nameEn;

    if (sourceChanged || !nameMr) {
      nameMr = LanguageApp.translate(nameEn, "en", "mr");
      row[CONFIG.COL.NAME_MR - 1] = nameMr;
      sheetDirty = true;
    }
    if (sourceChanged || !nameHi) {
      nameHi = LanguageApp.translate(nameEn, "en", "hi");
      row[CONFIG.COL.NAME_HI - 1] = nameHi;
      sheetDirty = true;
    }
    if (sourceChanged) {
      row[CONFIG.COL.LAST_SOURCE - 1] = nameEn;
      sheetDirty = true;
    }

    if (!isActive) continue;

    // 4. Parse fee (numeric if plain number, otherwise keep formatted text)
    const rawFee = row[CONFIG.COL.FEE - 1];
    let fee = rawFee;
    if (typeof rawFee === "string") {
      const cleaned = rawFee.replace(/[₹,\s]/g, "");
      if (cleaned !== "" && !Number.isNaN(Number(cleaned))) {
        fee = Number(cleaned);
      } else {
        fee = rawFee.trim();
      }
    }

    items.push({
      uid: uid,
      name: nameEn,
      mr: nameMr,
      hi: nameHi,
      fee: fee
    });
  }

  // Write back auto-assigned UIDs and translations to the Sheet
  if (sheetDirty) {
    range.setValues(values);
  }

  // Build canonical payload (excluding generatedAt so hash detects real changes only)
  const canonicalPayload = {
    currency: CONFIG.CURRENCY,
    symbol: CONFIG.SYMBOL,
    effectiveFrom: CONFIG.EFFECTIVE_FROM,
    items: items
  };
  const newHash = sha256Hex(JSON.stringify(canonicalPayload));

  const props = PropertiesService.getScriptProperties();
  const prevHash = props.getProperty(PROPS_KEYS.HASH) || "";

  if (newHash === prevHash) {
    Logger.log("No changes detected (" + items.length + " items). Skipping JSON write.");
    return;
  }

  const todayIso = Utilities.formatDate(new Date(), CONFIG.TIMEZONE, "yyyy-MM-dd");
  const fullPayload = {
    currency: CONFIG.CURRENCY,
    symbol: CONFIG.SYMBOL,
    effectiveFrom: CONFIG.EFFECTIVE_FROM,
    lastUpdated: todayIso,
    provider: "google-apps-script",
    generatedAt: new Date().toISOString(),
    items: items
  };
  const jsonString = JSON.stringify(fullPayload, null, 2) + "\n";

  // Write to configured destinations
  let wroteSomewhere = false;

  if (CONFIG.GITHUB_OWNER && CONFIG.GITHUB_REPO) {
    const token = props.getProperty(PROPS_KEYS.GITHUB_TOKEN);
    if (!token) {
      throw new Error("Set GITHUB_TOKEN in Apps Script Project Settings -> Script Properties.");
    }
    writeJsonToGitHub(jsonString, token, todayIso);
    wroteSomewhere = true;
  }

  const driveFileId = props.getProperty(PROPS_KEYS.DRIVE_FILE_ID);
  if (driveFileId) {
    writeJsonToDrive(driveFileId, jsonString);
    wroteSomewhere = true;
  }

  // If neither GitHub nor an existing Drive file ID is set, create a Drive file once
  if (!wroteSomewhere) {
    const file = DriveApp.createFile(CONFIG.OUTPUT_FILE_NAME, jsonString, MimeType.PLAIN_TEXT);
    props.setProperty(PROPS_KEYS.DRIVE_FILE_ID, file.getId());
    Logger.log("Created Drive file: " + file.getUrl() + " (ID saved to Script Properties).");
  }

  props.setProperty(PROPS_KEYS.HASH, newHash);
  props.setProperty(PROPS_KEYS.LAST_UPDATED, todayIso);
  Logger.log("Synced " + items.length + " items -> " + CONFIG.OUTPUT_FILE_NAME);
}

/**
 * Updates an existing Google Drive file in place.
 */
function writeJsonToDrive(fileId, jsonString) {
  const file = DriveApp.getFileById(fileId);
  file.setContent(jsonString);
  Logger.log("Updated Google Drive file: " + file.getName() + " (" + fileId + ")");
}

/**
 * Commits rates.translated.json to GitHub via Contents API (UTF-8 safe Base64).
 */
function writeJsonToGitHub(jsonString, token, todayIso) {
  const apiUrl =
    "https://api.github.com/repos/" +
    encodeURIComponent(CONFIG.GITHUB_OWNER) + "/" +
    encodeURIComponent(CONFIG.GITHUB_REPO) + "/contents/" +
    CONFIG.GITHUB_PATH.split("/").map(encodeURIComponent).join("/");

  const headers = {
    Authorization: "Bearer " + token,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };

  // Get current file SHA if it already exists
  let existingSha = null;
  const getRes = UrlFetchApp.fetch(
    apiUrl + "?ref=" + encodeURIComponent(CONFIG.GITHUB_BRANCH),
    { method: "get", headers: headers, muteHttpExceptions: true }
  );
  if (getRes.getResponseCode() === 200) {
    existingSha = JSON.parse(getRes.getContentText()).sha;
  } else if (getRes.getResponseCode() !== 404) {
    throw new Error("GitHub GET failed (" + getRes.getResponseCode() + "): " + getRes.getContentText());
  }

  const body = {
    message: "chore: update clinic rates (" + todayIso + ")",
    content: Utilities.base64Encode(jsonString, Utilities.Charset.UTF_8),
    branch: CONFIG.GITHUB_BRANCH
  };
  if (existingSha) body.sha = existingSha;

  const putRes = UrlFetchApp.fetch(apiUrl, {
    method: "put",
    contentType: "application/json",
    headers: headers,
    payload: JSON.stringify(body),
    muteHttpExceptions: true
  });

  if (putRes.getResponseCode() !== 200 && putRes.getResponseCode() !== 201) {
    throw new Error("GitHub PUT failed (" + putRes.getResponseCode() + "): " + putRes.getContentText());
  }
  Logger.log("Committed " + CONFIG.GITHUB_PATH + " to GitHub branch " + CONFIG.GITHUB_BRANCH);
}

/**
 * Computes lowercase hex SHA-256 hash using UTF-8 bytes.
 */
function sha256Hex(text) {
  const bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    text,
    Utilities.Charset.UTF_8
  );
  return bytes
    .map((b) => (b < 0 ? b + 256 : b).toString(16).padStart(2, "0"))
    .join("");
}
