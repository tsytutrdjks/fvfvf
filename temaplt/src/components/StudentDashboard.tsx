import React from 'react';
import { ArrowRight, CheckCircle, XCircle, FileText, DollarSign, Calendar, Award } from 'lucide-react';

interface StudentDashboardProps {
  studentData: any;
  onBack: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ studentData, onBack }) => {
  if (!studentData) return null;

  const attendancePercentage = Math.round((studentData.attendance.present / studentData.attendance.total) * 100);

  return (
    <main className="container-custom px-6 py-12 min-h-screen">
      <div className="flex items-center gap-4 mb-10">
        <button
          onClick={onBack}
          className="flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm hover:bg-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl font-medium border border-gray-200"
        >
          <ArrowRight className="w-5 h-5" />
          العودة للرئيسية
        </button>
        <h1 className="text-3xl font-bold gradient-text">لوحة متابعة الطالب</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Student Info */}
        <div className="lg:col-span-3 card mb-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center text-white text-2xl font-bold shadow-xl">
              {studentData.name.split(' ')[0][0]}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{studentData.name}</h2>
              <p className="text-gray-600 text-lg font-medium">كود الطالب: {studentData.code}</p>
            </div>
          </div>
        </div>

        {/* Attendance Card */}
        <div className="card hidden md:block">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">الحضور والغياب</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 font-medium">إجمالي الحصص</span>
              <span className="font-bold text-xl">{studentData.attendance.total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 font-medium">الحضور</span>
              <span className="font-bold text-xl text-green-600">{studentData.attendance.present}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 font-medium">الغياب</span>
              <span className="font-bold text-xl text-red-600">{studentData.attendance.absent}</span>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600 font-medium">نسبة الحضور</span>
                <span className="font-bold text-xl text-blue-600">{attendancePercentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 h-3 rounded-full transition-all duration-700 shadow-lg"
                  style={{ width: `${attendancePercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Card */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">المدفوعات</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              {studentData.payments.paid ? (
                <CheckCircle className="w-7 h-7 text-green-600" />
              ) : (
                <XCircle className="w-7 h-7 text-red-600" />
              )}
              <span className={`font-semibold text-lg ${studentData.payments.paid ? 'text-green-600' : 'text-red-600'}`}>
                {studentData.payments.paid ? 'تم الدفع' : 'لم يتم الدفع'}
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 font-medium">المبلغ</span>
                <span className="font-bold text-lg">{studentData.payments.amount} جنيه</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 font-medium">تاريخ الاستحقاق</span>
                <span className="font-semibold text-lg">{studentData.payments.dueDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notes Card */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">المذكرات</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
              {studentData.notes.received ? (
                <CheckCircle className="w-7 h-7 text-green-600" />
              ) : (
                <XCircle className="w-7 h-7 text-red-600" />
              )}
              <span className={`font-semibold text-lg ${studentData.notes.received ? 'text-green-600' : 'text-red-600'}`}>
                {studentData.notes.received ? 'تم الاستلام' : 'لم يستلم'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">عدد المذكرات</span>
              <span className="font-bold text-lg">{studentData.notes.count}</span>
            </div>
          </div>
        </div>

        {/* Exams Section */}
        <div className="lg:col-span-3 card hidden md:block">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800">الامتحانات والدرجات</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200 bg-gray-50">
                  <th className="text-right py-5 px-6 font-semibold text-gray-700 text-lg">اسم الامتحان</th>
                  <th className="text-right py-5 px-6 font-semibold text-gray-700 text-lg">التاريخ</th>
                  <th className="text-center py-5 px-6 font-semibold text-gray-700 text-lg">الحضور</th>
                  <th className="text-center py-5 px-6 font-semibold text-gray-700 text-lg">الدرجة</th>
                </tr>
              </thead>
              <tbody>
                {studentData.exams.map((exam: any, index: number) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200">
                    <td className="py-6 px-6 font-semibold text-lg">{exam.name}</td>
                    <td className="py-6 px-6 text-gray-600 font-medium">{exam.date}</td>
                    <td className="py-6 px-6 text-center">
                      {exam.attended ? (
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100 to-green-200 text-green-800 rounded-xl font-semibold">
                          <CheckCircle className="w-5 h-5" />
                          حضر
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-100 to-red-200 text-red-800 rounded-xl font-semibold">
                          <XCircle className="w-5 h-5" />
                          غاب
                        </span>
                      )}
                    </td>
                    <td className="py-6 px-6 text-center">
                      {exam.score !== null ? (
                        <span className={`font-bold text-xl ${exam.score >= 85 ? 'text-green-600' : exam.score >= 70 ? 'text-orange-600' : 'text-red-600'}`}>
                          {exam.score}%
                        </span>
                      ) : (
                        <span className="text-gray-400 font-medium">لم يحضر</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
};

export default StudentDashboard;
