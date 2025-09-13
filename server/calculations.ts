// دوال الحسابات المالية ومعالجة التواريخ

/**
 * تقريب الرقم لأكبر 100
 */
export function roundUpToNext100(amount: number): number {
  return Math.ceil(amount / 100) * 100;
}

/**
 * حساب القسط الأساسي حسب المدة
 */
export function calculateBasicPremium(sumins: number, duration: number): number {
  let rate: number;
  switch(duration) {
    case 1: 
      rate = 0.01; // 1% للسنة الواحدة
      break;
    case 2: 
      rate = 0.02; // 2% للسنتين
      break;
    case 3: 
      rate = 0.03; // 3% للثلاث سنوات
      break;
    default: 
      rate = 0.02; // افتراضي 2%
  }
  return Math.round(sumins * rate);
}

/**
 * حساب جميع الطوابع والرسوم
 */
export function calculateAllFees(sumins: number, duration: number) {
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
    prmnet,        // القسط الأساسي
    stampprop,     // الطابع النسبي
    taxreconst,    // طابع إعادة الإعمار
    taxlocal,      // طابع الإدارة المحلية (هذا ما يظهر كـ TAX في البيانات)
    wareffort,     // المجهود الحربي
    martyr,        // صندوق الشهداء
    stampfix,      // الرسوم الثابتة
    prmtot         // الإجمالي النهائي
  };
}

/**
 * حساب العمولة
 */
export function calculateCommission(prmnet: number, rate: number = 12.5): number {
  return Math.round(prmnet * rate / 100);
}

/**
 * تحويل Excel date serial إلى JavaScript Date
 */
export function convertExcelDate(serial: number): Date {
  // Excel تبدأ العد من 1899-12-30 (الصيغة الصحيحة)
  const base = new Date(Date.UTC(1899, 11, 30));
  return new Date(base.getTime() + serial * 86400000);
}

/**
 * حساب تاريخ الانتهاء
 */
export function calculateEndDate(startDate: Date, durationYears: number): Date {
  const endDate = new Date(startDate);
  endDate.setFullYear(endDate.getFullYear() + durationYears);
  return endDate;
}

/**
 * تنسيق التاريخ إلى dd/mm/yyyy
 */
export function formatDate(date: Date): string {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

/**
 * حساب العمر من تاريخ الميلاد
 */
export function calculateAge(birthDate: string): number {
  // تحويل تاريخ الميلاد من صيغة dd/mm/yyyy
  const [day, month, year] = birthDate.split('/').map(Number);
  const birth = new Date(year, month - 1, day);
  const today = new Date();
  
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
}

/**
 * إنشاء مفتاح العقد
 */
export function generateMVP_KEY(br: string, sct: string, num: number, cert: number): string {
  return br + sct + num.toString().padStart(5, '0') + cert.toString().padStart(5, '0');
}

/**
 * إنشاء المفتاح الموسع للعقد
 */
export function generateMVP_ENDKEY(br: string, sct: string, num: number, cert: number, endnum: number): string {
  return br + sct + num.toString().padStart(5, '0') + 
         cert.toString().padStart(5, '0') + endnum.toString().padStart(5, '0');
}

/**
 * إنشاء ASRA_KEY
 */
export function generateASRA_KEY(asrCode: number): string {
  return '0' + asrCode.toString() + '1';
}

/**
 * إنشاء رقم هوية عشوائي للاختبار
 */
export function generateRandomIdentityNumber(): string {
  const prefix = '012345678';
  const suffix = Math.floor(Math.random() * 100).toString().padStart(2, '0');
  return prefix + suffix;
}

/**
 * إنشاء رقم هاتف عشوائي للاختبار
 */
export function generateRandomPhoneNumber(): string {
  const prefixes = ['0944', '0933', '0955', '0966'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const suffix = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  return prefix + suffix;
}

/**
 * إنشاء عنوان عشوائي للاختبار
 */
export function generateRandomAddress(): string {
  const cities = ['دمشق', 'حلب', 'حمص', 'حماة', 'اللاذقية', 'طرطوس', 'درعا', 'السويداء'];
  const districts = ['المزة', 'الجميلية', 'الحمدانية', 'الزهراء', 'القصور', 'البحصة', 'الصالحية', 'المهاجرين'];
  
  const city = cities[Math.floor(Math.random() * cities.length)];
  const district = districts[Math.floor(Math.random() * districts.length)];
  
  return `${city} - ${district}`;
}

/**
 * إنشاء اسم عشوائي للاختبار
 */
export function generateRandomName(): string {
  const firstNames = ['محمد', 'أحمد', 'علي', 'حسن', 'خالد', 'عمر', 'يوسف', 'إبراهيم', 'فاطمة', 'عائشة', 'خديجة', 'مريم', 'زينب', 'سارة', 'نور', 'ليلى'];
  const middleNames = ['أحمد', 'محمد', 'علي', 'حسن', 'خالد', 'عمر', 'يوسف', 'إبراهيم', 'سعد', 'ماهر', 'طارق', 'وليد'];
  const lastNames = ['الأحمد', 'المحمد', 'العلي', 'الحسن', 'الخالد', 'العمر', 'اليوسف', 'الإبراهيم', 'السعد', 'الماهر', 'الطارق', 'الوليد'];
  
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const middleName = middleNames[Math.floor(Math.random() * middleNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  
  return `${firstName} ${middleName} ${lastName}`;
}

/**
 * ثوابت النظام
 */
export const SYSTEM_CONSTANTS = {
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
  POL_STATUS: 'A',        // حالة السياسة - نشطة
  SEQUENCE_CODE: 'POL001' // كود التسلسل
};