import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Download, Search, Filter } from 'lucide-react';
import * as XLSX from 'xlsx';
import { type ImportedRecord } from '@shared/schema';

interface ImportedRecordsTableProps {
  records: ImportedRecord[];
  totalCount?: number;
}

// حساب العمر من تاريخ الميلاد
function calculateAge(birthDate: string): number {
  const birth = new Date(birthDate.split('/').reverse().join('-')); // تحويل من dd/mm/yyyy إلى yyyy-mm-dd
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
}

// تنسيق الأرقام بالفواصل
function formatNumber(num: number): string {
  return num.toLocaleString('en-US');
}

// تصدير البيانات إلى Excel
function exportToExcel(records: ImportedRecord[], filename: string = 'imported-records') {
  const exportData = records.map(record => ({
    'رقم العقد': record.contractNumber,
    'الحالة': record.status === 'completed' ? 'مكتمل' : record.status === 'processing' ? 'قيد المعالجة' : 'فشل',
    'كود ASR': record.asrCode,
    'الاسم الكامل': record.name,
    'رقم الهوية': record.identityNumber,
    'تاريخ الميلاد': record.birthDate,
    'العمر': calculateAge(record.birthDate),
    'المدة (سنوات)': record.duration,
    'تاريخ البداية': record.startDate,
    'تاريخ النهاية': record.endDate,
    'مبلغ التأمين': formatNumber(record.sumInsured),
    'القسط الأساسي': formatNumber(record.basicPremium),
    'القسط الإجمالي': formatNumber(record.totalPremium),
    'العمولة': formatNumber(record.commission),
    'العنوان': record.address,
    'الهاتف': record.phone
  }));

  const ws = XLSX.utils.json_to_sheet(exportData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'السجلات المستوردة');
  
  // تعيين عرض الأعمدة
  const colWidths = [
    { wch: 15 }, // رقم العقد
    { wch: 12 }, // الحالة
    { wch: 15 }, // كود ASR
    { wch: 25 }, // الاسم
    { wch: 15 }, // رقم الهوية
    { wch: 15 }, // تاريخ الميلاد
    { wch: 8 },  // العمر
    { wch: 12 }, // المدة
    { wch: 15 }, // تاريخ البداية
    { wch: 15 }, // تاريخ النهاية
    { wch: 18 }, // مبلغ التأمين
    { wch: 18 }, // القسط الأساسي
    { wch: 18 }, // القسط الإجمالي
    { wch: 15 }, // العمولة
    { wch: 30 }, // العنوان
    { wch: 15 }  // الهاتف
  ];
  ws['!cols'] = colWidths;
  
  XLSX.writeFile(wb, `${filename}.xlsx`);
}

// حالة الشارة
function getStatusBadge(status: ImportedRecord['status']) {
  switch (status) {
    case 'completed':
      return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">مكتمل</Badge>;
    case 'processing':
      return <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">قيد المعالجة</Badge>;
    case 'failed':
      return <Badge variant="secondary" className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">فشل</Badge>;
    default:
      return <Badge variant="secondary">غير محدد</Badge>;
  }
}

export default function ImportedRecordsTable({ records, totalCount }: ImportedRecordsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // تصفية السجلات
  const filteredRecords = records.filter(record => {
    const matchesSearch = searchTerm === '' || 
      record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.contractNumber.includes(searchTerm) ||
      record.asrCode.includes(searchTerm) ||
      record.identityNumber.includes(searchTerm);
    
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleExport = () => {
    const timestamp = new Date().toISOString().slice(0, 10);
    exportToExcel(filteredRecords, `imported-records-${timestamp}`);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl font-bold">
              السجلات المستوردة ({filteredRecords.length} من {totalCount || records.length})
            </CardTitle>
            <Button 
              onClick={handleExport}
              className="flex items-center gap-2"
              data-testid="button-export-records"
            >
              <Download className="w-4 h-4" />
              تصدير إلى Excel
            </Button>
          </div>
          
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="البحث بالاسم، رقم العقد، كود ASR، أو رقم الهوية..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
                data-testid="input-search-records"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-md border border-input bg-background text-sm"
                data-testid="select-status-filter"
              >
                <option value="all">جميع الحالات</option>
                <option value="completed">مكتمل</option>
                <option value="processing">قيد المعالجة</option>
                <option value="failed">فشل</option>
              </select>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">الحالة</TableHead>
                <TableHead className="text-right">رقم العقد</TableHead>
                <TableHead className="text-right">كود ASR</TableHead>
                <TableHead className="text-right">الاسم الكامل</TableHead>
                <TableHead className="text-right">العمر</TableHead>
                <TableHead className="text-right">المدة</TableHead>
                <TableHead className="text-right">تاريخ البداية</TableHead>
                <TableHead className="text-right">تاريخ النهاية</TableHead>
                <TableHead className="text-right">القسط الأساسي</TableHead>
                <TableHead className="text-right">القسط الإجمالي</TableHead>
                <TableHead className="text-right">العمولة</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((record) => {
                const computedAge = calculateAge(record.birthDate);
                return (
                  <TableRow key={record.id} className="hover-elevate">
                    <TableCell>{getStatusBadge(record.status)}</TableCell>
                    <TableCell className="font-mono text-sm" data-testid={`text-contract-${record.id}`}>
                      {record.contractNumber}
                    </TableCell>
                    <TableCell className="font-mono text-sm" data-testid={`text-asr-${record.id}`}>
                      {record.asrCode}
                    </TableCell>
                    <TableCell className="font-semibold" data-testid={`text-name-${record.id}`}>
                      {record.name}
                    </TableCell>
                    <TableCell data-testid={`text-age-${record.id}`}>
                      {computedAge} سنة
                    </TableCell>
                    <TableCell data-testid={`text-duration-${record.id}`}>
                      {record.duration} سنوات
                    </TableCell>
                    <TableCell className="text-sm" data-testid={`text-start-date-${record.id}`}>
                      {record.startDate}
                    </TableCell>
                    <TableCell className="text-sm" data-testid={`text-end-date-${record.id}`}>
                      {record.endDate}
                    </TableCell>
                    <TableCell className="font-semibold text-orange-600 dark:text-orange-400" data-testid={`text-basic-premium-${record.id}`}>
                      {formatNumber(record.basicPremium)} ل.س
                    </TableCell>
                    <TableCell className="font-semibold text-green-600 dark:text-green-400" data-testid={`text-total-premium-${record.id}`}>
                      {formatNumber(record.totalPremium)} ل.س
                    </TableCell>
                    <TableCell className="font-semibold text-blue-600 dark:text-blue-400" data-testid={`text-commission-${record.id}`}>
                      {formatNumber(record.commission)} ل.س
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          
          {filteredRecords.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              {searchTerm || statusFilter !== 'all' 
                ? 'لا توجد سجلات تطابق معايير البحث' 
                : 'لا توجد سجلات مستوردة بعد'
              }
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}