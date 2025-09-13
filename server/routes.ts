import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from 'multer';
import { z } from 'zod';
import { 
  insertInsuredSchema, 
  insertInsuredadrSchema,
  insertLfMvpolSchema,
  insertMvpolSchema,
  type ImportedRecord,
  type ExcelProcessingResult,
  type OracleConnectionSettings
} from "@shared/schema";
import {
  calculateAllFees,
  calculateCommission,
  generateMVP_KEY,
  generateMVP_ENDKEY,
  generateASRA_KEY,
  formatDate,
  convertExcelDate,
  calculateEndDate,
  calculateAge,
  generateRandomIdentityNumber,
  generateRandomPhoneNumber,
  generateRandomAddress,
  generateRandomName,
  SYSTEM_CONSTANTS
} from "./calculations";

// إعداد multer لرفع الملفات
const upload = multer({ dest: 'uploads/' });

// Schema للبحث
const searchSchema = z.object({
  query: z.string().min(1).max(100)
});

// Schema لإعدادات Oracle
const oracleSettingsSchema = z.object({
  host: z.string().min(1),
  port: z.number().min(1).max(65535),
  database: z.string().min(1),
  username: z.string().min(1),
  password: z.string().min(1)
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // ============= مسارات المرحلة الأولى =============
  
  // إنشاء مؤمن له جديد
  app.post('/api/insured', async (req, res) => {
    try {
      const validatedData = insertInsuredSchema.parse(req.body);
      const insured = await storage.createInsured(validatedData);
      res.json(insured);
    } catch (error) {
      console.error('خطأ في إنشاء المؤمن له:', error);
      res.status(400).json({ error: 'خطأ في البيانات المرسلة' });
    }
  });

  // الحصول على مؤمن له بالكود
  app.get('/api/insured/:asrCode', async (req, res) => {
    try {
      const asrCode = parseInt(req.params.asrCode);
      const insured = await storage.getInsuredByCode(asrCode);
      
      if (!insured) {
        return res.status(404).json({ error: 'المؤمن له غير موجود' });
      }
      
      res.json(insured);
    } catch (error) {
      console.error('خطأ في الحصول على المؤمن له:', error);
      res.status(500).json({ error: 'خطأ في الخادم' });
    }
  });

  // إنشاء عنوان مؤمن له
  app.post('/api/insured-address', async (req, res) => {
    try {
      const validatedData = insertInsuredadrSchema.parse(req.body);
      const address = await storage.createInsuredAddress(validatedData);
      res.json(address);
    } catch (error) {
      console.error('خطأ في إنشاء عنوان المؤمن له:', error);
      res.status(400).json({ error: 'خطأ في البيانات المرسلة' });
    }
  });

  // ============= مسارات المرحلة الثانية =============
  
  // إنشاء عقد جديد
  app.post('/api/contract', async (req, res) => {
    try {
      const validatedData = insertLfMvpolSchema.parse(req.body);
      const contract = await storage.createContract(validatedData);
      res.json(contract);
    } catch (error) {
      console.error('خطأ في إنشاء العقد:', error);
      res.status(400).json({ error: 'خطأ في البيانات المرسلة' });
    }
  });

  // الحصول على عقد برقم العقد
  app.get('/api/contract/:contractNumber', async (req, res) => {
    try {
      const contractNumber = parseInt(req.params.contractNumber);
      const contract = await storage.getContractByNumber(contractNumber);
      
      if (!contract) {
        return res.status(404).json({ error: 'العقد غير موجود' });
      }
      
      res.json(contract);
    } catch (error) {
      console.error('خطأ في الحصول على العقد:', error);
      res.status(500).json({ error: 'خطأ في الخادم' });
    }
  });

  // الحصول على الرقم التسلسلي التالي
  app.get('/api/sequence/:code', async (req, res) => {
    try {
      const code = req.params.code;
      const nextNumber = await storage.getNextSequence(code);
      res.json({ nextNumber });
    } catch (error) {
      console.error('خطأ في الحصول على التسلسل:', error);
      res.status(500).json({ error: 'خطأ في الخادم' });
    }
  });

  // ============= مسارات الاستيراد =============
  
  // رفع ومعالجة ملف Excel
  app.post('/api/import-excel', upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'لم يتم رفع أي ملف' });
      }

      const stage = req.body.stage as 'stage1' | 'stage2';
      if (!stage || !['stage1', 'stage2'].includes(stage)) {
        return res.status(400).json({ error: 'مرحلة غير صحيحة' });
      }

      // محاكاة معالجة ملف Excel
      const result = await storage.processExcelFile(req.file as any, stage);
      
      res.json(result);
    } catch (error) {
      console.error('خطأ في معالجة ملف Excel:', error);
      res.status(500).json({ error: 'خطأ في معالجة الملف' });
    }
  });

  // ============= مسارات السجلات المستوردة =============
  
  // الحصول على جميع السجلات المستوردة
  app.get('/api/imported-records', async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      
      const records = await storage.getImportedRecords(limit, offset);
      res.json(records);
    } catch (error) {
      console.error('خطأ في الحصول على السجلات:', error);
      res.status(500).json({ error: 'خطأ في الخادم' });
    }
  });

  // البحث في السجلات المستوردة
  app.post('/api/search-records', async (req, res) => {
    try {
      const { query } = searchSchema.parse(req.body);
      const records = await storage.searchImportedRecords(query);
      res.json(records);
    } catch (error) {
      console.error('خطأ في البحث:', error);
      res.status(400).json({ error: 'خطأ في البيانات المرسلة' });
    }
  });

  // ============= إعدادات Oracle =============
  
  // تعيين إعدادات Oracle
  app.post('/api/oracle-settings', async (req, res) => {
    try {
      const settings = oracleSettingsSchema.parse(req.body);
      await storage.setOracleConnection(settings);
      res.json({ success: true, message: 'تم حفظ إعدادات Oracle بنجاح' });
    } catch (error) {
      console.error('خطأ في حفظ إعدادات Oracle:', error);
      res.status(400).json({ error: 'خطأ في البيانات المرسلة' });
    }
  });

  // اختبار الاتصال بـ Oracle
  app.get('/api/oracle-test', async (req, res) => {
    try {
      const isConnected = await storage.testOracleConnection();
      res.json({ connected: isConnected });
    } catch (error) {
      console.error('خطأ في اختبار الاتصال:', error);
      res.status(500).json({ error: 'خطأ في الخادم' });
    }
  });

  // تصدير البيانات إلى Oracle
  app.post('/api/export-oracle', async (req, res) => {
    try {
      const records = req.body.records as ImportedRecord[];
      if (!Array.isArray(records) || records.length === 0) {
        return res.status(400).json({ error: 'لا توجد سجلات للتصدير' });
      }

      const success = await storage.exportToOracle(records);
      
      if (success) {
        res.json({ success: true, message: `تم تصدير ${records.length} سجل بنجاح` });
      } else {
        res.status(500).json({ error: 'فشل في التصدير' });
      }
    } catch (error) {
      console.error('خطأ في التصدير:', error);
      res.status(500).json({ error: 'خطأ في الخادم' });
    }
  });

  // ============= مسارات المحاكاة والاختبار =============
  
  // إنشاء سجلات تجريبية للاختبار
  app.post('/api/generate-sample-data', async (req, res) => {
    try {
      const count = parseInt(req.body.count) || 5;
      const sampleRecords: ImportedRecord[] = [];

      for (let i = 0; i < count; i++) {
        const asrCode = 921863 + i;
        const contractNumber = 14357 + i;
        const sumInsured = Math.floor(Math.random() * 10000000) + 5000000; // من 5 إلى 15 مليون
        const duration = Math.floor(Math.random() * 3) + 1; // 1-3 سنوات
        
        // حساب القيم المالية
        const fees = calculateAllFees(sumInsured, duration);
        const commission = calculateCommission(fees.prmnet);
        
        // تواريخ عشوائية
        const startDateSerial = 45714 + Math.floor(Math.random() * 365); // السنة القادمة
        const startDate = convertExcelDate(startDateSerial);
        const endDate = calculateEndDate(startDate, duration);
        
        // بيانات شخصية عشوائية
        const birthYear = 1970 + Math.floor(Math.random() * 40);
        const birthMonth = Math.floor(Math.random() * 12) + 1;
        const birthDay = Math.floor(Math.random() * 28) + 1;
        const birthDate = `${birthDay.toString().padStart(2, '0')}/${birthMonth.toString().padStart(2, '0')}/${birthYear}`;

        const record: ImportedRecord = {
          id: `record-${i + 1}`,
          status: 'completed',
          contractNumber: generateMVP_KEY(SYSTEM_CONSTANTS.MVP_BR, SYSTEM_CONSTANTS.MVP_SCT, contractNumber, 0),
          totalPremium: fees.prmtot,
          commission: commission,
          asrCode: asrCode.toString(),
          name: generateRandomName(),
          duration: duration,
          startDate: formatDate(startDate),
          endDate: formatDate(endDate),
          sumInsured: sumInsured,
          basicPremium: fees.prmnet,
          identityNumber: generateRandomIdentityNumber(),
          birthDate: birthDate,
          address: generateRandomAddress(),
          phone: generateRandomPhoneNumber()
        };

        sampleRecords.push(record);
      }

      // محاكاة حفظ السجلات
      const result: ExcelProcessingResult = {
        stage: 'stage2',
        recordsProcessed: sampleRecords.length,
        totalRecords: sampleRecords.length,
        errors: [],
        warnings: [],
        importedRecords: sampleRecords
      };

      res.json(result);
    } catch (error) {
      console.error('خطأ في إنشاء البيانات التجريبية:', error);
      res.status(500).json({ error: 'خطأ في الخادم' });
    }
  });

  // مسار لحساب المعادلات المالية (للاختبار)
  app.post('/api/calculate-fees', async (req, res) => {
    try {
      const { sumInsured, duration } = req.body;
      
      if (!sumInsured || !duration) {
        return res.status(400).json({ error: 'مبلغ التأمين والمدة مطلوبان' });
      }

      const fees = calculateAllFees(sumInsured, duration);
      const commission = calculateCommission(fees.prmnet);
      
      res.json({
        ...fees,
        commission,
        contractKey: generateMVP_KEY(SYSTEM_CONSTANTS.MVP_BR, SYSTEM_CONSTANTS.MVP_SCT, 14357, 0)
      });
    } catch (error) {
      console.error('خطأ في حساب الرسوم:', error);
      res.status(500).json({ error: 'خطأ في الخادم' });
    }
  });

  // مسار للحصول على إحصائيات المشروع
  app.get('/api/statistics', async (req, res) => {
    try {
      const records = await storage.getImportedRecords(1000, 0); // جلب أول 1000 سجل
      
      const stats = {
        totalRecords: records.length,
        totalPremiums: records.reduce((sum, record) => sum + record.totalPremium, 0),
        totalCommissions: records.reduce((sum, record) => sum + record.commission, 0),
        totalSumInsured: records.reduce((sum, record) => sum + record.sumInsured, 0),
        averageAge: records.length > 0 ? 
          Math.round(records.reduce((sum, record) => sum + calculateAge(record.birthDate), 0) / records.length) : 0,
        statusBreakdown: {
          completed: records.filter(r => r.status === 'completed').length,
          processing: records.filter(r => r.status === 'processing').length,
          failed: records.filter(r => r.status === 'failed').length
        }
      };
      
      res.json(stats);
    } catch (error) {
      console.error('خطأ في الحصول على الإحصائيات:', error);
      res.status(500).json({ error: 'خطأ في الخادم' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}