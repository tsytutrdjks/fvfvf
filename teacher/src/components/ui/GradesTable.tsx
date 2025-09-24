import React from 'react';
import { Edit3, MessageCircle, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Grade } from '../../types';

interface GradesTableProps {
  grades: Grade[];
}

export const GradesTable: React.FC<GradesTableProps> = ({ grades }) => {
  const { students, materials, deleteGrade } = useData();

  const getStudentName = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    return student ? student.name : 'N/A';
  };

  const getMaterialName = (materialId: string) => {
    const material = materials.find(m => m.id === materialId);
    return material ? material.name : 'N/A';
  };

  const getGradeColor = (score: number, total: number) => {
    const percentage = (score / total) * 100;
    if (percentage >= 90) return 'bg-green-100 text-green-800';
    if (percentage >= 75) return 'bg-blue-100 text-blue-800';
    if (percentage >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الطالب</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">المادة/الامتحان</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الدرجة</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">التاريخ</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {grades.map((grade) => (
            <tr key={grade.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150">
              <td className="py-4 px-4">
                <div className="font-medium text-gray-900 dark:text-white">{getStudentName(grade.studentId)}</div>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">{getMaterialName(grade.materialId)}</span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className={`px-2 py-1 rounded-full text-sm font-medium ${getGradeColor(grade.score, grade.total)}`}>
                  {grade.score}/{grade.total}
                </span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">{grade.date}</span>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg transition-colors duration-200"
                    title="تعديل الدرجة"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  
                  <button
                    className="p-2 hover:bg-green-50 dark:hover:bg-green-900/20 text-gray-400 hover:text-green-600 dark:hover:text-green-400 rounded-lg transition-colors duration-200"
                    title="إرسال النتيجة"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteGrade(grade.id)}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors duration-200"
                    title="حذف الدرجة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {grades.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          لا توجد درجات للعرض
        </div>
      )}
    </div>
  );
};
