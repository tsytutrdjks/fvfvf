import React from 'react';
import { Clock, MapPin } from 'lucide-react';

const Schedule: React.FC = () => {
  const schedule = [
    { day: 'السبت', time: '9:00 ص - 11:00 ص', subject: 'الجبر', location: 'قاعة A1' },
    { day: 'الأربعاء', time: '9:00 ص - 11:00 ص', subject: 'مراجعة عامة', location: 'قاعة A1' },
    { day: 'الخميس', time: '10:00 ص - 12:00 م', subject: 'حل تمارين', location: 'قاعة A2' },
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">جدول الحصص</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            جدول زمني منظم لجميع الحصص والدروس الأسبوعية
          </p>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
                <tr>
                  <th className="text-right py-6 px-8 font-semibold text-lg">اليوم</th>
                  <th className="text-right py-6 px-8 font-semibold text-lg">الوقت</th>
                  <th className="text-right py-6 px-8 font-semibold text-lg">المادة</th>
                  <th className="text-right py-6 px-8 font-semibold text-lg">المكان</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((lesson, index) => (
                  <tr 
                    key={index} 
                    className={`border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 ${
                      index % 2 === 0 ? 'bg-gray-50/50' : 'bg-white'
                    }`}
                  >
                    <td className="py-6 px-8 font-semibold text-gray-800 text-lg">{lesson.day}</td>
                    <td className="py-6 px-8 text-gray-600 font-medium">{lesson.time}</td>
                    <td className="py-6 px-8 font-semibold text-blue-600 text-lg">{lesson.subject}</td>
                    <td className="py-6 px-8 text-gray-600">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-indigo-500" />
                        {lesson.location}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
