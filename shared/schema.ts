import { pgTable, serial, text, integer, decimal, boolean, timestamp, varchar } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';

// ============= جداول المرحلة الأولى =============

// جدول المؤمن لهم الرئيسي
export const insured = pgTable('insured', {
  id: serial('id').primaryKey(),
  asrCode: integer('asr_code').notNull().unique(),
  asrIdentnum: varchar('asr_identnum', { length: 50 }),
  asrTitle: varchar('asr_title', { length: 10 }),
  asrATitile: varchar('asr_a_title', { length: 10 }),
  asrFname: varchar('asr_fname', { length: 100 }),
  asrLname: varchar('asr_lname', { length: 100 }),
  asrFathname: varchar('asr_fathname', { length: 100 }),
  asrAFname: varchar('asr_a_fname', { length: 100 }),
  asrALname: varchar('asr_a_lname', { length: 100 }),
  asrAFathname: varchar('asr_a_fathname', { length: 100 }),
  asrBirthdate: varchar('asr_birthdate', { length: 20 }),
  asrSex: varchar('asr_sex', { length: 1 }),
  asrBirthplace: varchar('asr_birthplace', { length: 100 }),
  asrABirthplace: varchar('asr_a_birthplace', { length: 100 }),
  createdAt: timestamp('created_at').defaultNow(),
});

// جدول عناوين المؤمن لهم
export const insuredadr = pgTable('insuredadr', {
  id: serial('id').primaryKey(),
  asraKey: varchar('asra_key', { length: 20 }).notNull().unique(),
  asrCode: integer('asr_code').notNull(),
  asraPhone2: varchar('asra_phone2', { length: 20 }),
  arabicAddress: text('arabic_address'),
  englishAddress: text('english_address'),
  issuePlace: varchar('issue_place', { length: 100 }),
  createdAt: timestamp('created_at').defaultNow(),
});

// ============= جداول المرحلة الثانية =============

// 1. LF_MVPOL - العقد الرئيسي
export const lfMvpol = pgTable('lf_mvpol', {
  id: serial('id').primaryKey(),
  mvpKey: varchar('mvp_key', { length: 20 }).notNull().unique(),
  mvpEndkey: varchar('mvp_endkey', { length: 25 }).notNull(),
  mvpBr: varchar('mvp_br', { length: 3 }).notNull(),
  mvpSct: varchar('mvp_sct', { length: 2 }).notNull(),
  mvpNum: integer('mvp_num').notNull(),
  mvpCert: integer('mvp_cert').notNull(),
  mvpEndnum: integer('mvp_endnum').notNull(),
  mvpType: varchar('mvp_type', { length: 1 }).notNull(),
  mvpStatus: varchar('mvp_status', { length: 1 }).notNull(),
  mvpCt: varchar('mvp_ct', { length: 1 }).notNull(),
  mvpRenewable: varchar('mvp_renewable', { length: 1 }).notNull(),
  mvpGrpolicy: varchar('mvp_grpolicy', { length: 1 }).notNull(),
  mvpCntry: varchar('mvp_cntry', { length: 3 }).notNull(),
  mvpAsr: integer('mvp_asr').notNull(),
  mvpPolhold: integer('mvp_polhold').notNull(),
  mvpAsradr: varchar('mvp_asradr', { length: 20 }).notNull(),
  mvpSumins: decimal('mvp_sumins', { precision: 15, scale: 2 }).notNull(),
  mvpSuminsCur: varchar('mvp_sumins_cur', { length: 3 }).notNull(),
  mvpSuminsCurrate: decimal('mvp_sumins_currate', { precision: 10, scale: 4 }).notNull(),
  mvpPrmnet: decimal('mvp_prmnet', { precision: 15, scale: 2 }).notNull(),
  mvpPrmprorata: decimal('mvp_prmprorata', { precision: 15, scale: 2 }).notNull(),
  mvpPrmCur: varchar('mvp_prm_cur', { length: 3 }).notNull(),
  mvpPrmCurrate: decimal('mvp_prm_currate', { precision: 10, scale: 4 }).notNull(),
  mvpStampprop: decimal('mvp_stampprop', { precision: 15, scale: 2 }).notNull(),
  mvpTax: decimal('mvp_tax', { precision: 15, scale: 2 }).notNull(),
  mvpWareffort: decimal('mvp_wareffort', { precision: 15, scale: 2 }).notNull(),
  mvpMartyr: decimal('mvp_martyr', { precision: 15, scale: 2 }).notNull(),
  mvpStampfix: decimal('mvp_stampfix', { precision: 15, scale: 2 }).notNull(),
  mvpPrmtot: decimal('mvp_prmtot', { precision: 15, scale: 2 }).notNull(),
  mvpComamnt: decimal('mvp_comamnt', { precision: 15, scale: 2 }),
  mvpComrate1: decimal('mvp_comrate1', { precision: 5, scale: 2 }),
  mvpPymmode: varchar('mvp_pymmode', { length: 2 }).notNull(),
  mvpNbrasr: integer('mvp_nbrasr').notNull(),
  mvpDurpol: integer('mvp_durpol').notNull(),
  mvpDurprm: integer('mvp_durprm').notNull(),
  mvpDateeff: timestamp('mvp_dateeff').notNull(),
  mvpDatedue: timestamp('mvp_datedue').notNull(),
  mvpDateiss: timestamp('mvp_dateiss').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// 2. MVPOL - العقد الموسع
export const mvpol = pgTable('mvpol', {
  id: serial('id').primaryKey(),
  mvpKey: varchar('mvp_key', { length: 20 }).notNull().unique(),
  mvpEndkey: varchar('mvp_endkey', { length: 25 }).notNull(),
  mvpBr: varchar('mvp_br', { length: 3 }).notNull(),
  mvpSct: varchar('mvp_sct', { length: 2 }).notNull(),
  mvpNum: integer('mvp_num').notNull(),
  mvpCert: integer('mvp_cert').notNull(),
  mvpEndnum: integer('mvp_endnum').notNull(),
  mvpType: varchar('mvp_type', { length: 1 }).notNull(),
  mvpStatus: varchar('mvp_status', { length: 1 }).notNull(),
  mvpCt: varchar('mvp_ct', { length: 1 }).notNull(),
  mvpRenewable: varchar('mvp_renewable', { length: 1 }).notNull(),
  mvpGrpolicy: varchar('mvp_grpolicy', { length: 1 }).notNull(),
  mvpCntry: varchar('mvp_cntry', { length: 3 }).notNull(),
  mvpAsr: integer('mvp_asr').notNull(),
  mvpPolhold: integer('mvp_polhold').notNull(),
  mvpAsradr: varchar('mvp_asradr', { length: 20 }).notNull(),
  mvpSumins: decimal('mvp_sumins', { precision: 15, scale: 2 }).notNull(),
  mvpSuminsCur: varchar('mvp_sumins_cur', { length: 3 }).notNull(),
  mvpSuminsCurrate: decimal('mvp_sumins_currate', { precision: 10, scale: 4 }).notNull(),
  mvpPrmnet: decimal('mvp_prmnet', { precision: 15, scale: 2 }).notNull(),
  mvpPrmprorata: decimal('mvp_prmprorata', { precision: 15, scale: 2 }).notNull(),
  mvpPrmCur: varchar('mvp_prm_cur', { length: 3 }).notNull(),
  mvpPrmCurrate: decimal('mvp_prm_currate', { precision: 10, scale: 4 }).notNull(),
  mvpStampprop: decimal('mvp_stampprop', { precision: 15, scale: 2 }).notNull(),
  mvpTaxreconst: decimal('mvp_taxreconst', { precision: 15, scale: 2 }).notNull(),
  mvpTax: decimal('mvp_tax', { precision: 15, scale: 2 }).notNull(),
  mvpWareffort: decimal('mvp_wareffort', { precision: 15, scale: 2 }).notNull(),
  mvpMartyr: decimal('mvp_martyr', { precision: 15, scale: 2 }).notNull(),
  mvpStampfix: decimal('mvp_stampfix', { precision: 15, scale: 2 }).notNull(),
  mvpPrmtot: decimal('mvp_prmtot', { precision: 15, scale: 2 }).notNull(),
  mvpComamnt: decimal('mvp_comamnt', { precision: 15, scale: 2 }),
  mvpComrate: decimal('mvp_comrate', { precision: 5, scale: 2 }),
  mvpPymmode: varchar('mvp_pymmode', { length: 2 }).notNull(),
  mvpNbrasr: integer('mvp_nbrasr').notNull(),
  mvpDurpol: integer('mvp_durpol').notNull(),
  mvpDurprm: integer('mvp_durprm').notNull(),
  mvpDateeff: timestamp('mvp_dateeff').notNull(),
  mvpDatedue: timestamp('mvp_datedue').notNull(),
  mvpDateiss: timestamp('mvp_dateiss').notNull(),
  mvpIssdate: timestamp('mvp_issdate'),
  mvpEndeffdate: timestamp('mvp_endeffdate'),
  mvpEndduedate: timestamp('mvp_endduedate'),
  mvpEffdate: timestamp('mvp_effdate'),
  mvpDuedate: timestamp('mvp_duedate'),
  createdAt: timestamp('created_at').defaultNow(),
});

// جدول TBLSERNUM - التسلسلات
export const tblsernum = pgTable('tblsernum', {
  id: serial('id').primaryKey(),
  tsrCode: varchar('tsr_code', { length: 20 }).notNull().unique(),
  tsrLastnum: integer('tsr_lastnum').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// جدول حالة الاستيراد
export const importStatus = pgTable('import_status', {
  id: serial('id').primaryKey(),
  filename: varchar('filename', { length: 255 }).notNull(),
  stage: varchar('stage', { length: 20 }).notNull(), // 'stage1' | 'stage2'
  status: varchar('status', { length: 20 }).notNull(), // 'processing' | 'completed' | 'failed'
  recordsProcessed: integer('records_processed').default(0),
  totalRecords: integer('total_records').default(0),
  errorMessage: text('error_message'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============= أنواع TypeScript =============

// أنواع للمرحلة الأولى
export const insertInsuredSchema = createInsertSchema(insured);
export const insertInsuredadrSchema = createInsertSchema(insuredadr);
export type InsertInsured = z.infer<typeof insertInsuredSchema>;
export type InsertInsuredadr = z.infer<typeof insertInsuredadrSchema>;
export type SelectInsured = typeof insured.$inferSelect;
export type SelectInsuredadr = typeof insuredadr.$inferSelect;

// أنواع للمرحلة الثانية
export const insertLfMvpolSchema = createInsertSchema(lfMvpol);
export const insertMvpolSchema = createInsertSchema(mvpol);
export const insertTblsernumSchema = createInsertSchema(tblsernum);
export const insertImportStatusSchema = createInsertSchema(importStatus);

export type InsertLfMvpol = z.infer<typeof insertLfMvpolSchema>;
export type InsertMvpol = z.infer<typeof insertMvpolSchema>;
export type InsertTblsernum = z.infer<typeof insertTblsernumSchema>;
export type InsertImportStatus = z.infer<typeof insertImportStatusSchema>;

export type SelectLfMvpol = typeof lfMvpol.$inferSelect;
export type SelectMvpol = typeof mvpol.$inferSelect;
export type SelectTblsernum = typeof tblsernum.$inferSelect;
export type SelectImportStatus = typeof importStatus.$inferSelect;

// نوع للسجل المستورد (للعرض في الواجهة)
export interface ImportedRecord {
  id: string;
  status: 'completed' | 'processing' | 'failed';
  contractNumber: string;
  totalPremium: number;
  commission: number;
  asrCode: string;
  name: string;
  duration: number;
  startDate: string;
  endDate: string;
  sumInsured: number;
  basicPremium: number;
  identityNumber: string;
  birthDate: string;
  address: string;
  phone: string;
}

// نوع لإعدادات قاعدة البيانات Oracle
export interface OracleConnectionSettings {
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
}

// نوع لمعالجة ملفات Excel
export interface ExcelProcessingResult {
  stage: 'stage1' | 'stage2';
  recordsProcessed: number;
  totalRecords: number;
  errors: string[];
  warnings: string[];
  importedRecords: ImportedRecord[];
}