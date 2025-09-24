import React, { useState } from 'react';
import { GraduationCap, Settings, Home, LogOut } from 'lucide-react';
import LoginModal from './LoginModal';

interface HeaderProps {
  onLogin: (code: string) => void;
  onLogout: () => void;
  isLoggedIn: boolean;
  sections: any;
  setSections: any;
}

const Header: React.FC<HeaderProps> = ({ onLogin, onLogout, isLoggedIn, sections, setSections }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  return (
    <>
      <header className="bg-white/95 backdrop-blur-md text-gray-800 shadow-xl sticky top-0 z-50 border-b border-white/20">
        <div className="container-custom px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">منصة الأستاذ أحمد</h1>
                <p className="text-sm text-gray-600">الرياضيات - المرحلة الثانوية</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {isLoggedIn ? (
                <>
                  <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="flex items-center gap-2 px-5 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200 font-medium"
                  >
                    <Settings className="w-5 h-5" />
                    إعدادات
                  </button>
                  <button
                    onClick={onLogout}
                    className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl transition-all duration-200 font-medium shadow-lg"
                  >
                    <LogOut className="w-5 h-5" />
                    خروج
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Home className="w-5 h-5" />
                  
                </button>
              )}
            </div>
          </div>
          
          {showSettings && (
            <div className="mt-6 p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200">
              <h3 className="text-lg font-semibold mb-3">إعدادات الأقسام</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(sections).map(([key, value]) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={value as boolean}
                      onChange={(e) => setSections({...sections, [key]: e.target.checked})}
                      className="rounded-md w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm">
                      {key === 'announcements' && 'الإعلانات'}
                      {key === 'about' && 'عن المدرس'}
                      {key === 'schedule' && 'الجدول'}
                      {key === 'students' && 'الطلاب'}
                      {key === 'contact' && 'التواصل'}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLogin={onLogin}
        />
      )}
    </>
  );
};

export default Header;
