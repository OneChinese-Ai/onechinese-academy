/**
 * OneChinese booking backend (Google Apps Script, free). — version 4
 * - Saves each booking as a row in the "Bookings" sheet
 * - Saves the payment slip to a Google Drive folder
 * - Emails you when someone books
 * - Tells the website which time slots are already taken
 *
 * Setup: see apps-script/README.md
 */

const CONFIG = {
  SHEET_NAME: "Bookings",
  SLIP_FOLDER_NAME: "OneChinese - สลิปการโอน",
  // Must match the prices on the website (src/content/site.ts → courses)
  PRICES: { hsk: 600, hsk2: 500, business: 600, travel: 600, daily: 600 },
  // 10-hour package (src/content/site.ts → booking.package)
  PACKAGE: { hours: 10, price: 5500 },
  // Rows with this status free up their time slots again
  CANCELLED_STATUS: "ยกเลิก",
};

const HEADERS = [
  "เวลาที่จอง", "รหัสการจอง", "สถานะ", "ชื่อ", "เบอร์/LINE", "อีเมล", "คอร์ส",
  "วันและเวลาเรียน", "จำนวนชั่วโมง", "ยอดเงิน (บาท)", "สลิป", "ข้อความ", "ภาษา", "slots",
];
const COL = Object.fromEntries(HEADERS.map((h, i) => [h, i]));

/** Works both inside a Sheet (Extensions → Apps Script) and as a standalone script (creates the Sheet itself). */
function spreadsheet_() {
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty("SHEET_ID");
  if (id) return SpreadsheetApp.openById(id);
  const ss = SpreadsheetApp.create("OneChinese Bookings");
  props.setProperty("SHEET_ID", ss.getId());
  return ss;
}

/** Run once from the editor: creates the Sheet + slip folder and asks for permissions. */
function setup() {
  sheet_();
  const folders = DriveApp.getFoldersByName(CONFIG.SLIP_FOLDER_NAME);
  if (!folders.hasNext()) DriveApp.createFolder(CONFIG.SLIP_FOLDER_NAME);
  MailApp.getRemainingDailyQuota();
  Logger.log("พร้อมใช้งาน: " + spreadsheet_().getUrl());
}

function sheet_() {
  const ss = spreadsheet_();
  if (ss.getSpreadsheetTimeZone() !== "Asia/Bangkok") ss.setSpreadsheetTimeZone("Asia/Bangkok");
  let sh = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(CONFIG.SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sh.hideColumns(COL.slots + 1);
  }
  return sh;
}

/** Slot keys ("2026-12-08T13:00") taken by bookings that aren't cancelled. */
function bookedSlots_() {
  const sh = sheet_();
  const tz = sh.getParent().getSpreadsheetTimeZone();
  const rows = sh.getDataRange().getValues().slice(1);
  const taken = [];
  rows.forEach((r) => {
    if (String(r[COL["สถานะ"]]).trim() === CONFIG.CANCELLED_STATUS) return;
    const v = r[COL.slots];
    // Sheets may turn a single "2026-12-08T13:00" into a date: convert it back
    if (v && typeof v.getTime === "function") return taken.push(Utilities.formatDate(v, tz, "yyyy-MM-dd'T'HH:mm"));
    String(v || "").split(",").map((k) => k.trim()).filter(Boolean).forEach((k) => taken.push(k));
  });
  return taken;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  if (e.parameter.action === "slots") return json_({ slots: bookedSlots_() });
  return json_({ ok: true });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents);
    const slots = (b.slots || []).filter((k) => /^\d{4}-\d{2}-\d{2}T\d{2}:00$/.test(k));
    const price = CONFIG.PRICES[b.courseId];
    if (!slots.length || !price || !String(b.name || "").trim() || !String(b.phone || "").trim()) {
      return json_({ ok: false, error: "invalid" });
    }

    const taken = new Set(bookedSlots_());
    const clash = slots.filter((k) => taken.has(k));
    if (clash.length) return json_({ ok: false, error: "taken", taken: clash });

    const id = "OC" + Utilities.formatDate(new Date(), "Asia/Bangkok", "yyMMddHHmmss");
    const isPackage = b.plan === "package";
    if (isPackage && slots.length > CONFIG.PACKAGE.hours) return json_({ ok: false, error: "invalid" });
    const amount = isPackage ? CONFIG.PACKAGE.price : slots.length * price;

    let slipUrl = "";
    if (b.slip && b.slip.data) {
      const folders = DriveApp.getFoldersByName(CONFIG.SLIP_FOLDER_NAME);
      const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(CONFIG.SLIP_FOLDER_NAME);
      const blob = Utilities.newBlob(Utilities.base64Decode(b.slip.data), b.slip.type || "image/jpeg", `${id} ${b.name}.jpg`);
      slipUrl = folder.createFile(blob).getUrl();
    }

    const readable = slots
      .map((k) => `${k.slice(8, 10)}/${k.slice(5, 7)} ${k.slice(11, 16)}–${String(Number(k.slice(11, 13)) + 1).padStart(2, "0")}:00`)
      .join("\n");

    const row = [];
    row[COL["เวลาที่จอง"]] = new Date();
    row[COL["รหัสการจอง"]] = id;
    row[COL["สถานะ"]] = "รอตรวจสอบยอด";
    row[COL["ชื่อ"]] = b.name;
    row[COL["เบอร์/LINE"]] = b.phone;
    row[COL["อีเมล"]] = b.email || "";
    row[COL["คอร์ส"]] = b.course || b.courseId;
    row[COL["วันและเวลาเรียน"]] = readable;
    row[COL["จำนวนชั่วโมง"]] = slots.length;
    row[COL["ยอดเงิน (บาท)"]] = amount;
    row[COL["สลิป"]] = slipUrl;
    row[COL["ข้อความ"]] = b.note || "";
    row[COL["ภาษา"]] = b.lang || "";
    row[COL.slots] = "'" + slots.join(","); // leading ' keeps it as text
    sheet_().appendRow(row);

    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      subject: `📚 จองเรียนใหม่ ${b.name} — ${amount} บาท`,
      body:
        `รหัส: ${id}\nชื่อ: ${b.name}\nติดต่อ: ${b.phone} ${b.email || ""}\nคอร์ส: ${b.course}\n` +
        `เวลาเรียน:\n${readable}\n\nยอดเงิน: ${amount} บาท\nสลิป: ${slipUrl || "-"}\n` +
        `ข้อความ: ${b.note || "-"}\n\nอย่าลืมเช็กยอดในแอปธนาคารก่อนยืนยัน\n${spreadsheet_().getUrl()}`,
    });

    return json_({ ok: true, id });
  } catch (err) {
    return json_({ ok: false, error: "server", message: String(err) });
  } finally {
    lock.releaseLock();
  }
}
