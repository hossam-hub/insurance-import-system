import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, Clock, Database, AlertCircle, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProcessingStep {
  id: string;
  title: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  message?: string;
  details?: string;
  stage?: 1 | 2;
}

interface ProcessingStatusProps {
  steps: ProcessingStep[];
  currentStep: number;
  currentStage: 1 | 2;
  totalRows: number;
  processedRows: number;
  stage1Completed: number;
  stage2Completed: number;
  successCount: number;
  errorCount: number;
  onCancel?: () => void;
  onDownloadLog?: () => void;
  className?: string;
}

export default function ProcessingStatus({
  steps,
  currentStep,
  currentStage,
  totalRows,
  processedRows,
  stage1Completed,
  stage2Completed,
  successCount,
  errorCount,
  onCancel,
  onDownloadLog,
  className
}: ProcessingStatusProps) {
  const progress = totalRows > 0 ? (processedRows / totalRows) * 100 : 0;
  const stage1Progress = totalRows > 0 ? (stage1Completed / totalRows) * 100 : 0;
  const stage2Progress = totalRows > 0 ? (stage2Completed / totalRows) * 100 : 0;
  const isCompleted = processedRows === totalRows;
  const hasErrors = errorCount > 0;

  const getStepIcon = (status: ProcessingStep['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'processing':
        return <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: ProcessingStep['status']) => {
    switch (status) {
      case 'completed':
        return <Badge variant="default" className="bg-green-100 text-green-800">مكتمل</Badge>;
      case 'error':
        return <Badge variant="destructive">خطأ</Badge>;
      case 'processing':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">جاري المعالجة</Badge>;
      default:
        return <Badge variant="outline">في الانتظار</Badge>;
    }
  };

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <div className="flex items-center gap-2">
          <Database className="h-5 w-5 text-primary" />
          <CardTitle>حالة المعالجة</CardTitle>
        </div>
        {isCompleted && (
          <Badge 
            variant={hasErrors ? "destructive" : "default"} 
            className={hasErrors ? "" : "bg-green-100 text-green-800"}
            data-testid="status-completed"
          >
            {hasErrors ? "مكتمل مع أخطاء" : "مكتمل بنجاح"}
          </Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Overview */}
        <div className="space-y-4">
          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>التقدم الإجمالي</span>
              <span className="font-medium" data-testid="text-progress">
                {processedRows} من {totalRows} ({Math.round(progress)}%)
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Stage Progress */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-blue-600 font-medium">إنشاء المؤمن لهم</span>
                <span>{Math.round(stage1Progress)}%</span>
              </div>
              <Progress value={stage1Progress} className="h-1" />
              <p className="text-xs text-muted-foreground" data-testid="text-stage1-progress">
                {stage1Completed} سجل مكتمل
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-purple-600 font-medium">إنشاء العقود</span>
                <span>{Math.round(stage2Progress)}%</span>
              </div>
              <Progress value={stage2Progress} className="h-1" />
              <p className="text-xs text-muted-foreground" data-testid="text-stage2-progress">
                {stage2Completed} سجل مكتمل
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="space-y-1">
              <p className="text-2xl font-bold text-green-600" data-testid="text-success-count">
                {successCount}
              </p>
              <p className="text-xs text-muted-foreground">نجح</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-red-600" data-testid="text-error-count">
                {errorCount}
              </p>
              <p className="text-xs text-muted-foreground">فشل</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-muted-foreground">
                {totalRows - processedRows}
              </p>
              <p className="text-xs text-muted-foreground">متبقي</p>
            </div>
          </div>
        </div>

        {/* Processing Steps */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm">خطوات المعالجة</h4>
          <div className="space-y-2">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-lg border",
                  step.status === 'processing' && "bg-blue-50 border-blue-200",
                  step.status === 'completed' && "bg-green-50 border-green-200",
                  step.status === 'error' && "bg-red-50 border-red-200",
                  step.stage === 1 && "border-r-4 border-r-blue-500",
                  step.stage === 2 && "border-r-4 border-r-purple-500"
                )}
                data-testid={`step-${step.id}`}
              >
                <div className="mt-0.5">
                  {getStepIcon(step.status)}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">{step.title}</p>
                      {step.stage && (
                        <Badge 
                          variant="outline" 
                          className={cn(
                            "text-xs px-2 py-0",
                            step.stage === 1 && "border-blue-300 text-blue-700",
                            step.stage === 2 && "border-purple-300 text-purple-700"
                          )}
                        >
                          المرحلة {step.stage}
                        </Badge>
                      )}
                    </div>
                    {getStatusBadge(step.status)}
                  </div>
                  {step.message && (
                    <p className="text-sm text-muted-foreground">{step.message}</p>
                  )}
                  {step.details && (
                    <p className="text-xs text-muted-foreground">{step.details}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between gap-3">
          <div className="flex gap-2">
            {onDownloadLog && (errorCount > 0 || isCompleted) && (
              <Button
                variant="outline"
                size="sm"
                onClick={onDownloadLog}
                data-testid="button-download-log"
                className="hover-elevate"
              >
                <Download className="h-4 w-4 ml-1" />
                تحميل التقرير
              </Button>
            )}
          </div>
          
          {onCancel && !isCompleted && (
            <Button
              variant="destructive"
              size="sm"
              onClick={onCancel}
              data-testid="button-cancel"
              className="hover-elevate"
            >
              إيقاف المعالجة
            </Button>
          )}
        </div>

        {/* Warnings */}
        {hasErrors && isCompleted && (
          <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-amber-800">تم العثور على أخطاء أثناء المعالجة</p>
              <p className="text-amber-700">يرجى مراجعة التقرير المفصل للاطلاع على الأخطاء وإصلاحها.</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}