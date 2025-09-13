# تحليل شامل لحسابات ومعادلات المرحلة الثانية

## الجداول المُنشأة في المرحلة الثانية (10 جداول):

### 1. **LF_MVPOL** - العقد الرئيسي (138 عمود)
### 2. **MVPOL** - العقد الرئيسي الموسع (143 عمود) 
### 3. **LF_MVPOLASR** - ربط العقد بالمؤمن له  
### 4. **LF_MVPOLBENEF** - المستفيدين
### 5. **LF_MVPOLCOVER** - تغطيات العقد
### 6. **LF_MVPOLTXT** - نصوص العقد
### 7. **LF_POLICY** - السياسة الأساسية (105 عمود)
### 8. **POLICY** - السياسة الموسعة (110 عمود)
### 9. **LF_POLICYCOVER** - تغطيات السياسة
### 10. **LF_POLICYTXT** - نصوص السياسة

---

## تصنيف القيم حسب المصدر:

### 🔢 **القيم الثابتة (System Constants)**
```javascript
const CONSTANTS = {
  MVP_BR: '001',           // كود الفرع
  MVP_SCT: 'LD',          // كود القسم  
  MVP_CERT: 0,            // رقم الشهادة
  MVP_ENDNUM: 0,          // رقم التعديل
  MVP_TYPE: 'N',          // نوع العقد
  MVP_STATUS: 'N',        // حالة العقد
  MVP_CT: 'L',            // نوع التأمين
  MVP_RENEWABLE: 'N',     // قابلية التجديد
  MVP_GRPOLICY: 'N',      // عقد جماعي
  MVP_CNTRY: '001',       // كود الدولة
  MVP_SUMINS_CUR: '000',  // عملة مبلغ التأمين
  MVP_PRM_CUR: '000',     // عملة القسط
  MVP_SUMINS_CURRATE: 1,  // سعر صرف مبلغ التأمين
  MVP_PRM_CURRATE: 1,     // سعر صرف القسط
  MVP_PYMMODE: '00',      // طريقة الدفع
  MVP_NBRASR: 1,          // عدد المؤمن لهم
  MVP_DURPOL: 2,          // مدة العقد
  MVP_DURPRM: 2,          // مدة القسط
  POL_ARABIC: 'Y',        // اللغة العربية
  POL_STATUS: 'A'         // حالة السياسة - نشطة
};
```

### 🔄 **القيم المولدة من TBLSERNUM**
```javascript
// من TBLSERNUM حيث TSR_CODE = 'POL001'
const pol_num = getNextSequence('POL001'); // = 14357

// يُستخدم في جميع الجداول:
MVP_NUM = pol_num;      // 14357
POL_NUM = pol_num;      // 14357
MVPA_NUM = pol_num;     // 14357
MVPB_NUM = pol_num;     // 14357
MVPCV_NUM = pol_num;    // 14357
```

### 🔗 **القيم المرتبطة من المرحلة الأولى**
```javascript
// من جداول المرحلة الأولى (insured, insuredadr)
const asr_code = 921863;     // ASR_CODE من جدول insured
const asra_key = '09218631'; // ASRA_KEY من جدول insuredadr

// يُستخدم في جداول المرحلة الثانية:
MVP_ASR = asr_code;          // 921863
MVP_POLHOLD = asr_code;      // 921863 (نفس المؤمن له)
MVP_ASRADR = asra_key;       // '09218631'
POL_ASR = asr_code;          // 921863
POL_ASRADR = asra_key;       // '09218631'
MVPA_ASR = asr_code;         // 921863
```

### 📊 **القيم المستوردة من ملف Excel**
```javascript
// من الملف الأصلي
MVP_SUMINS = excel.SUMINS;              // 9259291
MVP_BRK = excel.broker_code;            // 31015 (كود الوسيط)
MVP_DATEEFF = convertDate(excel.MVP_EFFDATE);  // تاريخ السريان
MVP_DATEDUE = calculateEndDate(MVP_DATEEFF, MVP_DURPOL); // تاريخ الانتهاء
MVP_DATEISS = getCurrentDate();         // تاريخ الإصدار (اليوم)
```

### 🧮 **القيم المحسوبة - Keys وIdentifiers**
```javascript
// معادلات إنشاء الـ Keys
function generateMVP_KEY(br, sct, num, cert) {
  return br + sct + num.toString().padStart(5, '0') + cert.toString().padStart(5, '0');
}

function generateMVP_ENDKEY(br, sct, num, cert, endnum) {
  return br + sct + num.toString().padStart(5, '0') + 
         cert.toString().padStart(5, '0') + endnum.toString().padStart(5, '0');
}

// التطبيق:
MVP_KEY = generateMVP_KEY('001', 'LD', 14357, 0);     // '001LD01435700000'
MVP_ENDKEY = generateMVP_ENDKEY('001', 'LD', 14357, 0, 0); // '001LD014357000000000'

// نفس المنطق لباقي الجداول:
POL_KEY = MVP_KEY;                    // '001LD01435700000'
MVPA_ENDKEY = MVP_ENDKEY;            // '001LD014357000000000'
MVPA_KEY = MVP_KEY;                  // '001LD01435700000'
MVPB_ENDKEY = MVP_ENDKEY;            // '001LD014357000000000'
MVPB_KEY = MVP_KEY;                  // '001LD01435700000'
```

### 💰 **القيم المحسوبة - المالية (المعادلات الصحيحة)**
```javascript
// دالة التقريب لأكبر 100
function roundUpToNext100(amount) {
  return Math.ceil(amount / 100) * 100;
}

// حساب القسط الأساسي حسب المدة
function calculateBasicPremium(sumins, duration) {
  let rate;
  switch(duration) {
    case 1: rate = 0.01; break;  // 1% للسنة الواحدة
    case 2: rate = 0.02; break;  // 2% للسنتين
    case 3: rate = 0.03; break;  // 3% للثلاث سنوات
    default: rate = 0.02;        // افتراضي 2%
  }
  return Math.round(sumins * rate);
}

// حساب جميع الطوابع والرسوم
function calculateAllFees(sumins, duration) {
  // القسط الأساسي
  const prmnet = calculateBasicPremium(sumins, duration);
  
  // الطوابع والرسوم
  const stampprop = roundUpToNext100(prmnet * 0.01);        // الطابع النسبي: 1% مقرب لأكبر 100
  const taxreconst = roundUpToNext100(stampprop * 0.10) + 700;  // طابع إعادة الإعمار: 10% من الطابع النسبي + 700
  const taxlocal = roundUpToNext100(stampprop * 0.05) + 500;    // طابع الإدارة المحلية: 5% من الطابع النسبي + 500
  
  // القيم الثابتة
  const wareffort = 600;           // المجهود الحربي (ثابت)
  const martyr = 400;              // صندوق الشهداء (ثابت)  
  const stampfix = 5000;           // الرسوم الثابتة
  
  // الإجمالي
  const prmtot = prmnet + stampprop + taxreconst + taxlocal + wareffort + martyr + stampfix;
  
  return {
    prmnet,        // 185,186
    stampprop,     // 1,900
    taxreconst,    // 900  
    taxlocal,      // 600 (هذا ما يظهر كـ TAX في البيانات)
    wareffort,     // 600
    martyr,        // 400
    stampfix,      // 5,000
    prmtot         // 194,586
  };
}

// حساب العمولة
function calculateCommission(prmnet, rate = 12.5) {
  return Math.round(prmnet * rate / 100); // 23149
}

// التطبيق على البيانات الحقيقية:
const fees = calculateAllFees(9259291, 2); // مبلغ التأمين، المدة سنتين
MVP_PRMNET = fees.prmnet;           // 185,186
MVP_PRMPRORATA = fees.prmnet;       // 185,186 (نفس القسط)
MVP_STAMPPROP = fees.stampprop;     // 1,900
MVP_TAXRECONST = fees.taxreconst;   // 900 (ضريبة الإعمار)
MVP_TAX = fees.taxlocal;            // 600 (طابع الإدارة المحلية)
MVP_WAREFFORT = fees.wareffort;     // 600 (المجهود الحربي)
MVP_MARTYR = fees.martyr;           // 400 (صندوق الشهداء)
MVP_STAMPFIX = fees.stampfix;       // 5,000
MVP_PRMTOT = fees.prmtot;           // 194,586
MVP_COMAMNT = calculateCommission(MVP_PRMNET); // 23,149
MVP_COMRATE1 = 12.5;                // معدل العمولة

// التحقق من الحسابات:
console.log('التفصيل:');
console.log('القسط الأساسي:', fees.prmnet);              // 185,186
console.log('الطابع النسبي:', fees.stampprop);           // 1,900
console.log('طابع إعادة الإعمار:', fees.taxreconst);     // 900
console.log('طابع الإدارة المحلية:', fees.taxlocal);     // 600
console.log('المجهود الحربي:', fees.wareffort);         // 600
console.log('صندوق الشهداء:', fees.martyr);             // 400
console.log('الرسوم الثابتة:', fees.stampfix);          // 5,000
console.log('الإجمالي النهائي:', fees.prmtot);          // 194,586
```

### 📅 **معادلات التواريخ**
```javascript
// تحويل التواريخ من Excel date serial إلى تاريخ عادي
function convertExcelDate(serial) {
  const excelEpoch = new Date(1900, 0, 1);
  const jsDate = new Date(excelEpoch.getTime() + (serial - 2) * 86400000);
  return jsDate;
}

// حساب تاريخ الانتهاء
function calculateEndDate(startDate, durationYears) {
  const endDate = new Date(startDate);
  endDate.setFullYear(endDate.getFullYear() + durationYears);
  return endDate;
}

// التطبيق:
MVP_DATEEFF = convertExcelDate(45714);  // 14/03/2025 تاريخ السريان
MVP_DATEDUE = calculateEndDate(MVP_DATEEFF, 2); // 14/03/2027 تاريخ الانتهاء
MVP_DATEISS = new Date();               // تاريخ الإصدار (اليوم)
```

### 🔄 **السلاسل المترابطة (Serial Numbers)**
```javascript
// في جدول LF_MVPOLBENEF
MVPB_SERNUM = 1; // رقم تسلسلي للمستفيد (يبدأ من 1)

// في جدول LF_MVPOLCOVER  
MVPCV_SERNUM = 1; // رقم تسلسلي للتغطية (يبدأ من 1)
```

## الجداول الإضافية المكتشفة:

### 📊 **MVPOL (الجدول الموسع) - 143 عمود**
```javascript
// حقول إضافية في MVPOL غير موجودة في LF_MVPOL:
const MVPOL_ADDITIONAL_FIELDS = {
  // تواريخ مفصلة أكثر
  MVP_ISSDATE: 45741,        // تاريخ الإصدار منفصل
  MVP_ENDEFFDATE: 45714,     // تاريخ نفاذ التعديل  
  MVP_ENDDUEDATE: 46444,     // تاريخ انتهاء التعديل
  MVP_EFFDATE: 45714,        // تاريخ النفاذ
  MVP_DUEDATE: 46444,        // تاريخ الاستحقاق
  
  // معدلات مبسطة
  MVP_COMRATE: 12.5,         // معدل عمولة مبسط (بدلاً من COMRATE1-6)
  MVP_DISCRATE: 0,           // معدل خصم مبسط (بدلاً من DISCRATE1-6)
  
  // حقول التشغيل والإدارة
  MVP_ACCEPT: 'N',           // حالة القبول
  MVP_PRMUNIFLG: 'N',        // علم توحيد الأقساط
  MVP_FACTFLG: 'N',          // علم الفواتير
  MVP_PASS: 'N',             // علم المرور
  MVP_AUH: 'N',              // تفويض
  
  // مفاتيح التاريخ
  MVP_ENDKEYH: null,         // مفتاح تاريخي للتعديل
  MVP_POLKEYH: null,         // مفتاح تاريخي للوثيقة
  MVP_OLDKEYH: null,         // مفتاح تاريخي قديم
  
  // ربط مع جداول أخرى
  MVP_M_SCT: null,           // قسم رئيسي
  MVP_M_NUM: null,           // رقم رئيسي
  MVP_M_CERT: null,          // شهادة رئيسية
  MVP_M_KEY: null,           // مفتاح رئيسي
  
  // إدارة الوسطاء
  MVP_TRSF_BRK: null,        // وسيط محول
  MVP_TRSF_DATE: null,       // تاريخ التحويل
  MVP_BRKTYPE: null,         // نوع الوسيط
  
  // المناطق والمجموعات
  MVP_ZONE: null,            // المنطقة
  MVP_L_AGEN: null,          // وكيل حياة
  MVP_L_GRP: null,           // مجموعة حياة
  MVP_L_CODE: null,          // كود حياة
  
  // الأرباح والمشاريع
  MVP_PROFITMARKET: null,    // ربح السوق
  MVP_PRD_BR: null,          // فرع المنتج
  MVP_PRD_PRD: null,         // كود المنتج
  MVP_PRD_NUM: null,         // رقم المنتج
  MVP_PRD_CERT: null,        // شهادة المنتج
  MVP_PRD_ENDNUM: null,      // رقم تعديل المنتج
  MVP_PRD_ENDKEY: null,      // مفتاح تعديل المنتج
  MVP_PRD_KEY: null,         // مفتاح المنتج
  
  // العمولات الثانوية
  MVP_2_SPECCOM: null,       // عمولة خاصة ثانوية
  MVP_2_STDCOMRATE: null,    // معدل عمولة معياري ثانوي
  MVP_2_COMRATE: null,       // معدل عمولة ثانوي
  MVP_2_COMAMNT: null,       // مبلغ عمولة ثانوي
  MVP_2_COMAMNT_CV: null,    // مبلغ عمولة ثانوي بالعملة المحولة
  MVP_2_GENERATED: null,     // مولد ثانوي
  MVP_2_ENDNUM: null,        // رقم تعديل ثانوي
  
  // إجماليات
  MVP_TOTPRMTOT: 0,          // إجمالي الأقساط الكلي
  MVP_TOTPRMTOT_CV: 0,       // إجمالي الأقساط الكلي بالعملة المحولة
  
  // أخرى
  MVP_ORGFLG: null,          // علم المؤسسة
  MVP_MAIN_ENDNUM: null,     // رقم التعديل الرئيسي
  MVP_HSTKEY: null           // مفتاح التاريخ
};
```

### 📊 **POLICY (الجدول الموسع) - 110 عمود**
```javascript
// حقول إضافية في POLICY غير موجودة في LF_POLICY:
const POLICY_ADDITIONAL_FIELDS = {
  // ضرائب ورسوم إضافية
  POL_WAREFFORT: 600,        // جهد الحرب (ضريبة إضافية)
  POL_WAREFFORT_CV: 600,     // جهد الحرب بالعملة المحولة
  POL_TAXRECONST: 900,       // ضريبة الإعمار
  POL_TAXRECONST_CV: 900,    // ضريبة الإعمار بالعملة المحولة
  POL_MARTYR: 400,           // صندوق الشهداء
  POL_MARTYR_CV: 400,        // صندوق الشهداء بالعملة المحولة
  
  // تفاصيل العمولات (6 مستويات)
  POL_COMAMNT1: null,        // مبلغ عمولة مستوى 1
  POL_COMAMNT2: null,        // مبلغ عمولة مستوى 2
  POL_COMAMNT3: null,        // مبلغ عمولة مستوى 3
  POL_COMAMNT4: null,        // مبلغ عمولة مستوى 4
  POL_COMAMNT5: null,        // مبلغ عمولة مستوى 5
  POL_COMAMNT6: null,        // مبلغ عمولة مستوى 6
  
  // تفاصيل الخصومات (6 مستويات)
  POL_DISCOUNT1: null,       // خصم مستوى 1
  POL_DISCOUNT2: null,       // خصم مستوى 2
  POL_DISCOUNT3: null,       // خصم مستوى 3
  POL_DISCOUNT4: null,       // خصم مستوى 4
  POL_DISCOUNT5: null,       // خصم مستوى 5
  POL_DISCOUNT6: null,       // خصم مستوى 6
  
  // إدارة الدفعات
  POL_PAIDCOM: 0,            // عمولة مدفوعة
  POL_PAIDCOM_CV: 0,         // عمولة مدفوعة بالعملة المحولة
  POL_PAIDCOMFLG: 'N',       // علم العمولة المدفوعة
  
  // ضرائب الوسيط
  POL_BRKTAX: 0,             // ضريبة الوسيط
  POL_BRKTAX_CV: 0,          // ضريبة الوسيط بالعملة المحولة
  
  // الفوائد والرسوم الإضافية
  POL_SURFLG: 'N',           // علم الرسوم الإضافية
  POL_SURDATE: null,         // تاريخ الرسوم الإضافية
  POL_INTRATE: 0,            // معدل الفائدة
  POL_INT: 0,                // الفائدة
  POL_INT_CV: 0,             // الفائدة بالعملة المحولة
  
  // نظام المحاسبة
  POL_ACS: null,             // نظام المحاسبة
  POL_ACS_BKEY: null,        // مفتاح نظام المحاسبة
  POL_RECEIPT: 0,            // الإيصال
  
  // عنوان حامل الوثيقة
  POL_POLHOLDADR: null,      // عنوان حامل الوثيقة
  POL_SETTLED: 'N',          // مسوى
  
  // معلومات قديمة مفصلة
  POL_OLDNUM: 0,             // رقم قديم
  POL_OLDCERT: 0,            // شهادة قديمة
  POL_OLDKEY: '001LD00000000000', // مفتاح قديم
  POL_OLDYEAR: 0,            // سنة قديمة
  POL_OLDSCT: 'LD',          // قسم قديم
  
  // اللغة والخطابات
  POL_ARABIC: 'Y',           // اللغة العربية
  POL_LETTRE: ' ',           // الخطاب
  
  // المخاطر
  POL_RISK: '0'              // المخاطر
};
```

### 🧮 **ملخص المعادلات النهائية المصححة**
```javascript
// مثال التطبيق على البيانات الحقيقية
const SUMINS = 9259291;  // مبلغ التأمين
const DURATION = 2;      // مدة العقد (سنتين)

// خطوات الحساب:
// 1. القسط الأساسي = مبلغ التأمين × نسبة المدة
const PRMNET = Math.round(SUMINS * 0.02);  // 185,186

// 2. الطابع النسبي = 1% من القسط مقرب لأكبر 100
const STAMPPROP = roundUpToNext100(PRMNET * 0.01);  // 1,851.86 → 1,900

// 3. طابع إعادة الإعمار = 10% من الطابع النسبي مقرب لأكبر 100 + 700
const TAXRECONST = roundUpToNext100(STAMPPROP * 0.10) + 700;  // 190 → 200 + 700 = 900

// 4. طابع الإدارة المحلية = 5% من الطابع النسبي مقرب لأكبر 100 + 500
const TAX = roundUpToNext100(STAMPPROP * 0.05) + 500;  // 95 → 100 + 500 = 600

// 5. القيم الثابتة
const WAREFFORT = 600;    // المجهود الحربي
const MARTYR = 400;       // صندوق الشهداء  
const STAMPFIX = 5000;    // الرسوم الثابتة

// 6. الإجمالي النهائي
const PRMTOT = PRMNET + STAMPPROP + TAXRECONST + TAX + WAREFFORT + MARTYR + STAMPFIX;
// = 185,186 + 1,900 + 900 + 600 + 600 + 400 + 5,000 = 194,586

// خريطة الحقول في قاعدة البيانات:
MVP_PRMNET = 185186;      // القسط الأساسي
MVP_STAMPPROP = 1900;     // الطابع النسبي
MVP_TAXRECONST = 900;     // طابع إعادة الإعمار (في جدول POLICY)  
MVP_TAX = 600;            // طابع الإدارة المحلية
MVP_WAREFFORT = 600;      // المجهود الحربي (في جدول POLICY)
MVP_MARTYR = 400;         // صندوق الشهداء (في جدول POLICY)
MVP_STAMPFIX = 5000;      // الرسوم الثابتة
MVP_PRMTOT = 194586;      // الإجمالي النهائي
```

---

## ملخص معادلات المفاتيح الرئيسية:

### 🔑 **MVP_KEY Pattern:**
```
MVP_KEY = BR(3) + SCT(2) + NUM(5) + CERT(5)
Example: '001' + 'LD' + '14357' + '00000' = '001LD01435700000'
```

### 🔑 **MVP_ENDKEY Pattern:**
```
MVP_ENDKEY = BR(3) + SCT(2) + NUM(5) + CERT(5) + ENDNUM(5)
Example: '001' + 'LD' + '14357' + '00000' + '00000' = '001LD014357000000000'
```

### 🔗 **ASRA_KEY من المرحلة الأولى:**
```
ASRA_KEY = "0" + ASR_CODE + ASRA_SERNUM
Example: "0" + "921863" + "1" = "09218631"
```

---

## التحقق من ترابط البيانات:

```javascript
// التحقق من ربط المراحل
function validateStage2Data(stage1Data, stage2Data) {
  return {
    asr_link: stage2Data.MVP_ASR === stage1Data.ASR_CODE, // 921863
    asra_link: stage2Data.MVP_ASRADR === stage1Data.ASRA_KEY, // 09218631
    sumins_match: stage2Data.MVP_SUMINS === stage1Data.SUMINS_FROM_EXCEL, // 9259291
    dates_converted: stage2Data.dates_are_dd_mm_yyyy_format
  };
}
```