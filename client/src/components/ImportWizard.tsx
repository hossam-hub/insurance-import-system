import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Footprints } from 'lucide-react';
import FileUploadZone from './FileUploadZone';
import DataPreviewTable from './DataPreviewTable';
import ProcessingStatus from './ProcessingStatus';
import { cn } from '@/lib/utils';

interface ImportStep {
  id: string;
  title: string;
  status: 'pending' | 'active' | 'completed';
}

interface ImportWizardProps {
  isConnected: boolean;
  className?: string;
}

export default function ImportWizard({ isConnected, className }: ImportWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewData, setPreviewData] = useState<any[]>([]);

  const steps: ImportStep[] = [
    { id: 'upload', title: 'تحميل الملف', status: 'active' },
    { id: 'preview', title: 'معاينة البيانات', status: 'pending' },
    { id: 'process', title: 'معالجة البيانات', status: 'pending' }
  ];

  // Todo: remove mock functionality  
  const mockHeaders = ['ASR_IDENTNUM', 'مكان الإصدار', 'SUMINS', 'ASR_BIRTHDATE', 'ASR_A_FNAME', 'ASR_A_LNAME', 'ASR_A_FATHNAME', 'العنوان العربي', 'ASRA_PHONE2'];
  const mockData = [
    { 
      'ASR_IDENTNUM': '4220003020', 
      'مكان الإصدار': 'دمشق', 
      'SUMINS': '9259291',
      'ASR_BIRTHDATE': '15/09/1980',
      'ASR_A_FNAME': 'فاتن',
      'ASR_A_LNAME': 'الونوس',
      'ASR_A_FATHNAME': 'علي',
      'العنوان العربي': 'المخرم الفوقاني - الحضارة - حمص',
      'ASRA_PHONE2': '0933333333'
    }
  ];

  const mockProcessingSteps = [
    {
      id: 'validate',
      title: 'التحقق من البيانات وحساب الطوابع',
      status: 'completed' as const,
      message: 'تم حساب الطوابع والرسوم: الإجمالي 194,586 ل.س'
    },
    {
      id: 'asr-sequence',
      title: 'توليد asr_code من TBLSERNUM (TSR_CODE=asrnum001)',
      status: 'completed' as const,
      stage: 1 as const,
      message: 'تم توليد أرقام asr_code بنجاح'
    },
    {
      id: 'stage1-insert',
      title: 'إنشاء المؤمن لهم',
      status: 'completed' as const,
      stage: 1 as const,
      message: 'تم إنشاء جميع المؤمن لهم بنجاح'
    },
    {
      id: 'pol-sequence',
      title: 'توليد pol_num من TBLSERNUM (TSR_CODE=POL001)',
      status: 'completed' as const,
      stage: 2 as const,
      message: 'تم توليد أرقام العقود: 14357'
    },
    {
      id: 'stage2-insert',
      title: 'إنشاء العقود',
      status: 'completed' as const,
      stage: 2 as const,
      message: 'تم إنشاء العقود في 10 جداول بنجاح'
    }
  ];

  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
    setPreviewData(mockData);
    setCurrentStep(1);
    steps[0].status = 'completed';
    steps[1].status = 'active';
    console.log('File selected and preview generated');
  };

  const handleStartProcessing = () => {
    if (!isConnected) {
      console.log('Cannot start processing - not connected to database');
      return;
    }
    
    setIsProcessing(true);
    setCurrentStep(2);
    steps[1].status = 'completed';
    steps[2].status = 'active';
    console.log('Processing started');
  };

  const handleCancelProcessing = () => {
    setIsProcessing(false);
    console.log('Processing cancelled');
  };

  const getStepStatus = (index: number) => {
    if (index < currentStep) return 'completed';
    if (index === currentStep) return 'active';
    return 'pending';
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Progress Footprints */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <Footprints className="h-5 w-5 text-primary" />
            <CardTitle>معالج الاستيراد</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center" data-testid={`step-${step.id}`}>
                <div className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium",
                  getStepStatus(index) === 'completed' && "bg-green-500 text-white",
                  getStepStatus(index) === 'active' && "bg-primary text-primary-foreground",
                  getStepStatus(index) === 'pending' && "bg-muted text-muted-foreground"
                )}>
                  {index + 1}
                </div>
                <span className={cn(
                  "mr-2 text-sm font-medium",
                  getStepStatus(index) === 'active' && "text-primary",
                  getStepStatus(index) === 'completed' && "text-green-600"
                )}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={cn(
                    "w-16 h-px mx-4",
                    index < currentStep ? "bg-green-500" : "bg-muted"
                  )} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      {currentStep === 0 && (
        <FileUploadZone
          onFileSelect={handleFileSelect}
          isProcessing={isProcessing}
        />
      )}

      {currentStep === 1 && uploadedFile && (
        <div className="space-y-4">
          <DataPreviewTable
            data={previewData}
            headers={mockHeaders}
            totalRows={125}
          />
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={() => {
                setCurrentStep(0);
                setUploadedFile(null);
                setPreviewData([]);
                console.log('Back to upload step');
              }}
              data-testid="button-back"
              className="hover-elevate"
            >
              العودة
            </Button>
            <div className="flex gap-2">
              {!isConnected && (
                <Badge variant="destructive" className="mr-2">
                  يرجى الاتصال بقاعدة البيانات أولاً
                </Badge>
              )}
              <Button
                onClick={handleStartProcessing}
                disabled={!isConnected || isProcessing}
                data-testid="button-start-processing"
                className="hover-elevate"
              >
                بدء المعالجة
              </Button>
            </div>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <ProcessingStatus
          steps={mockProcessingSteps}
          currentStep={5}
          currentStage={2}
          totalRows={1}
          processedRows={1}
          stage1Completed={1}
          stage2Completed={1}
          successCount={1}
          errorCount={0}
          onCancel={handleCancelProcessing}
          onDownloadLog={() => console.log('Download log')}
        />
      )}
    </div>
  );
}