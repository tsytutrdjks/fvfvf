import React from 'react';
import { BookOpen, Users, Trophy, Clock } from 'lucide-react';

interface HeroProps {
  onLogin: (code: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onLogin }) => {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white section-padding overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-400 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight animate-fade-in-up">
            مرحباً بكم في منصة
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent block mt-2">الأستاذ أحمد</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            منصة تعليمية متطورة لمتابعة أداء الطلاب وإدارة العملية التعليمية بكفاءة عالية
          </p>
          <button
            onClick={() => onLogin('')}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-10 py-5 rounded-2xl text-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-blue-500/25 animate-fade-in-up" style={{animationDelay: '0.4s'}}
          >
            ابدأ الآن
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          <div className="text-center group animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">متابعة الطلاب</h3>
            <p className="text-gray-300 leading-relaxed">مراقبة شاملة لأداء وحضور الطلاب</p>
          </div>
          
          <div className="text-center group animate-fade-in-up" style={{animationDelay: '0.8s'}}>
            <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">المذكرات</h3>
            <p className="text-gray-300 leading-relaxed">إدارة وتوزيع المواد التعليمية</p>
          </div>
          
          <div className="text-center group animate-fade-in-up" style={{animationDelay: '1s'}}>
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
              <Trophy className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">الامتحانات</h3>
            <p className="text-gray-300 leading-relaxed">متابعة النتائج والدرجات</p>
          </div>
          
          <div className="text-center group animate-fade-in-up" style={{animationDelay: '1.2s'}}>
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">الجدول</h3>
            <p className="text-gray-300 leading-relaxed">جدول زمني منظم للحصص</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;