import React from 'react';
import { QrCode, MessageCircle, Edit3, Phone, Trash2 } from 'lucide-react';
import { Student } from '../../types';
import { useData } from '../../context/DataContext';

interface StudentsTableProps {
  students: Student[];
}

export const StudentsTable: React.FC<StudentsTableProps> = ({ students }) => {
  const { deleteStudent } = useData();

  const getLevelLabel = (levelCode: string) => {
    switch (levelCode) {
      case 'الصف الثالث الثانوي': return 'الثالث الثانوي';
      case 'الصف الثاني الثانوي': return 'الثاني الثانوي';
      case 'الصف الأول الثانوي': return 'الأول الثانوي';
      case 'الصف الثالث الإعدادي': return 'الثالث الإعدادي';
      case 'الصف الثاني الإعدادي': return 'الثاني الإعدادي';
      case 'الصف الأول الإعدادي': return 'الأول الإعدادي';
      default: return levelCode;
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الطالب</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الكود</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">المستوى</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">رقم الهاتف</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">رقم ولي الأمر</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150">
              <td className="py-4 px-4">
                <div className="font-medium text-gray-900">{student.name}</div>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-gray-600">{student.code}</span>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-gray-600">{getLevelLabel(student.level)}</span>
              </td>
              <td className="py-4 px-4 text-center">
                <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
                  <Phone className="w-3 h-3" />
                  <span>{student.phone}</span>
                </div>
              </td>
              <td className="py-4 px-4 text-center">
                <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
                  <Phone className="w-3 h-3" />
                  <span>{student.parentPhone}</span>
                </div>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    className="p-2 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-lg transition-colors duration-200"
                    title="عرض QR Code"
                  >
                    <QrCode className="w-4 h-4" />
                  </button>
                  
                  <button
                    className="p-2 hover:bg-green-50 text-gray-400 hover:text-green-600 rounded-lg transition-colors duration-200"
                    title="إرسال واتساب"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  <button
                    className="p-2 hover:bg-yellow-50 text-gray-400 hover:text-yellow-600 rounded-lg transition-colors duration-200"
                    title="تعديل البيانات"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteStudent(student.id)}
                    className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-colors duration-200"
                    title="حذف الطالب"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {students.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          لا توجد نتائج للبحث الحالي
        </div>
      )}
    </div>
  );
};
