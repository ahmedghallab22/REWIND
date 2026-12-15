const SHEET_NAME = "السجل";

const HEADERS = [
  "التاريخ والوقت",
  "الاسم الثلاثي",
  "الكود العشوائي",
  "عدد المحاولات",
  "حالة الدريس كود",
  "مخالفات الدريس كود",
  "سكور الإشارات",
  "أخطاء الإشارات",
  "استقرار البث (%)",
  "مانشيت المالتي فيرس",
  "ملخص القرارات"
];

function normalizeName_(name) {
  return String(name || "").trim().replace(/\s+/g, " ");
}

function getOrCreateLogSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(rawBody);

    const sheet = getOrCreateLogSheet_();
    const normalizedName = normalizeName_(data.fullName);

    // Count previous attempts in Column B (index 2) after trim & whitespace normalization
    let previousAttempts = 0;
    const lastRow = sheet.getLastRow();
    if (lastRow > 1 && normalizedName) {
      const nameValues = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
      for (let i = 0; i < nameValues.length; i++) {
        if (normalizeName_(nameValues[i][0]) === normalizedName) {
          previousAttempts++;
        }
      }
    }

    const attemptCount = previousAttempts + 1;
    const egyptTimestamp = Utilities.formatDate(
      new Date(),
      "Africa/Cairo",
      "yyyy-MM-dd HH:mm:ss"
    );

    const dressStatus = data.dressCodeStatus === "مخالف" ? "مخالف" : "التزام كامل";
    const dressViolations = data.dressCodeViolations
      ? String(data.dressCodeViolations).trim()
      : "لا يوجد";

    const row = [
      egyptTimestamp,                                // 1. التاريخ والوقت (بتوقيت مصر)
      normalizedName,                                // 2. الاسم الثلاثي
      String(data.attemptCode || ""),                // 3. الكود العشوائي
      attemptCount,                                  // 4. عدد المحاولات
      dressStatus,                                   // 5. حالة الدريس كود
      dressViolations || "لا يوجد",                  // 6. مخالفات الدريس كود
      Number(data.signalScore || 0),                 // 7. سكور الإشارات (من 9)
      Number(data.signalErrors || 0),                // 8. أخطاء الإشارات
      Number(data.stability || 0),                   // 9. استقرار البث (%)
      String(data.headline || ""),                   // 10. مانشيت المالتي فيرس
      String(data.decisionsSummary || "")            // 11. ملخص القرارات
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok", attemptCount: attemptCount }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ready", service: "YLY REWIND Logger" }))
    .setMimeType(ContentService.MimeType.JSON);
}
