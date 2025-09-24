import React from 'react';
import { Users, Star, TrendingUp } from 'lucide-react';

const Students: React.FC = () => {
  const students = [
    { id: 1, name: 'أحمد محمد علي', grade: 95, attendance: 98, status: 'ممتاز' },
    { id: 2, name: 'فاطمة أحمد حسن', grade: 88, attendance: 95, status: 'جيد جداً' },
    { id: 3, name: 'محمد عبدالله سالم', grade: 92, attendance: 90, status: 'ممتاز' },
    { id: 4, name: 'نور الهدى إبراهيم', grade: 85, attendance: 88, status: 'جيد جداً' },
    { id: 5, name: 'عمر حسام محمود', grade: 78, attendance: 85, status: 'جيد' },
    { id: 6, name: 'ريم طارق سعيد', grade: 91, attendance: 92, status: 'ممتاز' },
  ];

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 80) return 'text-blue-600';
    if (grade >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const getStatusColor = (status: string) => {
    if (status === 'ممتاز') return 'bg-green-100 text-green-800';
    if (status === 'جيد جداً') return 'bg-blue-100 text-blue-800';
    if (status === 'جيد') return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <section className="section-padding bg-gradient-to-br from-white via-slate-50 to-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">طلاب المجموعة</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            نظرة عامة على أداء وحضور جميع الطلاب في المجموعة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {students.map((student) => (
            <div 
              key={student.id}
              className="card hover:border-blue-300 transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:shadow-xl transition-all duration-300">
                  {student.name.split(' ')[0][0]}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{student.name}</h3>
                  <p className="text-gray-500 font-medium">طالب #{student.id.toString().padStart(3, '0')}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">المعدل العام</span>
                  <span className={`font-bold text-xl ${getGradeColor(student.grade)}`}>
                    {student.grade}%
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">نسبة الحضور</span>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="font-bold text-green-600 text-lg">{student.attendance}%</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">التقدير</span>
                  <span className={`px-4 py-2 rounded-xl font-semibold ${getStatusColor(student.status)}`}>
                    {student.status}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 h-3 rounded-full transition-all duration-700 shadow-lg"
                    style={{ width: `${student.grade}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Students;