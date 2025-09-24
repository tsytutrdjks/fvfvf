import React from 'react';
import { MessageCircle, CreditCard, Phone, CheckCircle, AlertTriangle } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface PaymentsTableProps {
  selectedClass: string;
  selectedStatus: string;
  searchTerm: string;
}

export const PaymentsTable: React.FC<PaymentsTableProps> = ({
  selectedClass,
  selectedStatus,
  searchTerm
}) => {
  const { students, updateStudent } = useData();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonthIndex = new Date().getMonth();

  const filteredPayments = students.filter(student => {
    const matchesClass = selectedClass === 'all' || student.level === selectedClass;
    // The status filter is not directly applicable anymore, so we'll ignore it for now.
    // You might want to re-implement it based on the monthlyPayments.
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.phone.includes(searchTerm);
    return matchesClass && matchesSearch;
  });

  const getClassLabel = (classCode: string) => {
    switch (classCode) {
      case 'grade3': return 'الثالث الثانوي';
      case 'grade2': return 'الثاني الثانوي';
      case 'grade1': return 'الأول الثانوي';
      default: return classCode;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return (
          <span className="flex items-center gap-1 bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
            <CheckCircle className="w-3 h-3" />
            مدفوع
          </span>
        );
      case 'pending':
        return (
          <span className="flex items-center gap-1 bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">
            <CreditCard className="w-3 h-3" />
            معلق
          </span>
        );
      case 'overdue':
        return (
          <span className="flex items-center gap-1 bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">
            <AlertTriangle className="w-3 h-3" />
            متأخر
          </span>
        );
      default:
        return null;
    }
  };

  const toggleMonthPayment = (studentId: string, month: string) => {
    const student = students.find(s => s.id === studentId);
    if (student) {
      const currentPayments = student.monthlyPayments || {};
      const newMonthlyPayments = { ...currentPayments, [month]: !currentPayments[month] };
      updateStudent({ ...student, monthlyPayments: newMonthlyPayments });
    }
  };

  const sendWhatsAppReminder = (phone: string, name: string) => {
    // في التطبيق الحقيقي، هذا سيكون API call
    console.log(`إرسال تذكير واتساب إلى ${name} على ${phone}`);
    alert(`تم إرسال تذكير دفع إلى ${name}`);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الطالب</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الكود</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الصف</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الشهور</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {filteredPayments.map((payment) => (
            <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150">
              <td className="py-4 px-4">
                <div>
                  <div className="font-medium text-gray-900">{payment.name}</div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                    <Phone className="w-3 h-3" />
                    {payment.phone}
                  </div>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded">
                  {payment.id}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-gray-600">{getClassLabel(payment.level)}</span>
              </td>
              <td className="py-4 px-4 text-center">
                <div className="flex flex-wrap gap-2 justify-center">
                  {months.map((month, index) => {
                    const monthlyPayments = payment.monthlyPayments || {};
                    const isPaid = monthlyPayments[month];
                    const isEnabled = index <= currentMonthIndex;
                    return (
                      <div key={month} className="flex flex-col items-center">
                        <span className="text-xs text-gray-500 mb-1">{`شهر ${index + 1}`}</span>
                        <button
                          onClick={() => isEnabled && toggleMonthPayment(payment.id, month)}
                          disabled={!isEnabled}
                          className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center ${
                            isPaid ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                          } ${!isEnabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          {isPaid ? '✓' : '✗'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => sendWhatsAppReminder(payment.phone, payment.name)}
                    className="p-2 hover:bg-green-50 text-gray-400 hover:text-green-600 rounded-lg transition-colors duration-200"
                    title="إرسال تذكير واتساب"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  <button
                    className="p-2 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-lg transition-colors duration-200"
                    title="تفاصيل الدفع"
                  >
                    <CreditCard className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {filteredPayments.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          لا توجد نتائج للبحث الحالي
        </div>
      )}
    </div>
  );
};
