import React, { useState, useEffect } from 'react';
import { Bell, User, Phone, Eye, EyeOff, Calendar, BookOpen, CreditCard, GraduationCap, AlertTriangle, CheckCircle, XCircle, Moon, Sun, ChevronDown } from 'lucide-react';
import BookletReservation from './BookletReservation';

interface Student {
  id: string;
  name: string;
  class: string;
}

interface Notification {
  id: string;
  type: 'attendance' | 'payment' | 'grades' | 'materials';
  title: string;
  message: string;
  date: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
}

interface MonthlyData {
  month: string;
  year: number;
  paymentStatus: boolean;
  materialsBooked: boolean;
  absenceSessions: number;
  totalSessions: number;
  absenceSessionDates: string[];
}

interface ExamData {
  subject: string;
  score: number;
  total: number;
  date: string;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [phone, setPhone] = useState('');
  const [studentCode, setStudentCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const months = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
  ];

  const currentYear = new Date().getFullYear();
  const currentMonth = months[new Date().getMonth()];

  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [showAbsenceDetails, setShowAbsenceDetails] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const [examData] = useState<ExamData[]>([
    { subject: 'الفيزياء', score: 85, total: 100, date: '2024-01-10' },
    { subject: 'الكيمياء', score: 92, total: 100, date: '2024-01-12' },
    { subject: 'الأحياء', score: 78, total: 100, date: '2024-01-15' },
    { subject: 'الرياضيات', score: 95, total: 100, date: '2024-01-18' },
  ]);

  // Load theme preference from localStorage on component mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Toggle theme function
  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const [student] = useState<Student>({
    id: '12345',
    name: 'أحمد محمد علي',
    class: 'الصف الثالث الثانوي - علمي'
  });

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'attendance',
      title: 'تنبيه غياب',
      message: 'غاب الطالب أحمد اليوم عن حصة الرياضيات',
      date: '2024-01-1',
      isRead: false,
      priority: 'high'
    },
    {
      id: '2',
      type: 'payment',
      title: 'استحقاق دفع',
      message: 'حان موعد دفع رسوم شهر فبراير 2024',
      date: '2024-01-14',
      isRead: false,
      priority: 'medium'
    },
    {
      id: '3',
      type: 'grades',
      title: 'نتيجة امتحان',
      message: 'تم رفع درجات امتحان الفيزياء - النتيجة: 85/100',
      date: '2024-01-13',
      isRead: true,
      priority: 'low'
    },
    {
      id: '4',
      type: 'materials',
      title: 'ملزمة جديدة',
      message: 'تم إضافة ملزمة الكيمياء - الباب الثالث',
      date: '2024-01-4',
      isRead: false,
      priority: 'medium'
    }
  ]);

  const years = [2023, 2024, 2025, 2026, 2027];

  // Generate sample data for all months and years
  const [monthlyData] = useState<MonthlyData[]>(() => {
    const data: MonthlyData[] = [];
    
    years.forEach(year => {
      months.forEach((month, index) => {
        const totalSessions = 8; // 8 sessions per month
        const absenceSessions = Math.floor(Math.random() * 4); // 0-3 sessions
        const absenceSessionDates: string[] = [];
        
        // Generate random absence session dates
        for (let i = 0; i < absenceSessions; i++) {
          const day = Math.floor(Math.random() * 28) + 1;
          const monthNum = (index + 1).toString().padStart(2, '0');
          absenceSessionDates.push(`${year}-${monthNum}-${day.toString().padStart(2, '0')}`);
        }
        
        data.push({
          month,
          year,
          paymentStatus: Math.random() > 0.2, // 80% paid
          materialsBooked: Math.random() > 0.3, // 70% booked
          absenceSessions,
          totalSessions,
          absenceSessionDates: absenceSessionDates.sort()
        });
      });
    });
    
    return data;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && studentCode) {
      setIsLoggedIn(true);
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'attendance': return <Calendar className="w-5 h-5 text-red-500" />;
      case 'payment': return <CreditCard className="w-5 h-5 text-blue-500" />;
      case 'grades': return <GraduationCap className="w-5 h-5 text-green-500" />;
      case 'materials': return <BookOpen className="w-5 h-5 text-orange-500" />;
      default: return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-r-4 border-red-500 bg-red-50 dark:bg-red-900/20';
      case 'medium': return 'border-r-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
      case 'low': return 'border-r-4 border-green-500 bg-green-50 dark:bg-green-900/20';
      default: return 'border-r-4 border-gray-500 bg-gray-50 dark:bg-gray-700';
    }
  };

  const currentMonthData = monthlyData.find(m => m.month === selectedMonth && m.year === selectedYear) || monthlyData[0];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const today = new Date();
  const formattedToday = today.toLocaleDateString('ar-EG', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 transition-colors duration-300" dir="rtl">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md transition-colors duration-300">
          {/* Theme Toggle Button */}
          <div className="flex justify-end mb-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
          
          <div className="text-center mb-8">
            <div className="bg-blue-100 dark:bg-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-300">
              <User className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2 transition-colors duration-300">لوحة متابعة ولي الأمر</h1>
            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">قم بتسجيل الدخول لمتابعة أداء الطالب</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">
                رقم الهاتف
              </label>
              <div className="relative">
                <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5 transition-colors duration-300" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pr-12 pl-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-300"
                  placeholder="01xxxxxxxxx"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">
                كود الطالب
              </label>
              <div className="relative">
                <GraduationCap className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5 transition-colors duration-300" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={studentCode}
                  onChange={(e) => setStudentCode(e.target.value)}
                  className="w-full pr-12 pl-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-300"
                  placeholder="أدخل كود الطالب"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 transition-colors duration-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white py-3 rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
            >
              تسجيل الدخول
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">
              للدخول السريع: استخدم أي رقم هاتف وأي كود طالب
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300" dir="rtl">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-reverse space-x-4">
              <div className="bg-blue-100 dark:bg-blue-900 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300">
                <User className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-800 dark:text-white transition-colors duration-300">مرحباً بك, {student.name}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">{formattedToday}</p>
              </div>
            </div>

            <div className="flex items-center space-x-reverse space-x-4">
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-600" />
                )}
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full transition-colors duration-300"
                >
                  <Bell className="w-6 h-6" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -left-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute left-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50 transition-colors duration-300">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white transition-colors duration-300">الإشعارات</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 transition-colors duration-300">{unreadCount} إشعارات جديدة</p>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markAsRead(notif.id)}
                          className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer ${getPriorityColor(notif.priority)} ${
                            notif.isRead ? 'opacity-75' : ''
                          } transition-colors duration-300`}
                        >
                          <div className="flex items-start space-x-reverse space-x-3">
                            {getNotificationIcon(notif.type)}
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-800 dark:text-white transition-colors duration-300">{notif.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 transition-colors duration-300">{notif.message}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 transition-colors duration-300">{notif.date}</p>
                            </div>
                            {!notif.isRead && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => setIsLoggedIn(false)}
                className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300"
              >
                تسجيل الخروج
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <div className="relative rounded-2xl shadow-xl mb-8 overflow-hidden min-h-[500px] flex items-center">
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url("https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")'
            }}
          ></div>
          
          {/* Blur Overlay */}
          <div className="absolute inset-0 backdrop-blur-sm bg-gradient-to-r from-teal-600/90 via-cyan-600/85 to-blue-600/90 dark:from-teal-800/95 dark:via-cyan-800/90 dark:to-blue-800/95 transition-colors duration-300"></div>
          
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-8 right-12 w-40 h-40 bg-white rounded-full"></div>
            <div className="absolute top-16 right-32 w-20 h-20 bg-white rounded-full"></div>
            <div className="absolute bottom-12 right-16 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute top-12 left-20 w-24 h-24 bg-white rounded-full"></div>
            <div className="absolute bottom-20 left-8 w-16 h-16 bg-white rounded-full"></div>
          </div>
          
          <div className="relative z-10 w-full px-8 py-12">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                <div className="flex-1 text-white text-center lg:text-right">
                  {/* Main Typography Section */}
                  <div className="mb-8">
                    <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight">
                      متابعة شاملة،
                      <br />
                      
                    </h1>
                    
                    <div className="w-24 h-1 bg-cyan-300 mx-auto lg:mx-0 mb-6 rounded-full"></div>
                    
                    <p className="text-xl lg:text-2xl text-cyan-50 mb-4 max-w-2xl leading-relaxed font-light">
                      أول منصة تعليمية في مصر تقدم متابعة شاملة لأداء الطلاب
                    </p>
                    
                    <p className="text-lg text-cyan-100 mb-8 max-w-xl leading-relaxed">
                      مع تقارير مفصلة وإشعارات فورية لأولياء الأمور لضمان أفضل النتائج الأكاديمية
                    </p>
                  </div>
                  
                  {/* Features Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center justify-center lg:justify-start bg-white/15 backdrop-blur-sm rounded-xl px-6 py-4 hover:bg-white/20 transition-all duration-300">
                      <CheckCircle className="w-6 h-6 text-cyan-100 ml-3 flex-shrink-0" />
                      <span className="text-cyan-50 font-medium">متابعة الحضور والغياب</span>
                    </div>
                    <div className="flex items-center justify-center lg:justify-start bg-white/15 backdrop-blur-sm rounded-xl px-6 py-4 hover:bg-white/20 transition-all duration-300">
                      <CheckCircle className="w-6 h-6 text-cyan-100 ml-3 flex-shrink-0" />
                      <span className="text-cyan-50 font-medium">تقارير الدرجات الفورية</span>
                    </div>
                    <div className="flex items-center justify-center lg:justify-start bg-white/15 backdrop-blur-sm rounded-xl px-6 py-4 hover:bg-white/20 transition-all duration-300">
                      <CheckCircle className="w-6 h-6 text-cyan-100 ml-3 flex-shrink-0" />
                      <span className="text-cyan-50 font-medium">إشعارات ذكية ومخصصة</span>
                    </div>
              
                  </div>
                  
                  {/* CTA Button */}
                
                </div>
                
                <div className="flex-shrink-0 lg:mr-8">
                  <div className="relative">
                    {/* Floating Cards */}
                    <div className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                      <div className="flex items-center space-x-reverse space-x-3">
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-700 font-semibold">حضور منتظم</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">نسبة الحضور: 95%</div>
                    </div>
                    
                    <div className="absolute -bottom-4 -left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                      <div className="flex items-center space-x-reverse space-x-3">
                        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-700 font-semibold">درجات ممتازة</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">المتوسط: 88/100</div>
                    </div>
                    
                    <div className="absolute top-12 -left-12 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl transform rotate-6 hover:rotate-0 transition-transform duration-300">
                      <div className="flex items-center space-x-reverse space-x-3">
                        <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                        <span className="text-sm text-gray-700 font-semibold">ملازم محدثة</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">12 ملزمة جديدة</div>
                    </div>
                    
                    <div className="absolute top-2 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                      <div className="flex items-center space-x-reverse space-x-3">
                        <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                        <span className="text-sm text-gray-700 font-semibold">إشعارات فورية</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">5 إشعارات جديدة</div>
                    </div>
                    
                    {/* Main Avatar */}
                    <div className="w-40 h-40 lg:w-48 lg:h-48 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/40 shadow-2xl">
                      <GraduationCap className="w-20 h-20 lg:w-24 lg:h-24 text-white drop-shadow-lg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Student Info Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6 transition-colors duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-800 dark:text-white transition-colors duration-300">{student.name}</h2>
              <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">{student.class}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">كود الطالب: {student.id}</p>
            </div>
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700 text-white p-4 rounded-xl transition-colors duration-300">
              <GraduationCap className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Year and Month Selectors */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">اختر السنة</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-300"
              >
                {years.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">اختر الشهر</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-300"
              >
                {months.map((month) => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Collapsible Sections */}
        <div className="space-y-4 mb-8">
          {/* Exams Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm transition-all duration-300 overflow-hidden">
            <button
              onClick={() => setOpenSection(openSection === 'exams' ? null : 'exams')}
              className="w-full p-6 text-right flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">عرض الامتحانات</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">آخر نتيجة: 17/20</p>
                </div>
              </div>
              <ChevronDown className={`w-6 h-6 text-gray-500 dark:text-gray-400 transform transition-transform duration-300 ${openSection === 'exams' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`transition-all duration-500 ease-in-out ${openSection === 'exams' ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                <div className="space-y-4">
                  {examData.map((exam, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div>
                        <p className="font-bold text-gray-800 dark:text-white">{exam.subject}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(exam.date)}</p>
                      </div>
                      <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        {exam.score}/{exam.total}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Absence Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm transition-all duration-300 overflow-hidden">
            <button
              onClick={() => setOpenSection(openSection === 'absence' ? null : 'absence')}
              className="w-full p-6 text-right flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="bg-orange-100 dark:bg-orange-900/50 p-3 rounded-lg">
                  <Calendar className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">عرض الغياب</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">غياب الشهر الحالي: {currentMonthData.absenceSessions} يوم</p>
                </div>
              </div>
              <ChevronDown className={`w-6 h-6 text-gray-500 dark:text-gray-400 transform transition-transform duration-300 ${openSection === 'absence' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`transition-all duration-500 ease-in-out ${openSection === 'absence' ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                {currentMonthData.absenceSessions > 0 ? (
                  <div className="space-y-3">
                    {currentMonthData.absenceSessionDates.map((date, index) => (
                      <div key={index} className="flex items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border-r-4 border-red-500 dark:border-red-400">
                        <Calendar className="w-5 h-5 text-red-500 ml-3" />
                        <div>
                          <p className="font-medium text-gray-800 dark:text-white">{formatDate(date)}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">غياب عن الحصة</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 dark:text-gray-300">لا يوجد غياب مسجل لهذا الشهر.</p>
                )}
              </div>
            </div>
          </div>

          {/* Payments Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm transition-all duration-300 overflow-hidden">
            <button
              onClick={() => setOpenSection(openSection === 'payments' ? null : 'payments')}
              className="w-full p-6 text-right flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className={`${currentMonthData.paymentStatus ? 'bg-green-100 dark:bg-green-900/50' : 'bg-red-100 dark:bg-red-900/50'} p-3 rounded-lg`}>
                  <CreditCard className={`w-6 h-6 ${currentMonthData.paymentStatus ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">عرض المصاريف</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    المصاريف الشهرية: 200 جنيه
                  </p>
                </div>
              </div>
              <ChevronDown className={`w-6 h-6 text-gray-500 dark:text-gray-400 transform transition-transform duration-300 ${openSection === 'payments' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`transition-all duration-500 ease-in-out ${openSection === 'payments' ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300">مصاريف شهر {selectedMonth}</p>
                    <p className="text-2xl font-bold text-gray-800 dark:text-white">200 جنيه</p>
                  </div>
                  <div className={`text-right ${currentMonthData.paymentStatus ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    <p className="font-bold">{currentMonthData.paymentStatus ? 'مدفوع' : 'غير مدفوع'}</p>
                    {currentMonthData.paymentStatus ? (
                      <CheckCircle className="w-8 h-8 inline-block" />
                    ) : (
                      <XCircle className="w-8 h-8 inline-block" />
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>
          
          {/* Booklets Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm transition-all duration-300 overflow-hidden">
            <button
              onClick={() => setOpenSection(openSection === 'booklets' ? null : 'booklets')}
              className="w-full p-6 text-right flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="bg-purple-100 dark:bg-purple-900/50 p-3 rounded-lg">
                  <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">عرض الملازم</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">تفاصيل حجز واستلام الملازم</p>
                </div>
              </div>
              <ChevronDown className={`w-6 h-6 text-gray-500 dark:text-gray-400 transform transition-transform duration-300 ${openSection === 'booklets' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`transition-all duration-500 ease-in-out ${openSection === 'booklets' ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                <BookletReservation />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Notifications */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 transition-colors duration-300 mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white transition-colors duration-300">الإشعارات الأخيرة</h3>
          <div className="space-y-4">
            {notifications.slice(0, 3).map((notif) => (
              <div
                key={notif.id}
                className={`flex items-start space-x-reverse space-x-4 p-4 rounded-lg ${getPriorityColor(notif.priority)}`}
              >
                {getNotificationIcon(notif.type)}
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800 dark:text-white transition-colors duration-300">{notif.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 transition-colors duration-300">{notif.message}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 transition-colors duration-300">{notif.date}</p>
                </div>
                {!notif.isRead && (
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
    {/* الحقوق */}
    <p className="text-xs md:text-sm">
      تم التطوير بواسطة <span className="font-bold text-yellow-400 animate-pulse">YASEEN ALAWAMY FULL STACK</span>
    </p>

  </div>



  );
}

export default App;
