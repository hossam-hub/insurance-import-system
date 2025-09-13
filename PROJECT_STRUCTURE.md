# 🏗️ مخطط مشروع نظام استيراد ملفات التأمين

## 📋 نظرة عامة
تطبيق ويب متكامل لاستيراد ومعالجة ملفات Excel الخاصة بالتأمين وإدراجها في قاعدة بيانات Oracle. يدعم اللغة العربية مع تخطيط RTL ويحتوي على مرحلتين: إنشاء المؤمن لهم وإنشاء العقود مع 10 جداول مترابطة.

## 🛠️ التقنيات المستخدمة

### Frontend
- **React** - إطار العمل الأساسي
- **TypeScript** - للأمان في الأكواد
- **Tailwind CSS** - للتصميم والتنسيق
- **Shadcn/ui** - مكونات UI جاهزة
- **React Query (TanStack)** - إدارة البيانات والAPI
- **React Hook Form** - إدارة النماذج
- **Wouter** - التنقل بين الصفحات
- **Lucide React** - الأيقونات
- **XLSX** - معالجة ملفات Excel

### Backend
- **Node.js** - بيئة التشغيل
- **Express** - خادم الويب
- **TypeScript** - للأمان في الأكواد
- **Drizzle ORM** - إدارة قاعدة البيانات
- **Multer** - رفع الملفات
- **Zod** - التحقق من البيانات

### قاعدة البيانات
- **PostgreSQL** - التطوير المحلي
- **Oracle Database** - الإنتاج (10.11.0.4)

## 📁 هيكل المشروع

```
project-root/
├── 📂 client/                   # الواجهة الأمامية
│   ├── 📂 src/
│   │   ├── 📂 components/       # المكونات القابلة لإعادة الاستخدام
│   │   │   ├── ui/             # مكونات shadcn
│   │   │   ├── Header.tsx      # رأس الصفحة
│   │   │   ├── ImportWizard.tsx # معالج الاستيراد
│   │   │   ├── ImportedRecordsTable.tsx # جدول السجلات
│   │   │   └── ProcessingStatus.tsx # حالة المعالجة
│   │   ├── 📂 pages/           # صفحات التطبيق
│   │   │   ├── Home.tsx        # الصفحة الرئيسية
│   │   │   ├── Records.tsx     # صفحة السجلات
│   │   │   └── not-found.tsx   # صفحة غير موجود
│   │   ├── 📂 lib/             # دوال مساعدة
│   │   │   └── queryClient.ts  # إعداد React Query
│   │   ├── 📂 hooks/           # Custom hooks
│   │   │   └── use-toast.ts    # نظام الإشعارات
│   │   ├── App.tsx             # التطبيق الرئيسي
│   │   └── index.css           # التصميم الأساسي
│   ├── package.json
│   └── tsconfig.json
├── 📂 server/                   # الخادم الخلفي
│   ├── storage.ts              # واجهة التخزين
│   ├── routes.ts               # مسارات API
│   ├── calculations.ts         # الحسابات المالية
│   ├── index.ts               # نقطة بداية الخادم
│   └── vite.ts                # إعداد Vite
├── 📂 shared/                   # ملفات مشتركة
│   └── schema.ts              # مخطط قاعدة البيانات والأنواع
├── 📂 uploads/                  # ملفات مرفوعة مؤقتة
├── package.json                # تبعيات المشروع
├── tsconfig.json              # إعدادات TypeScript
├── tailwind.config.ts         # إعدادات Tailwind
├── vite.config.ts             # إعدادات Vite
└── drizzle.config.ts          # إعدادات Drizzle ORM
```

## 🚀 تعليمات التشغيل المحلي

### المتطلبات الأساسية
```bash
# Node.js (الإصدار 18 أو أحدث)
node --version

# npm (مدير الحزم)
npm --version
```

### 1. تحميل المشروع
```bash
# استنساخ المشروع
git clone <repository-url>
cd insurance-import-system

# تثبيت التبعيات
npm install
```

### 2. إعداد البيئة
```bash
# إنشاء ملف .env
cp .env.example .env

# تحرير الملف وإضافة إعدادات قاعدة البيانات
# DATABASE_URL=postgresql://username:password@localhost:5432/insurance_db
# ORACLE_HOST=10.11.0.4
# ORACLE_PORT=1521
# ORACLE_SID=ORCL
# SESSION_SECRET=your-session-secret
```

### 3. إعداد قاعدة البيانات
```bash
# إنشاء قاعدة البيانات
createdb insurance_db

# تشغيل المايجريشن
npm run db:migrate

# إدراج البيانات الأولية (اختياري)
npm run db:seed
```

### 4. تشغيل التطبيق
```bash
# تشغيل في وضع التطوير
npm run dev

# سيتم تشغيل التطبيق على:
# Frontend: http://localhost:5000
# Backend API: http://localhost:5000/api
```

## 🗄️ مخطط قاعدة البيانات

### جداول المرحلة الأولى (إنشاء المؤمن لهم)
```sql
-- جدول المؤمن لهم الرئيسي
insured
├── id (PK)
├── asr_code (unique) - كود المؤمن له
├── asr_identnum - رقم الهوية
├── asr_fname - الاسم الأول
├── asr_lname - اسم العائلة
├── asr_birthdate - تاريخ الميلاد
└── ... (22 حقل إضافي)

-- جدول عناوين المؤمن لهم
insuredadr
├── id (PK)
├── asra_key (unique) - مفتاح العنوان
├── asr_code (FK) - ربط بالمؤمن له
├── arabic_address - العنوان بالعربية
├── english_address - العنوان بالإنجليزية
└── asra_phone2 - رقم الهاتف
```

### جداول المرحلة الثانية (إنشاء العقود)
```sql
-- 1. LF_MVPOL - العقد الرئيسي (138 عمود)
-- 2. MVPOL - العقد الموسع (143 عمود)
-- 3. LF_MVPOLASR - ربط العقد بالمؤمن له
-- 4. LF_MVPOLBENEF - المستفيدين
-- 5. LF_MVPOLCOVER - تغطيات العقد
-- 6. LF_MVPOLTXT - نصوص العقد
-- 7. LF_POLICY - السياسة الأساسية (105 عمود)
-- 8. POLICY - السياسة الموسعة (110 عمود)
-- 9. LF_POLICYCOVER - تغطيات السياسة
-- 10. LF_POLICYTXT - نصوص السياسة

-- جدول التسلسلات
tblsernum
├── id (PK)
├── tsr_code - كود التسلسل ('POL001')
└── tsr_lastnum - آخر رقم مستخدم

-- جدول حالة الاستيراد
import_status
├── id (PK)
├── filename - اسم الملف
├── stage - المرحلة ('stage1' | 'stage2')
├── status - الحالة ('processing' | 'completed' | 'failed')
├── records_processed - عدد السجلات المعالجة
└── total_records - إجمالي السجلات
```

## 🔧 API المتاح

### مسارات المرحلة الأولى
```
POST /api/insured              # إنشاء مؤمن له جديد
GET  /api/insured/:asrCode     # جلب مؤمن له بالكود
POST /api/insured-address      # إنشاء عنوان مؤمن له
```

### مسارات المرحلة الثانية
```
POST /api/contract             # إنشاء عقد جديد
GET  /api/contract/:number     # جلب عقد برقم العقد
GET  /api/sequence/:code       # جلب الرقم التسلسلي التالي
```

### مسارات الاستيراد
```
POST /api/import-excel         # رفع ومعالجة ملف Excel
GET  /api/imported-records     # جلب السجلات المستوردة
POST /api/search-records       # البحث في السجلات
```

### مسارات Oracle
```
POST /api/oracle-settings      # تعيين إعدادات Oracle
GET  /api/oracle-test         # اختبار الاتصال
POST /api/export-oracle       # تصدير البيانات إلى Oracle
```

### مسارات الاختبار
```
POST /api/generate-sample-data # إنشاء بيانات تجريبية
POST /api/calculate-fees       # حساب المعادلات المالية
GET  /api/statistics          # إحصائيات المشروع
```

## 💰 المعادلات المالية

### حساب القسط الأساسي
```javascript
// معدلات القسط حسب المدة
const rates = {
  1: 0.01,  // 1% للسنة الواحدة
  2: 0.02,  // 2% للسنتين
  3: 0.03   // 3% للثلاث سنوات
};

basicPremium = sumInsured × rate;
```

### حساب الطوابع والرسوم
```javascript
// الطابع النسبي (1% مقرب لأكبر 100)
stampprop = roundUpToNext100(basicPremium × 0.01);

// طابع إعادة الإعمار (10% من الطابع النسبي + 700)
taxreconst = roundUpToNext100(stampprop × 0.10) + 700;

// طابع الإدارة المحلية (5% من الطابع النسبي + 500)
taxlocal = roundUpToNext100(stampprop × 0.05) + 500;

// القيم الثابتة
wareffort = 600;    // المجهود الحربي
martyr = 400;       // صندوق الشهداء
stampfix = 5000;    // الرسوم الثابتة

// الإجمالي النهائي
totalPremium = basicPremium + stampprop + taxreconst + 
               taxlocal + wareffort + martyr + stampfix;
```

### حساب العمولة
```javascript
commission = basicPremium × 12.5 / 100;  // 12.5%
```

## 🔑 إنشاء المفاتيح

### مفتاح العقد
```javascript
MVP_KEY = branch + section + policyNumber + certificate;
// مثال: '001' + 'LD' + '14357'.padStart(5,'0') + '0'.padStart(5,'0')
// النتيجة: '001LD01435700000'
```

### المفتاح الموسع
```javascript
MVP_ENDKEY = MVP_KEY + endorseNumber;
// مثال: '001LD01435700000' + '0'.padStart(5,'0')
// النتيجة: '001LD014357000000000'
```

## 🎨 مميزات التصميم

- **دعم اللغة العربية** - تخطيط RTL كامل
- **تصميم متجاوب** - يعمل على جميع الأجهزة
- **وضع ليلي/نهاري** - تبديل تلقائي للألوان
- **جداول تفاعلية** - بحث وتصفية وتصدير
- **واجهة حديثة** - استخدام مكونات Shadcn/ui
- **إشعارات فورية** - تنبيهات للعمليات
- **حالات التحميل** - مؤشرات واضحة للمعالجة

## 🧪 الاختبار والتطوير

### البيانات التجريبية
```bash
# إنشاء 10 سجلات تجريبية
curl -X POST http://localhost:5000/api/generate-sample-data \
     -H "Content-Type: application/json" \
     -d '{"count": 10}'
```

### اختبار المعادلات المالية
```bash
# حساب الرسوم لمبلغ تأمين ومدة معينة
curl -X POST http://localhost:5000/api/calculate-fees \
     -H "Content-Type: application/json" \
     -d '{"sumInsured": 9259291, "duration": 2}'
```

### اختبار الاتصال بـ Oracle
```bash
# اختبار الاتصال
curl -X GET http://localhost:5000/api/oracle-test
```

## 📊 مراقبة الأداء

### الإحصائيات المتاحة
- إجمالي السجلات المستوردة
- إجمالي الأقساط والعمولات
- متوسط عمر المؤمن لهم
- توزيع حالات المعالجة
- إحصائيات الأخطاء والتحذيرات

## 🔐 الأمان

- التحقق من صحة البيانات باستخدام Zod
- تشفير كلمات المرور
- حماية من CSRF
- تحديد حجم الملفات المرفوعة
- تنظيف المدخلات من SQL Injection

## 🚀 النشر والإنتاج

### متطلبات الخادم
- Node.js 18+
- PostgreSQL 13+
- Oracle Database 11g+
- 4GB RAM (الحد الأدنى)
- 50GB مساحة تخزين

### متغيرات البيئة
```env
NODE_ENV=production
DATABASE_URL=postgresql://...
ORACLE_HOST=10.11.0.4
ORACLE_PORT=1521
ORACLE_SID=ORCL
ORACLE_USERNAME=username
ORACLE_PASSWORD=password
SESSION_SECRET=strong-random-secret
PORT=5000
```

### تشغيل الإنتاج
```bash
# بناء التطبيق
npm run build

# تشغيل الإنتاج
npm start
```

## 📞 الدعم والمساعدة

للحصول على المساعدة أو الإبلاغ عن مشاكل:

1. تحقق من الـ logs في `/tmp/logs/`
2. راجع حالة قاعدة البيانات
3. تأكد من صحة إعدادات Oracle
4. تحقق من صيغة ملفات Excel المستوردة

## 🎯 المراحل التالية

- [ ] تطبيق PostgreSQL storage كامل
- [ ] إضافة مكتبة Oracle Database الحقيقية
- [ ] تحسين معالجة ملفات Excel الكبيرة
- [ ] إضافة نظام النسخ الاحتياطي
- [ ] تطبيق اختبارات شاملة
- [ ] إضافة التوثيق التفاعلي للAPI