import { 
  type InsertInsured, type SelectInsured,
  type InsertInsuredadr, type SelectInsuredadr,
  type InsertLfMvpol, type SelectLfMvpol,
  type InsertMvpol, type SelectMvpol,
  type InsertTblsernum, type SelectTblsernum,
  type InsertImportStatus, type SelectImportStatus,
  type ImportedRecord, type ExcelProcessingResult,
  type OracleConnectionSettings
} from "@shared/schema";
import { randomUUID } from "crypto";

// واجهة التخزين الرئيسية
export interface IStorage {
  // عمليات المرحلة الأولى - إنشاء المؤمن لهم
  createInsured(insured: InsertInsured): Promise<SelectInsured>;
  getInsuredByCode(asrCode: number): Promise<SelectInsured | undefined>;
  createInsuredAddress(address: InsertInsuredadr): Promise<SelectInsuredadr>;
  getInsuredAddress(asrCode: number): Promise<SelectInsuredadr | undefined>;
  
  // عمليات المرحلة الثانية - إنشاء العقود
  createContract(contract: InsertLfMvpol): Promise<SelectLfMvpol>;
  createExtendedContract(contract: InsertMvpol): Promise<SelectMvpol>;
  getContractByNumber(contractNumber: number): Promise<SelectLfMvpol | undefined>;
  
  // عمليات التسلسل
  getNextSequence(code: string): Promise<number>;
  updateSequence(code: string, lastNum: number): Promise<void>;
  
  // عمليات الاستيراد
  createImportStatus(status: InsertImportStatus): Promise<SelectImportStatus>;
  updateImportStatus(id: number, status: Partial<InsertImportStatus>): Promise<void>;
  getImportStatus(id: number): Promise<SelectImportStatus | undefined>;
  
  // استيراد ملفات Excel
  processExcelFile(file: Express.Multer.File, stage: 'stage1' | 'stage2'): Promise<ExcelProcessingResult>;
  
  // عرض السجلات المستوردة
  getImportedRecords(limit?: number, offset?: number): Promise<ImportedRecord[]>;
  searchImportedRecords(query: string): Promise<ImportedRecord[]>;
  
  // Oracle Database Operations
  setOracleConnection(settings: OracleConnectionSettings): Promise<void>;
  testOracleConnection(): Promise<boolean>;
  exportToOracle(records: ImportedRecord[]): Promise<boolean>;
}

// تطبيق التخزين في الذاكرة (للتطوير والاختبار)
export class MemStorage implements IStorage {
  private insuredMap: Map<number, SelectInsured>;
  private insuredAddressMap: Map<number, SelectInsuredadr>;
  private contractsMap: Map<number, SelectLfMvpol>;
  private extendedContractsMap: Map<number, SelectMvpol>;
  private sequenceMap: Map<string, number>;
  private importStatusMap: Map<number, SelectImportStatus>;
  private importedRecordsMap: Map<string, ImportedRecord>;
  private oracleSettings: OracleConnectionSettings | null;

  constructor() {
    this.insuredMap = new Map();
    this.insuredAddressMap = new Map();
    this.contractsMap = new Map();
    this.extendedContractsMap = new Map();
    this.sequenceMap = new Map();
    this.importStatusMap = new Map();
    this.importedRecordsMap = new Map();
    this.oracleSettings = null;
    
    // تهيئة تسلسل العقود
    this.sequenceMap.set('POL001', 14356);
  }

  // عمليات المرحلة الأولى
  async createInsured(insertInsured: InsertInsured): Promise<SelectInsured> {
    const id = Date.now();
    const insured: SelectInsured = { 
      ...insertInsured, 
      id, 
      createdAt: new Date() 
    };
    this.insuredMap.set(insured.asrCode, insured);
    return insured;
  }

  async getInsuredByCode(asrCode: number): Promise<SelectInsured | undefined> {
    return this.insuredMap.get(asrCode);
  }

  async createInsuredAddress(insertAddress: InsertInsuredadr): Promise<SelectInsuredadr> {
    const id = Date.now();
    const address: SelectInsuredadr = { 
      ...insertAddress, 
      id, 
      createdAt: new Date() 
    };
    this.insuredAddressMap.set(address.asrCode, address);
    return address;
  }

  async getInsuredAddress(asrCode: number): Promise<SelectInsuredadr | undefined> {
    return this.insuredAddressMap.get(asrCode);
  }

  // عمليات المرحلة الثانية
  async createContract(insertContract: InsertLfMvpol): Promise<SelectLfMvpol> {
    const id = Date.now();
    const contract: SelectLfMvpol = { 
      ...insertContract, 
      id, 
      createdAt: new Date() 
    };
    this.contractsMap.set(contract.mvpNum, contract);
    return contract;
  }

  async createExtendedContract(insertContract: InsertMvpol): Promise<SelectMvpol> {
    const id = Date.now();
    const contract: SelectMvpol = { 
      ...insertContract, 
      id, 
      createdAt: new Date() 
    };
    this.extendedContractsMap.set(contract.mvpNum, contract);
    return contract;
  }

  async getContractByNumber(contractNumber: number): Promise<SelectLfMvpol | undefined> {
    return this.contractsMap.get(contractNumber);
  }

  // عمليات التسلسل
  async getNextSequence(code: string): Promise<number> {
    const current = this.sequenceMap.get(code) || 0;
    const next = current + 1;
    this.sequenceMap.set(code, next);
    return next;
  }

  async updateSequence(code: string, lastNum: number): Promise<void> {
    this.sequenceMap.set(code, lastNum);
  }

  // عمليات الاستيراد
  async createImportStatus(insertStatus: InsertImportStatus): Promise<SelectImportStatus> {
    const id = Date.now();
    const status: SelectImportStatus = { 
      ...insertStatus, 
      id, 
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.importStatusMap.set(id, status);
    return status;
  }

  async updateImportStatus(id: number, updateData: Partial<InsertImportStatus>): Promise<void> {
    const existing = this.importStatusMap.get(id);
    if (existing) {
      const updated = { 
        ...existing, 
        ...updateData, 
        updatedAt: new Date() 
      };
      this.importStatusMap.set(id, updated);
    }
  }

  async getImportStatus(id: number): Promise<SelectImportStatus | undefined> {
    return this.importStatusMap.get(id);
  }

  // معالجة ملفات Excel
  async processExcelFile(file: Express.Multer.File, stage: 'stage1' | 'stage2'): Promise<ExcelProcessingResult> {
    // هذه محاكاة - في التطبيق الحقيقي ستقوم بمعالجة ملف Excel
    const mockRecords: ImportedRecord[] = [
      {
        id: randomUUID(),
        status: 'completed',
        contractNumber: '001LD01435700000',
        totalPremium: 194586,
        commission: 23149,
        asrCode: '921863',
        name: 'محمد أحمد علي',
        duration: 2,
        startDate: '14/03/2025',
        endDate: '14/03/2027',
        sumInsured: 9259291,
        basicPremium: 185186,
        identityNumber: '01234567891',
        birthDate: '15/05/1990',
        address: 'دمشق - المزة',
        phone: '0944123456'
      },
      {
        id: randomUUID(),
        status: 'completed',
        contractNumber: '001LD01435800000',
        totalPremium: 156245,
        commission: 19531,
        asrCode: '921864',
        name: 'فاطمة خالد محمود',
        duration: 3,
        startDate: '20/03/2025',
        endDate: '20/03/2028',
        sumInsured: 6516878,
        basicPremium: 195506,
        identityNumber: '01234567892',
        birthDate: '22/08/1985',
        address: 'حلب - الجميلية',
        phone: '0933654321'
      }
    ];

    // حفظ السجلات في الذاكرة
    mockRecords.forEach(record => {
      this.importedRecordsMap.set(record.id, record);
    });

    return {
      stage,
      recordsProcessed: mockRecords.length,
      totalRecords: mockRecords.length,
      errors: [],
      warnings: [],
      importedRecords: mockRecords
    };
  }

  // عرض السجلات المستوردة
  async getImportedRecords(limit: number = 50, offset: number = 0): Promise<ImportedRecord[]> {
    const records = Array.from(this.importedRecordsMap.values());
    return records.slice(offset, offset + limit);
  }

  async searchImportedRecords(query: string): Promise<ImportedRecord[]> {
    const records = Array.from(this.importedRecordsMap.values());
    const lowerQuery = query.toLowerCase();
    
    return records.filter(record => 
      record.name.toLowerCase().includes(lowerQuery) ||
      record.contractNumber.includes(lowerQuery) ||
      record.asrCode.includes(lowerQuery) ||
      record.identityNumber.includes(lowerQuery)
    );
  }

  // Oracle Database Operations
  async setOracleConnection(settings: OracleConnectionSettings): Promise<void> {
    this.oracleSettings = settings;
  }

  async testOracleConnection(): Promise<boolean> {
    // في التطبيق الحقيقي، ستتم محاولة الاتصال بـ Oracle
    return this.oracleSettings !== null;
  }

  async exportToOracle(records: ImportedRecord[]): Promise<boolean> {
    // في التطبيق الحقيقي، ستتم كتابة البيانات إلى Oracle
    console.log(`تصدير ${records.length} سجل إلى Oracle`);
    return true;
  }
}

// تطبيق قاعدة بيانات PostgreSQL (للإنتاج)
export class PostgresStorage implements IStorage {
  // TODO: تطبيق عمليات قاعدة البيانات الحقيقية
  
  async createInsured(insured: InsertInsured): Promise<SelectInsured> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async getInsuredByCode(asrCode: number): Promise<SelectInsured | undefined> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async createInsuredAddress(address: InsertInsuredadr): Promise<SelectInsuredadr> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async getInsuredAddress(asrCode: number): Promise<SelectInsuredadr | undefined> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async createContract(contract: InsertLfMvpol): Promise<SelectLfMvpol> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async createExtendedContract(contract: InsertMvpol): Promise<SelectMvpol> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async getContractByNumber(contractNumber: number): Promise<SelectLfMvpol | undefined> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async getNextSequence(code: string): Promise<number> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async updateSequence(code: string, lastNum: number): Promise<void> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async createImportStatus(status: InsertImportStatus): Promise<SelectImportStatus> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async updateImportStatus(id: number, status: Partial<InsertImportStatus>): Promise<void> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async getImportStatus(id: number): Promise<SelectImportStatus | undefined> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async processExcelFile(file: File, stage: 'stage1' | 'stage2'): Promise<ExcelProcessingResult> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async getImportedRecords(limit?: number, offset?: number): Promise<ImportedRecord[]> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async searchImportedRecords(query: string): Promise<ImportedRecord[]> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async setOracleConnection(settings: OracleConnectionSettings): Promise<void> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async testOracleConnection(): Promise<boolean> {
    throw new Error("PostgreSQL implementation not yet available");
  }

  async exportToOracle(records: ImportedRecord[]): Promise<boolean> {
    throw new Error("PostgreSQL implementation not yet available");
  }
}

// اختيار تطبيق التخزين
export const storage = new MemStorage();