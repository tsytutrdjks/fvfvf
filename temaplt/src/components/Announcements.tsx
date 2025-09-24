import React from 'react';
import { Megaphone, Calendar, Download } from 'lucide-react';

const Announcements: React.FC = () => {
  const announcements = [
    {
      id: 1,
      title: 'مذكرة الجبر - الوحدة الثالثة',
      content: 'تم رفع مذكرة الجبر للوحدة الثالثة، يرجى تحميلها ومراجعتها قبل الحصة القادمة',
      date: '2025-01-10',
      type: 'material',
      important: true,
    },
    {
      id: 2,
      title: 'موعد امتحان الهندسة',
      content: 'امتحان الهندسة سيكون يوم الأربعاء الموافق 15 يناير في تمام الساعة 10 صباحاً',
      date: '2025-01-08',
      type: 'exam',
      important: true,
    },
    {
      id: 3,
      title: 'تغيير موعد حصة الأحد',
      content: 'تم تغيير موعد حصة يوم الأحد من الساعة 9 إلى الساعة 11 صباحاً',
      date: '2025-01-05',
      type: 'schedule',
      important: false,
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Megaphone className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">آخر الإعلانات</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            تابع أهم الإعلانات والمذكرات والمواعيد المهمة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {announcements.map((announcement) => (
            <div 
              key={announcement.id}
              className={`card transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                announcement.important 
                  ? 'border-red-200 bg-gradient-to-br from-red-50 to-red-100' 
                  : 'hover:border-blue-300'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                  announcement.type === 'material' ? 'bg-purple-100 text-purple-800' :
                  announcement.type === 'exam' ? 'bg-orange-100 text-orange-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {announcement.type === 'material' && 'مذكرة'}
                  {announcement.type === 'exam' && 'امتحان'}
                  {announcement.type === 'schedule' && 'جدول'}
                </div>
                {announcement.important && (
                  <span className="px-3 py-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm rounded-full font-medium shadow-lg">
                    مهم
                  </span>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-4 leading-tight">
                {announcement.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                {announcement.content}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar className="w-5 h-5" />
                  {announcement.date}
                </div>
                {announcement.type === 'material' && (
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105">
                    <Download className="w-5 h-5" />
                    تحميل
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Announcements;