import ImportedRecordsTable from '../ImportedRecordsTable';

export default function ImportedRecordsTableExample() {
  // Todo: remove mock functionality
  const mockRecords = [
    {
      id: '1',
      status: 'completed' as const,
      contractNumber: '14357',
      totalPremium: 194586,
      commission: 23149,
      asrCode: '921863',
      name: 'فاتن علي الونوس',
      duration: 2,
      startDate: '14/03/2025',
      endDate: '14/03/2027',
      sumInsured: 9259291,
      basicPremium: 185186,
      identityNumber: '4220003020',
      birthDate: '15/09/1980',
      address: 'المخرم الفوقاني - الحضارة - حمص',
      phone: '0933333333'
    },
    {
      id: '2',
      status: 'completed' as const,
      contractNumber: '14358',
      totalPremium: 97293,
      commission: 11574,
      asrCode: '921864',
      name: 'أحمد محمد الشامي',
      duration: 1,
      startDate: '15/03/2025',
      endDate: '15/03/2026',
      sumInsured: 4629645,
      basicPremium: 46296,
      identityNumber: '4220003021',
      birthDate: '22/06/1989',
      address: 'الميدان - دمشق',
      phone: '0944444444'
    },
    {
      id: '3',
      status: 'processing' as const,
      contractNumber: '14359',
      totalPremium: 291879,
      commission: 34725,
      asrCode: '921865',
      name: 'نور سالم العلي',
      duration: 3,
      startDate: '16/03/2025',
      endDate: '16/03/2028',
      sumInsured: 9729300,
      basicPremium: 291879,
      identityNumber: '4220003022',
      birthDate: '10/11/1996',
      address: 'الصالحية - دمشق',
      phone: '0955555555'
    },
    {
      id: '4',
      status: 'completed' as const,
      contractNumber: '14360',
      totalPremium: 145939,
      commission: 17293,
      asrCode: '921866',
      name: 'سارة يوسف الحسن',
      duration: 2,
      startDate: '17/03/2025',
      endDate: '17/03/2027',
      sumInsured: 6934650,
      basicPremium: 138693,
      identityNumber: '4220003023',
      birthDate: '05/08/1972',
      address: 'المزة - دمشق',
      phone: '0966666666'
    },
    {
      id: '5',
      status: 'failed' as const,
      contractNumber: '14361',
      totalPremium: 0,
      commission: 0,
      asrCode: '921867',
      name: 'خالد عمر الأسود',
      duration: 2,
      startDate: '18/03/2025',
      endDate: '18/03/2027',
      sumInsured: 8500000,
      basicPremium: 0,
      identityNumber: '4220003024',
      birthDate: '12/01/1983',
      address: 'القصاع - دمشق',
      phone: '0977777777'
    },
    {
      id: '6',
      status: 'completed' as const,
      contractNumber: '14362',
      totalPremium: 73166,
      commission: 8668,
      asrCode: '921868',
      name: 'ليلى جمال الدين',
      duration: 1,
      startDate: '19/03/2025',
      endDate: '19/03/2026',
      sumInsured: 3466800,
      basicPremium: 34668,
      identityNumber: '4220003025',
      birthDate: '30/04/1995',
      address: 'الشعلان - دمشق',
      phone: '0988888888'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <ImportedRecordsTable 
        records={mockRecords}
        totalCount={125}
      />
    </div>
  );
}