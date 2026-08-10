/**
 * Generates the complete Google Apps Script (Code.gs) for SprintO CoWorking Space Google Sheets.
 * Handles sheet formatting, data validations, custom menu, and REST API Webhooks (doGet & doPost).
 */

export function generateSpintoAppsScriptCode(spreadsheetId: string = ""): string {
  return `/**
 * ==============================================================================
 * SPRINTO COWORKING SPACE - GOOGLE SHEETS AUTOMATION & FORMATTING SCRIPT
 * كود محرر تطبيقات جوجل (Google Apps Script) لتنسيق شيتات مساحة العمل SprintO
 * ==============================================================================
 * 
 * طريقة الاستخدام:
 * 1. افتح ملف جوجل شيت الخاص بك (Google Sheets).
 * 2. من القائمة العلوية اضغط على: التوسعات (Extensions) -> Apps Script.
 * 3. امسح أي كود موجود والمصق هذا الكود بالكامل.
 * 4. اضغط على حفظ (Save) ثم اضغط على "تشغيل" (Run) لدالة onOpen أو setupSpintoSheets.
 * 5. للنشر كـ Webhook: اضغط نشر (Deploy) -> نشر جديد (New Deployment) -> اختر Web App.
 *    - Execute as: Me (حسابك)
 *    - Who has access: Anyone (أي شخص)
 * 6. انسخ رابط الـ Web App وزوده في لوحة تحكم SprintO Admin.
 */

// ثيم ألوان SprintO
var SPRINTO_THEME = {
  headerBg: "#2e1065",      // بنفسجي داكن فاخر
  headerFg: "#ffffff",      // أبيض
  accentGold: "#fbbf24",    // ذهبي مميز
  zebraBg: "#faf5ff",       // خلفية بنفسجية ناعمة
  successBg: "#dcfce7",     // أخضر فاتح للمتاح
  successFg: "#15803d",
  warningBg: "#fef9c3",     // أصفر فاتح للمشغول
  warningFg: "#a16207",
  dangerBg: "#fee2e2",      // أحمر فاتح للصيانة
  dangerFg: "#b91c1c"
};

/**
 * دالة القائمة التلقائية عند فتح ملف جوجل شيت
 */
function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('🏁 أدوات SprintO Admin')
    .addItem('✨ تنسيق الشيتات وتطبيق الهوية', 'setupSpintoSheets')
    .addToUi();
}

/**
 * دالة التنسيق الرئيسية - تقوم بإنشاء وتنسيق الأقسام الرئيسية (Rooms, Services, VirtualOffices)
 */
function setupSpintoSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. قسم غرف الاجتماعات ومساحات العمل (Rooms)
  var roomsSheet = getOrCreateSheet(ss, "Rooms");
  setupRoomsSheet(roomsSheet);
  
  // 2. قسم الخدمات والمرافق (Services)
  var servicesSheet = getOrCreateSheet(ss, "Services");
  setupServicesSheet(servicesSheet);
  
  // 3. قسم باقات المكتب الافتراضي (VirtualOffices)
  var voSheet = getOrCreateSheet(ss, "VirtualOffices");
  setupVirtualOfficeSheet(voSheet);

  SpreadsheetApp.getUi().alert("✅ تم تنسيق جميع شيتات SprintO بنجاح وتجهيز البيانات للربط مع لوحة التحكم!");
}

/**
 * تنسيق شيت الغرف (Rooms)
 */
function setupRoomsSheet(sheet) {
  var headers = ["الكود (ID)", "اسم الغرفة/المساحة", "النوع (Type)", "السعة (أفراد)", "سعر الساعة (EGP)", "سعر اليوم (EGP)", "المميزات", "الوصف", "الحالة (Status)", "رابط الصورة", "آخر تحديث"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["ROOM-L1", "Lecture Room (كراسي بمسند)", "event_space", 30, 350, 2400, "WIFI مجاني, تكييف AC, White board", "قاعة محاضرات واسعة مجهزة بكراسي ذراع", "available", "https://images.unsplash.com/photo-1517502884422-41eaead166d4", new Date()]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("E2:F1000").setNumberFormat('"EGP "#,##0.00');
  sheet.getRange("D2:D1000").setHorizontalAlignment("center");
  sheet.getRange("I2:I1000").setHorizontalAlignment("center");
  
  var statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["available", "busy", "maintenance"], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange("I2:I1000").setDataValidation(statusRule);
  
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * تنسيق شيت الخدمات (Services)
 */
function setupServicesSheet(sheet) {
  var headers = ["الكود (ID)", "اسم الخدمة", "التصنيف", "طريقة الحساب", "السعر (EGP)", "مضمنة بالباقات؟", "الوصف", "الحالة", "آخر تحديث"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["SERV-WIFI", "WIFI (Free for All Services)", "tech", "free", 0, "نعم", "إنترنت فايبر فائق السرعة مجاني", "active", new Date()]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("E2:E1000").setNumberFormat('"EGP "#,##0.00');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * تنسيق شيت باقات المكتب الافتراضي (VirtualOffices)
 */
function setupVirtualOfficeSheet(sheet) {
  var headers = ["الكود (ID)", "اسم الباقة", "السعر الشهري (EGP)", "السعر السنوي (EGP)", "الوسام / المميزة", "قائمة المميزات", "الباقة الأكثر طلباً؟", "الحالة", "آخر تحديث"];
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.appendRow(["VO-STD", "Standard Package (الباقة القياسية للمكتب الافتراضي)", 1500, 15000, "الباقة الرسمية ⭐", "عنوان تجاري فاخر ورسمي للشركة معتمد", "نعم", "active", new Date()]);
  }
  
  formatHeaderRow(sheet, headers.length);
  sheet.getRange("C2:D1000").setNumberFormat('"EGP "#,##0.00');
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

/**
 * تطبيق تنسيق الهيدر والصف الأول
 */
function formatHeaderRow(sheet, colCount) {
  var headerRange = sheet.getRange(1, 1, 1, colCount);
  headerRange.setBackground(SPRINTO_THEME.headerBg);
  headerRange.setFontColor(SPRINTO_THEME.headerFg);
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 38);
}

/**
 * Webhook API Endpoints (GET & POST) للربط المباشر مع SprintO Admin Web App
 */
function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var data = {
    rooms: readSheetData(ss.getSheetByName("Rooms")),
    services: readSheetData(ss.getSheetByName("Services")),
    virtualOffices: readSheetData(ss.getSheetByName("VirtualOffices")),
    timestamp: new Date().toISOString()
  };
  
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var contents = JSON.parse(e.postData.contents);
    var action = contents.action;
    var data = contents.data;
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    
    if (action === "SYNC_ALL" && data) {
      if (data.rooms) writeRoomsData(ss.getSheetByName("Rooms"), data.rooms);
      if (data.services) writeServicesData(ss.getSheetByName("Services"), data.services);
      if (data.virtualOffices) writeVOData(ss.getSheetByName("VirtualOffices"), data.virtualOffices);
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "تم تحديث بيانات جوجل شيت بنجاح من SprintO Admin",
      timestamp: new Date().toISOString()
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}

function readSheetData(sheet) {
  if (!sheet || sheet.getLastRow() <= 1) return [];
  var values = sheet.getDataRange().getValues();
  var headers = values[0];
  var result = [];
  
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = row[j];
    }
    result.push(obj);
  }
  return result;
}

function writeRoomsData(sheet, rooms) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "اسم الغرفة/المساحة", "النوع (Type)", "السعة (أفراد)", "سعر الساعة (EGP)", "سعر اليوم (EGP)", "المميزات", "الوصف", "الحالة (Status)", "رابط الصورة", "آخر تحديث"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  rooms.forEach(function(room) {
    sheet.appendRow([
      room.id,
      room.name,
      room.type,
      room.capacity,
      room.hourlyPrice,
      room.dailyPrice,
      Array.isArray(room.features) ? room.features.join(", ") : room.features,
      room.description,
      room.status,
      room.image,
      room.updatedAt || new Date().toISOString()
    ]);
  });
}

function writeServicesData(sheet, services) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "اسم الخدمة", "التصنيف", "طريقة الحساب", "السعر (EGP)", "مضمنة بالباقات؟", "الوصف", "الحالة", "آخر تحديث"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  services.forEach(function(s) {
    sheet.appendRow([
      s.id,
      s.name,
      s.category,
      s.billingType,
      s.price,
      s.includedInPackages ? "نعم" : "لا",
      s.description,
      s.status,
      s.updatedAt || new Date().toISOString()
    ]);
  });
}

function writeVOData(sheet, packages) {
  if (!sheet) return;
  sheet.clearContents();
  var headers = ["الكود (ID)", "اسم الباقة", "السعر الشهري (EGP)", "السعر السنوي (EGP)", "الوسام / المميزة", "قائمة المميزات", "الباقة الأكثر طلباً؟", "الحالة", "آخر تحديث"];
  sheet.appendRow(headers);
  formatHeaderRow(sheet, headers.length);
  
  packages.forEach(function(vo) {
    sheet.appendRow([
      vo.id,
      vo.name,
      vo.monthlyPrice,
      vo.yearlyPrice,
      vo.badge || "",
      Array.isArray(vo.features) ? vo.features.join(", ") : vo.features,
      vo.isPopular ? "نعم" : "لا",
      vo.status,
      vo.updatedAt || new Date().toISOString()
    ]);
  });
}
`;
}
