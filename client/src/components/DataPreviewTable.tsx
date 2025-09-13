import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, FileText, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

interface ExcelRow {
  [key: string]: string | number;
}

interface DataPreviewTableProps {
  data: ExcelRow[];
  headers: string[];
  totalRows: number;
  className?: string;
}

export default function DataPreviewTable({ data, headers, totalRows, className }: DataPreviewTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const totalPages = Math.ceil(totalRows / rowsPerPage);

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
    console.log('Previous page clicked');
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
    console.log('Next page clicked');
  };

  // Mock validation results - showing some rows with issues
  const getRowStatus = (index: number) => {
    if (index === 1) return { type: 'warning', message: 'تاريخ غير صحيح' };
    if (index === 3) return { type: 'error', message: 'بيانات مفقودة' };
    return { type: 'valid', message: 'صحيح' };
  };

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          <CardTitle>معاينة البيانات</CardTitle>
        </div>
        <Badge variant="secondary" data-testid="text-total-rows">
          إجمالي السجلات: {totalRows}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16 text-right">#</TableHead>
                {headers.map((header, index) => (
                  <TableHead key={index} className="text-right">
                    {header}
                  </TableHead>
                ))}
                <TableHead className="w-20 text-right">الحالة</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length > 0 ? (
                data.map((row, index) => {
                  const status = getRowStatus(index);
                  return (
                    <TableRow key={index} data-testid={`row-data-${index}`}>
                      <TableCell className="font-medium text-right">
                        {(currentPage - 1) * rowsPerPage + index + 1}
                      </TableCell>
                      {headers.map((header, cellIndex) => (
                        <TableCell key={cellIndex} className="text-right">
                          {String(row[header] || '--')}
                        </TableCell>
                      ))}
                      <TableCell className="text-right">
                        <div className="flex items-center gap-1">
                          {status.type === 'valid' && (
                            <Badge variant="default" className="bg-green-100 text-green-800">
                              صحيح
                            </Badge>
                          )}
                          {status.type === 'warning' && (
                            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                              تحذير
                            </Badge>
                          )}
                          {status.type === 'error' && (
                            <Badge variant="destructive">
                              خطأ
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={headers.length + 2} className="text-center py-8">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <AlertTriangle className="h-8 w-8" />
                      <p>لا توجد بيانات للعرض</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-muted-foreground">
              عرض {(currentPage - 1) * rowsPerPage + 1} إلى {Math.min(currentPage * rowsPerPage, totalRows)} من {totalRows} سجل
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                data-testid="button-prev-page"
                className="hover-elevate"
              >
                <ChevronRight className="h-4 w-4 ml-1" />
                السابق
              </Button>
              <span className="text-sm font-medium px-3">
                {currentPage} من {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                data-testid="button-next-page"
                className="hover-elevate"
              >
                التالي
                <ChevronLeft className="h-4 w-4 mr-1" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}