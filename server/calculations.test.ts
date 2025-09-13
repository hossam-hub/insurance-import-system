// اختبارات وحدة للمعادلات المالية
import {
  roundUpToNext100,
  calculateBasicPremium,
  calculateAllFees,
  calculateCommission,
  convertExcelDate,
  calculateEndDate,
  formatDate,
  calculateAge,
  generateMVP_KEY,
  generateASRA_KEY
} from './calculations';

// Helper function للاختبارات
function assertExpected(actual: any, expected: any, message: string) {
  if (actual !== expected) {
    throw new Error(`${message}: Expected ${expected}, got ${actual}`);
  }
  console.log(`✅ ${message}: ${actual}`);
}

// اختبار تقريب الرقم لأكبر 100
console.log('\n=== اختبار دالة roundUpToNext100 ===');
assertExpected(roundUpToNext100(1850), 1900, 'تقريب 1850 لأكبر 100');
assertExpected(roundUpToNext100(1900), 1900, 'تقريب 1900 لأكبر 100 (بالضبط)');
assertExpected(roundUpToNext100(1901), 2000, 'تقريب 1901 لأكبر 100');
assertExpected(roundUpToNext100(50), 100, 'تقريب 50 لأكبر 100');

// اختبار حساب القسط الأساسي
console.log('\n=== اختبار دالة calculateBasicPremium ===');
assertExpected(calculateBasicPremium(1000000, 1), 10000, 'قسط أساسي لسنة واحدة (1%)');
assertExpected(calculateBasicPremium(1000000, 2), 20000, 'قسط أساسي لسنتين (2%)');
assertExpected(calculateBasicPremium(1000000, 3), 30000, 'قسط أساسي لثلاث سنوات (3%)');
assertExpected(calculateBasicPremium(1000000, 5), 20000, 'قسط أساسي لمدة غير معرّفة (افتراضي 2%)');

// اختبار حساب جميع الرسوم
console.log('\n=== اختبار دالة calculateAllFees ===');
const fees = calculateAllFees(10000000, 2);
console.log('جميع الرسوم لمبلغ 10 مليون و مدة سنتين:');
console.log(`- القسط الأساسي: ${fees.prmnet}`);
console.log(`- الطابع النسبي: ${fees.stampprop}`);
console.log(`- طابع إعادة الإعمار: ${fees.taxreconst}`);
console.log(`- طابع الإدارة المحلية: ${fees.taxlocal}`);
console.log(`- المجهود الحربي: ${fees.wareffort}`);
console.log(`- صندوق الشهداء: ${fees.martyr}`);
console.log(`- الرسوم الثابتة: ${fees.stampfix}`);
console.log(`- الإجمالي: ${fees.prmtot}`);

// التحقق من صحة المعادلات
assertExpected(fees.prmnet, 200000, 'القسط الأساسي');
assertExpected(fees.stampprop, roundUpToNext100(200000 * 0.01), 'الطابع النسبي');
assertExpected(fees.wareffort, 600, 'المجهود الحربي');
assertExpected(fees.martyr, 400, 'صندوق الشهداء');
assertExpected(fees.stampfix, 5000, 'الرسوم الثابتة');

// اختبار حساب العمولة
console.log('\n=== اختبار دالة calculateCommission ===');
assertExpected(calculateCommission(200000), 25000, 'عمولة افتراضية 12.5%');
assertExpected(calculateCommission(200000, 10), 20000, 'عمولة مخصصة 10%');
assertExpected(calculateCommission(100000, 15), 15000, 'عمولة مخصصة 15%');

// اختبار تحويل تاريخ Excel
console.log('\n=== اختبار دالة convertExcelDate ===');
const excelDate1 = convertExcelDate(45714); // 2025-03-14 approximately
const excelDate2 = convertExcelDate(44928); // 2023-01-01 approximately
console.log(`Excel serial 45714 = ${formatDate(excelDate1)}`);
console.log(`Excel serial 44928 = ${formatDate(excelDate2)}`);

// اختبار حساب تاريخ الانتهاء
console.log('\n=== اختبار دالة calculateEndDate ===');
const startDate = new Date(2025, 2, 14); // March 14, 2025
const endDate2Years = calculateEndDate(startDate, 2);
const endDate3Years = calculateEndDate(startDate, 3);
console.log(`تاريخ البداية: ${formatDate(startDate)}`);
console.log(`تاريخ الانتهاء (سنتان): ${formatDate(endDate2Years)}`);
console.log(`تاريخ الانتهاء (3 سنوات): ${formatDate(endDate3Years)}`);

// اختبار حساب العمر
console.log('\n=== اختبار دالة calculateAge ===');
const age1990 = calculateAge('15/05/1990');
const age1980 = calculateAge('22/08/1980');
console.log(`عمر مواليد 15/05/1990: ${age1990} سنة`);
console.log(`عمر مواليد 22/08/1980: ${age1980} سنة`);

// اختبار توليد مفاتيح العقود
console.log('\n=== اختبار توليد المفاتيح ===');
const mvpKey = generateMVP_KEY('001', 'LD', 14357, 0);
const asraKey = generateASRA_KEY(921863);
console.log(`مفتاح العقد: ${mvpKey}`);
console.log(`مفتاح المؤمن له: ${asraKey}`);
assertExpected(mvpKey.length, 15, 'طول مفتاح العقد');
assertExpected(asraKey.length, 8, 'طول مفتاح المؤمن له');

// اختبار شامل - سيناريو كامل
console.log('\n=== اختبار سيناريو كامل ===');
const testSumInsured = 8500000;
const testDuration = 2;
const testFees = calculateAllFees(testSumInsured, testDuration);
const testCommission = calculateCommission(testFees.prmnet);
const testStartDate = convertExcelDate(45714);
const testEndDate = calculateEndDate(testStartDate, testDuration);

console.log(`\nسيناريو: مبلغ التأمين ${testSumInsured}، مدة ${testDuration} سنة`);
console.log(`القسط الأساسي: ${testFees.prmnet}`);
console.log(`القسط الإجمالي: ${testFees.prmtot}`);
console.log(`العمولة: ${testCommission}`);
console.log(`تاريخ البداية: ${formatDate(testStartDate)}`);
console.log(`تاريخ الانتهاء: ${formatDate(testEndDate)}`);

// التحقق من منطقية النتائج
if (testFees.prmtot > testFees.prmnet) {
  console.log('✅ القسط الإجمالي أكبر من القسط الأساسي');
} else {
  throw new Error('خطأ: القسط الإجمالي يجب أن يكون أكبر من القسط الأساسي');
}

if (testCommission > 0 && testCommission < testFees.prmnet) {
  console.log('✅ العمولة في المدى المتوقع');
} else {
  throw new Error('خطأ: العمولة خارج المدى المتوقع');
}

console.log('\n🎉 جميع الاختبارات نجحت!');

export {};