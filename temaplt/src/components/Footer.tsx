import React from 'react';
import { GraduationCap, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-800 to-slate-900 text-white py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-indigo-900/20"></div>
      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-4 mb-6 md:mb-0">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <p className="font-bold text-xl">منصة الأستاذ أحمد</p>
              <p className="text-gray-400 font-medium">تعليم متميز بتقنية حديثة</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 text-gray-400 font-medium">
            <span>تم التطوير بـ</span>
            <Heart className="w-5 h-5 text-red-500 animate-pulse" />
            <span>© 2025 جميع الحقوق محفوظة</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;