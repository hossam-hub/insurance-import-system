import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import ImportedRecordsTable from '@/components/ImportedRecordsTable';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { type ImportedRecord } from '@shared/schema';

export default function Records() {
  // Todo: Get connection status from global state or context
  const [isConnected] = useState(true); // Mock connected state for now
  const { toast } = useToast();

  // جلب السجلات المستوردة من API
  const { 
    data: records = [], 
    isLoading, 
    error, 
    refetch 
  } = useQuery<ImportedRecord[]>({
    queryKey: ['/api/imported-records'],
    enabled: true,
  });

  // جلب الإحصائيات
  const { 
    data: stats 
  } = useQuery({
    queryKey: ['/api/statistics'],
    enabled: true,
  });

  // إنشاء بيانات تجريبية للاختبار
  const handleGenerateSampleData = async () => {
    try {
      const response = await fetch('/api/generate-sample-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ count: 10 }),
      });

      if (!response.ok) {
        throw new Error('فشل في إنشاء البيانات التجريبية');
      }

      const result = await response.json();
      
      toast({
        title: "تم إنشاء البيانات التجريبية",
        description: `تم إنشاء ${result.recordsProcessed} سجل تجريبي بنجاح`,
      });

      // إعادة تحديث البيانات
      refetch();
    } catch (error) {
      console.error('خطأ في إنشاء البيانات التجريبية:', error);
      toast({
        title: "خطأ",
        description: "فشل في إنشاء البيانات التجريبية",
        variant: "destructive",
      });
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto p-6 space-y-6 max-w-7xl">
          <Header isConnected={isConnected} />
          
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">السجلات المستوردة</h1>
            <div className="text-red-600 dark:text-red-400">
              حدث خطأ في تحميل البيانات: {error instanceof Error ? error.message : 'خطأ غير معروف'}
            </div>
            <Button 
              onClick={() => refetch()} 
              className="mt-4"
              data-testid="button-retry"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              إعادة المحاولة
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 space-y-6 max-w-7xl">
        <Header isConnected={isConnected} />
        
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">السجلات المستوردة</h1>
          <p className="text-muted-foreground">
            عرض وإدارة جميع السجلات المستوردة من ملفات Excel مع إمكانية البحث والتصدير
          </p>
        </div>

        {/* إحصائيات المشروع */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">إجمالي السجلات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-total-records">
                  {stats.totalRecords?.toLocaleString('ar-SA') || 0}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">إجمالي الأقساط</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400" data-testid="text-total-premiums">
                  {stats.totalPremiums?.toLocaleString('ar-SA') || 0} ل.س
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">إجمالي العمولات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400" data-testid="text-total-commissions">
                  {stats.totalCommissions?.toLocaleString('ar-SA') || 0} ل.س
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">متوسط العمر</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-average-age">
                  {stats.averageAge || 0} سنة
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* أزرار التحكم */}
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <Button 
              onClick={() => refetch()} 
              variant="outline"
              disabled={isLoading}
              data-testid="button-refresh"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              تحديث البيانات
            </Button>
            
            <Button 
              onClick={handleGenerateSampleData} 
              variant="secondary"
              data-testid="button-generate-sample"
            >
              <Plus className="w-4 h-4 mr-2" />
              إنشاء بيانات تجريبية
            </Button>
          </div>
        </div>
        
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-flex items-center gap-2">
              <RefreshCw className="w-5 h-5 animate-spin" />
              جاري تحميل البيانات...
            </div>
          </div>
        ) : (
          <ImportedRecordsTable 
            records={records}
            totalCount={stats?.totalRecords || records.length}
          />
        )}
      </div>
    </div>
  );
}