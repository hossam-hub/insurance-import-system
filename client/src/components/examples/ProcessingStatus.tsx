import ProcessingStatus from '../ProcessingStatus';

export default function ProcessingStatusExample() {
  // Todo: remove mock functionality
  const mockSteps = [
    {
      id: 'validate',
      title: 'التحقق من صحة البيانات وحساب الأقساط',
      status: 'completed' as const,
      message: 'تم التحقق من البيانات وحساب جميع الطوابع والرسوم',
      details: 'القسط الأساسي: 9,259,291 × 2% = 185,186 | الطابع النسبي: 1,900 | طابع الإعمار: 900 | الإدارة المحلية: 600 | المجهود الحربي: 600 | الشهداء: 400 | الرسوم الثابتة: 5,000 | الإجمالي: 194,586'
    },
    {
      id: 'asr-sequence',
      title: 'توليد asr_code من TBLSERNUM (TSR_CODE=asrnum001)',
      status: 'completed' as const,
      stage: 1 as const,
      message: 'تم توليد أرقام asr_code بنجاح',
      details: 'asr_code المولد: 921863'
    },
    {
      id: 'stage1-insert',
      title: 'إنشاء بيانات المؤمن لهم في الجداول',
      status: 'completed' as const,
      stage: 1 as const,
      message: 'تم إنشاء جميع المؤمن لهم بنجاح',
      details: 'أدرج 1 سجل في جدولي insured (ASR_CODE: 921863) و insuredadr (ASRA_CODE: 921863, ASRA_KEY: 09218631)'
    },
    {
      id: 'pol-sequence',
      title: 'توليد pol_num من TBLSERNUM (TSR_CODE=POL001)',
      status: 'completed' as const,
      stage: 2 as const,
      message: 'تم توليد أرقام العقود بنجاح',
      details: 'pol_num المولد: 14357 (MVP_NUM, POL_NUM)'
    },
    {
      id: 'stage2-insert',
      title: 'إنشاء العقود في الجداول',
      status: 'completed' as const,
      stage: 2 as const,
      message: 'تم إنشاء جميع العقود بنجاح',
      details: 'أدرج عقد رقم 14357 في 10 جداول: LF_MVPOL, MVPOL, LF_MVPOLASR, LF_MVPOLBENEF, LF_MVPOLCOVER, LF_MVPOLTXT, LF_POLICY, POLICY, LF_POLICYCOVER, LF_POLICYTXT'
    },
    {
      id: 'verify',
      title: 'التحقق من سلامة البيانات النهائية',
      status: 'completed' as const,
      message: 'تم التحقق من ربط البيانات بنجاح',
      details: 'ربط صحيح: ASR_CODE=921863 ↔ POL_NUM=14357 في جميع الجداول'
    }
  ];

  const handleCancel = () => {
    console.log('Processing cancelled');
  };

  const handleDownloadLog = () => {
    console.log('Download log clicked');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <ProcessingStatus
        steps={mockSteps}
        currentStep={5}
        currentStage={2}
        totalRows={1}
        processedRows={1}
        stage1Completed={1}
        stage2Completed={1}
        successCount={1}
        errorCount={0}
        onCancel={handleCancel}
        onDownloadLog={handleDownloadLog}
      />
    </div>
  );
}