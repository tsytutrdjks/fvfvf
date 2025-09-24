import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white dark:bg-gray-900" dir="rtl">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold mb-4">منصة ولي الأمر</h3>
            <p className="text-gray-400">
              متابعة شاملة لأداء الطلاب لضمان أفضل النتائج الأكاديمية. نقدم تقارير مفصلة وإشعارات فورية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">لوحة المتابعة</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">الإشعارات</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">تسجيل الخروج</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center">
                <Mail className="w-5 h-5 ml-3" />
                <span>info@example.com</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 ml-3" />
                <span>+123 456 7890</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">تابعنا على</h3>
            <div className="flex space-x-4 space-x-reverse">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} جميع الحقوق محفوظة. 
          </p>
          <div className="flex items-center mt-4 md:mt-0">
             <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">سياسة الخصوصية</a>
             <span className="mx-2 text-gray-500">|</span>
             <p className="text-xs md:text-sm text-gray-400">
                تم التطوير بواسطة <span className="font-bold text-yellow-400 animate-pulse">YASEEN ALAWAMY FULL STACK</span>
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
