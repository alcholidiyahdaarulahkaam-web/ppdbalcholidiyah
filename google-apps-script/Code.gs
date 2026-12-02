/**
 * Google Apps Script Backend untuk Formulir PPDB Online PP. Al-Cholidiyah Daarul Ahkaam
 *
 * Cara Pasang:
 * 1. Buka Google Sheets Anda, pastikan ada sheet bernama "Data Santri Baru"
 *    (jika belum ada, script ini akan membuatnya otomatis beserta header kolom).
 * 2. Klik menu Extensions (Ekstensi) -> Apps Script.
 * 3. Hapus kode bawaan, tempel seluruh isi file ini, lalu klik Save.
 * 4. Klik Deploy -> New deployment -> pilih Type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Salin Web App URL yang muncul dan tempelkan ke GOOGLE_SCRIPT_WEBHOOK_URL di PpdbSection.tsx
 *    (atau di environment variable VITE_GOOGLE_SCRIPT_WEBHOOK_URL).
 */

const SHEET_NAME = "Data Santri Baru";

const HEADERS = [
  "Timestamp",
  "Nama Lengkap Calon Santri",
  "Tempat & Tanggal Lahir",
  "Jenis Kelamin",
  "Nama Ayah / Ibu / Wali",
  "Jenjang yang Dipilih",
  "No. WhatsApp Orang Tua",
  "Alamat Lengkap Rumah",
  "Panitia Tujuan WA",
  "Status Pendaftaran"
];

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", message: "Webhook PPDB aktif dan siap menerima data." }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    } else if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }

    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const payload = JSON.parse(rawBody);

    const timestampWib = Utilities.formatDate(
      new Date(),
      "Asia/Jakarta",
      "yyyy-MM-dd HH:mm:ss"
    );

    // Pastikan no_wa selalu diawali tanda petik tunggal (') agar angka 0 di depan tidak hilang
    const cleanPhone = String(payload.no_wa || "").trim().replace(/^'+/, "");
    const formattedPhone = cleanPhone ? "'" + cleanPhone : "";

    const newRow = [
      timestampWib,
      payload.nama_lengkap || "",
      payload.ttl || "",
      payload.jenis_kelamin || "",
      payload.nama_wali || "",
      payload.jenjang || "",
      formattedPhone,
      payload.alamat || "",
      payload.panitia_tujuan || "",
      "Baru"
    ];

    sheet.appendRow(newRow);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", message: "Data berhasil disimpan." }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
