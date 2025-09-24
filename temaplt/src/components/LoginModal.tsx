import React, { useState } from 'react';
import { X, User, Users } from 'lucide-react';

interface LoginModalProps {
  onClose: () => void;
  onLogin: (code: string) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose, onLogin }) => {
  const [userType, setUserType] = useState<'student' | 'parent'>('parent');
  const [code, setCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim()) {
      onLogin(code);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl w-full max-w-lg border border-white/20">
        <div className="flex items-center justify-between p-8 border-b border-gray-100">
          <h2 className="text-2xl font-bold gradient-text"></h2>
          <button 
            onClick={onClose}
            className="p-3 hover:bg-gray-100 rounded-xl transition-all duration-200 hover:scale-110"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-8">
          <div className="flex gap-3 mb-8">
            <button
              onClick={() => setUserType('parent')}
              className={`flex-1 flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-semibold transition-all duration-200 ${
                userType === 'parent' 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-105'
              }`}
            >
              <Users className="w-5 h-5" />
              ولي أمر
            </button>
            <button
              onClick={() => setUserType('student')}
              className={`flex-1 flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-semibold transition-all duration-200 ${
                userType === 'student' 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-105'
              }`}
            >
              <User className="w-5 h-5" />
              طالب
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-8">
              <label className="block font-semibold text-gray-700 mb-3 text-lg">
                {userType === 'parent' ? 'كود الطالب' : 'كود الطالب'}
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="أدخل الكود هنا..."
                className="input text-lg"
                required
              />
              <p className="text-sm text-gray-500 mt-3 font-medium">
                {userType === 'parent' 
                  ? 'أدخل كود الطالب للاطلاع على بياناته'
                  : 'أدخل الكود الخاص بك'
                }
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-lg"
            >
              دخول
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
