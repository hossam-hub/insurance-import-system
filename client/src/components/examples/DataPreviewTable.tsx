import DataPreviewTable from '../DataPreviewTable';

export default function DataPreviewTableExample() {
  // Todo: remove mock functionality
  const mockData = [
    { 
      'ASR_IDENTNUM': '4220003020', 
      'مكان الإصدار': 'دمشق', 
      'MVP_EFFDATE': '14/03/2025', 
      'duration': '2 سنوات',
      'SUMINS': '9,259,291',
      'MVP_PRMNET': '185,186',
      'MVP_PRMTOT': '194,586',
      'ASR_TITLE': 'Mrs.',
      'ASR_A_TITLE': 'السيدة',
      'ASR_A_FNAME': 'فاتن',
      'ASR_A_LNAME': 'الونوس',
      'ASR_A_FATHNAME': 'علي',
      'ASR_LNAME': 'ALWANNOS',
      'ASR_FNAME': 'FATEN',
      'ASR_FATHNAME': 'ALI',
      'ASR_BIRTHDATE': '15/09/1980',
      'العنوان العربي': 'المخرم الفوقاني - الحضارة - حمص',
      'العنوان الإنجليزي': 'Damascus , Qudsaya, Al-Ahdath descent',
      'ASR_SEX': 'F',
      'ASR_BIRTHPLACE': 'homs',
      'ASR_A_BIRTHPLACE': 'حمص',
      'ASRA_PHONE2': '0933333333'
    }
  ];

  const mockHeaders = ['ASR_IDENTNUM', 'مكان الإصدار', 'MVP_EFFDATE', 'duration', 'SUMINS', 'MVP_PRMNET', 'MVP_PRMTOT', 'ASR_A_FNAME', 'ASR_A_LNAME', 'ASR_A_FATHNAME', 'ASRA_PHONE2'];

  return (
    <div className="max-w-4xl mx-auto">
      <DataPreviewTable 
        data={mockData}
        headers={mockHeaders}
        totalRows={125}
      />
    </div>
  );
}