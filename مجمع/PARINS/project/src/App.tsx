import React, { useState, useEffect } from 'react';
import { User, Phone, Eye, EyeOff, Calendar, BookOpen, CreditCard, GraduationCap, AlertTriangle, CheckCircle, XCircle, Moon, Sun, ChevronDown } from 'lucide-react';
import BookletReservation from './BookletReservation';
import Footer from './components/Footer';

interface Settings {
  login: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    studentCodeLabel: string;
    loginButton: string;
    quickLogin: string;
    phonePlaceholder: string;
    studentCodePlaceholder: string;
  };
  header: {
    welcome: string;
    logoutButton: string;
  };
  hero: {
    title: string;
    subtitle:string;
    description: string;
    features: string[];
    cta: string;
    regularAttendance: string;
    attendanceRate: string;
    excellentGrades: string;
    averageScore: string;
    updatedBooklets: string;
    newBookletsCount: string;
    instantNotifications: string;
    newNotificationsCount: string;
  };
  studentInfo: {
    studentCode: string;
    studentClass: string;
  };
  selectors: {
    year: string;
    month: string;
    months: string[];
  };
  sections: {
    exams: {
      title: string;
      lastResult: string;
      subjects: {
        physics: string;
        chemistry: string;
        biology: string;
        mathematics: string;
      };
    };
    absence: {
      title: string;
      currentMonthAbsence: string;
      sessionAbsence: string;
      noAbsenceRecorded: string;
    };
    payments: {
      title: string;
      monthlyFee: string;
      feeForMonth: string;
      amount: string;
      paid: string;
      unpaid: string;
    };
    booklets: {
      title: string;
      subtitle: string;
    };
  };
  loading: string;
}

interface Student {
  id: string;
  name: string;
  class: string;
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
  const [settings, setSettings] = useState<Settings | null>(null);
  const [error, setError] = useState<string | null>(null);

  const defaultMonths = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
  ];
  const months = settings ? settings.selectors.months : defaultMonths;

  const currentYear = new Date().getFullYear();
  const currentMonth = months[new Date().getMonth()];

  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [showAbsenceDetails, setShowAbsenceDetails] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const [examData, setExamData] = useState<ExamData[]>([]);

  useEffect(() => {
    if (settings) {
      setExamData([
        { subject: settings.sections.exams.subjects.physics, score: 85, total: 100, date: '2024-01-10' },
        { subject: settings.sections.exams.subjects.chemistry, score: 92, total: 100, date: '2024-01-12' },
        { subject: settings.sections.exams.subjects.biology, score: 78, total: 100, date: '2024-01-15' },
        { subject: settings.sections.exams.subjects.mathematics, score: 95, total: 100, date: '2024-01-18' },
      ]);
    }
  }, [settings]);

  useEffect(() => {
    fetch('/parent-settings.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => setSettings(data))
      .catch((error) => {
        console.error("Failed to load parent-settings.json:", error);
        setError("Failed to load application settings. Please try again later.");
      });
  }, []);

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

  const [student, setStudent] = useState<Student>({
    id: '12345',
    name: 'أحمد محمد علي',
    class: ''
  });

  useEffect(() => {
    if (settings) {
      setStudent({
        id: '12345',
        name: 'أحمد محمد علي',
        class: settings.studentInfo.studentClass
      });
    }
  }, [settings]);

  const [notifications, setNotifications] = useState<Notification[]>([]);

  const years = [2023, 2024, 2025, 2026, 2027];

  // Generate sample data for all months and years
  const [monthlyData] = useState<MonthlyData[]>(() => {
    const data: MonthlyData[] = [];
    
    years.forEach(year => {
      months.forEach((month: string, index: number) => {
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

  const unreadCount = 0;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && studentCode) {
      setIsLoggedIn(true);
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

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500 text-lg">{error}</div>;
  }

  if (!settings) {
    return <div>{settings?.loading || 'Loading...'}</div>;
  }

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
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2 transition-colors duration-300">{settings.login.title}</h1>
            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">{settings.login.subtitle}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">
                {settings.login.phoneLabel}
              </label>
              <div className="relative">
                <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5 transition-colors duration-300" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pr-12 pl-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-300"
                  placeholder={settings.login.phonePlaceholder}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">
                {settings.login.studentCodeLabel}
              </label>
              <div className="relative">
                <GraduationCap className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5 transition-colors duration-300" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={studentCode}
                  onChange={(e) => setStudentCode(e.target.value)}
                  className="w-full pr-12 pl-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-300"
                  placeholder={settings.login.studentCodePlaceholder}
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
              {settings.login.loginButton}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">
              {settings.login.quickLogin}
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
                <h1 className="text-lg font-semibold text-gray-800 dark:text-white transition-colors duration-300">{settings.header.welcome.replace('{studentName}', student.name)}</h1>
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
              </div>

              <button
                onClick={() => setIsLoggedIn(false)}
                className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300"
              >
                {settings.header.logoutButton}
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
                      {settings.hero.title}
                      <br />
                      
                    </h1>
                    
                    <div className="w-24 h-1 bg-cyan-300 mx-auto lg:mx-0 mb-6 rounded-full"></div>
                    
                    <p className="text-xl lg:text-2xl text-cyan-50 mb-4 max-w-2xl leading-relaxed font-light">
                      {settings.hero.subtitle}
                    </p>
                    
                    <p className="text-lg text-cyan-100 mb-8 max-w-xl leading-relaxed">
                      {settings.hero.description}
                    </p>
                  </div>
                  
                  {/* Features Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {settings.hero.features.map((feature, index) => (
                      <div key={index} className="hidden md:flex items-center justify-center lg:justify-start bg-white/15 backdrop-blur-sm rounded-xl px-6 py-4 hover:bg-white/20 transition-all duration-300">
                        <CheckCircle className="w-6 h-6 text-cyan-100 ml-3 flex-shrink-0" />
                        <span className="text-cyan-50 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* CTA Button */}
                  <div className="md:hidden mt-8 text-center">
                    <p className="text-red-400 animate-pulse font-semibold">{settings.hero.cta}</p>
                    <ChevronDown className="w-6 h-6 text-red-400 mx-auto mt-1 animate-bounce" />
                  </div>
                </div>
                
                <div className="flex-shrink-0 lg:mr-8">
                  <div className="relative">
                    {/* Floating Cards */}
                    <div className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                      <div className="flex items-center space-x-reverse space-x-3">
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-700 font-semibold">{settings.hero.regularAttendance}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{settings.hero.attendanceRate}</div>
                    </div>
                    
                    <div className="absolute -bottom-4 -left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                      <div className="flex items-center space-x-reverse space-x-3">
                        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-700 font-semibold">{settings.hero.excellentGrades}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{settings.hero.averageScore}</div>
                    </div>
                    
                    <div className="absolute top-12 -left-12 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl transform rotate-6 hover:rotate-0 transition-transform duration-300">
                      <div className="flex items-center space-x-reverse space-x-3">
                        <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                        <span className="text-sm text-gray-700 font-semibold">{settings.hero.updatedBooklets}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{settings.hero.newBookletsCount}</div>
                    </div>
                    
                    <div className="absolute top-2 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                      <div className="flex items-center space-x-reverse space-x-3">
                        <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                        <span className="text-sm text-gray-700 font-semibold">{settings.hero.instantNotifications}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{settings.hero.newNotificationsCount}</div>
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
              <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">{settings.studentInfo.studentCode.replace('{studentId}', student.id)}</p>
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
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">{settings.selectors.year}</label>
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
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">{settings.selectors.month}</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-300"
              >
                {months.map((month: string) => (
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
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">{settings.sections.exams.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{settings.sections.exams.lastResult}</p>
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
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">{settings.sections.absence.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{settings.sections.absence.currentMonthAbsence.replace('{absenceDays}', currentMonthData.absenceSessions.toString())}</p>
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
                          <p className="text-sm text-gray-600 dark:text-gray-300">{settings.sections.absence.sessionAbsence}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 dark:text-gray-300">{settings.sections.absence.noAbsenceRecorded}</p>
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
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">{settings.sections.payments.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {settings.sections.payments.monthlyFee}
                  </p>
                </div>
              </div>
              <ChevronDown className={`w-6 h-6 text-gray-500 dark:text-gray-400 transform transition-transform duration-300 ${openSection === 'payments' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`transition-all duration-500 ease-in-out ${openSection === 'payments' ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{settings.sections.payments.feeForMonth.replace('{month}', selectedMonth)}</p>
                    <p className="text-2xl font-bold text-gray-800 dark:text-white">{settings.sections.payments.amount}</p>
                  </div>
                  <div className={`text-right ${currentMonthData.paymentStatus ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    <p className="font-bold">{currentMonthData.paymentStatus ? settings.sections.payments.paid : settings.sections.payments.unpaid}</p>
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
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">{settings.sections.booklets.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{settings.sections.booklets.subtitle}</p>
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

        {/* New Sections */}

      </main>

      <Footer />
  </div>



  );
}

export default App;
