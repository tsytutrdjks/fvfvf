import React from 'react';
import { GraduationCap, Award, BookOpen, Users, Star, Calendar } from 'lucide-react';

const AboutTeacher: React.FC = () => {
  const teacherInfo = {
    name: 'الأستاذ أحمد محمد',
    title: 'مدرس الرياضيات - المرحلة الثانوية',
    image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=400',
    experience: '15 سنة',
    students: '500+ طالب',
    successRate: '95%',
    description: 'مدرس رياضيات متخصص مع خبرة واسعة في تدريس المرحلة الثانوية. حاصل على بكالوريوس الرياضيات من جامعة القاهرة وماجستير في التربية. أؤمن بأن الرياضيات ليست مجرد أرقام ومعادلات، بل هي لغة الكون التي تساعد الطلاب على فهم العالم من حولهم.',
    achievements: [
      'حاصل على جائزة أفضل مدرس رياضيات لعام 2023',
      'مؤلف كتاب "الرياضيات المبسطة للثانوية العامة"',
      'مدرب معتمد في استخدام التكنولوجيا في التعليم',
      'عضو في الجمعية المصرية لمدرسي الرياضيات'
    ],
    specializations: [
      'الجبر والهندسة التحليلية',
      'التفاضل والتكامل',
      'الإحصاء والاحتمالات',
      'الهندسة المستوية والفراغية'
    ]
  };

  return (
    <section className="section-padding bg-gradient-to-br from-white via-blue-50/50 to-indigo-50/50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">عن المدرس</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            تعرف على خبرات ومؤهلات المدرس وإنجازاته في مجال التعليم
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Teacher Profile Card */}
          <div className="lg:col-span-1">
            <div className="card text-center sticky top-8">
              <div className="relative mb-6">
                <img
                  src={teacherInfo.image}
                  alt={teacherInfo.name}
                  className="w-36 h-36 rounded-3xl mx-auto object-cover border-4 border-blue-200 shadow-2xl"
                />
                <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-gradient-to-r from-green-400 to-green-500 rounded-full border-4 border-white shadow-lg"></div>
              </div>
              
              <h3 className="text-3xl font-bold text-gray-800 mb-3">{teacherInfo.name}</h3>
              <p className="text-blue-600 font-semibold mb-8 text-lg">{teacherInfo.title}</p>
              
              <div className="grid grid-cols-1 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Calendar className="w-6 h-6 text-blue-600" />
                    <span className="font-semibold text-gray-700">سنوات الخبرة</span>
                  </div>
                  <span className="text-3xl font-bold text-blue-600">{teacherInfo.experience}</span>
                </div>
                
                <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-6 border border-teal-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Users className="w-6 h-6 text-teal-600" />
                    <span className="font-semibold text-gray-700">عدد الطلاب</span>
                  </div>
                  <span className="text-3xl font-bold text-teal-600">{teacherInfo.students}</span>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Star className="w-6 h-6 text-green-600" />
                    <span className="font-semibold text-gray-700">معدل النجاح</span>
                  </div>
                  <span className="text-3xl font-bold text-green-600">{teacherInfo.successRate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Teacher Details */}
          <div className="lg:col-span-2 space-y-10">
            {/* About Description */}
            <div className="card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800">نبذة شخصية</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-xl">
                {teacherInfo.description}
              </p>
            </div>

            {/* Achievements */}
            <div className="card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800">الإنجازات والجوائز</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {teacherInfo.achievements.map((achievement, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl border border-orange-200 hover:shadow-lg hover:scale-105 transition-all duration-300"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium leading-relaxed">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specializations */}
            <div className="card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800">التخصصات</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {teacherInfo.specializations.map((specialization, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-4 p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl border border-purple-200 hover:shadow-lg hover:scale-105 transition-all duration-300"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700 font-semibold">{specialization}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Teaching Philosophy */}
            <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl shadow-2xl p-10 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-6">فلسفة التدريس</h3>
                <blockquote className="text-xl italic leading-relaxed mb-8">
                "أؤمن بأن كل طالب لديه القدرة على التفوق في الرياضيات عندما يجد الطريقة المناسبة للتعلم. 
                هدفي هو جعل الرياضيات ممتعة ومفهومة لكل طالب، وبناء ثقتهم في قدراتهم الذاتية."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-bold text-xl">{teacherInfo.name}</p>
                    <p className="text-blue-100 text-lg">{teacherInfo.title}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTeacher;