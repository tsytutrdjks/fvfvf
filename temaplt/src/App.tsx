import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutTeacher from './components/AboutTeacher';
import StudentDashboard from './components/StudentDashboard';
import Announcements from './components/Announcements';
import Schedule from './components/Schedule';
import Students from './components/Students';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'dashboard'>('home');
  const [studentData, setStudentData] = useState(null);
  const [sections, setSections] = useState({
    announcements: true,
    about: true,
    schedule: true,
    students: true,
    contact: true,
  });

  const handleLogin = (code: string) => {
    // Simulate student data lookup
    const mockStudentData = {
      name: 'أحمد محمد علي',
      code: code,
      attendance: {
        present: 18,
        absent: 2,
        total: 20,
      },
      payments: {
        paid: true,
        amount: 500,
        dueDate: '2025-01-15',
      },
      notes: {
        received: true,
        count: 5,
      },
      exams: [
        { name: 'امتحان الوحدة الأولى', score: 85, attended: true, date: '2024-12-15' },
        { name: 'امتحان منتصف الفصل', score: 92, attended: true, date: '2024-12-20' },
        { name: 'امتحان الوحدة الثانية', score: null, attended: false, date: '2025-01-10' },
      ],
    };
    
    setStudentData(mockStudentData);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setStudentData(null);
    setCurrentView('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50" dir="rtl">
      <Header 
        onLogin={handleLogin} 
        onLogout={handleLogout} 
        isLoggedIn={currentView === 'dashboard'}
        sections={sections}
        setSections={setSections}
      />
      
      {currentView === 'home' ? (
        <>
          <Hero onLogin={handleLogin} />
          {sections.about && <AboutTeacher />}
          {sections.announcements && <Announcements />}
          {sections.schedule && <Schedule />}
          {sections.students && <Students />}
          {sections.contact && <Contact />}
        </>
      ) : (
        <StudentDashboard 
          studentData={studentData} 
          onBack={() => setCurrentView('home')} 
        />
      )}
      
      <Footer />
    </div>
  );
}

export default App;