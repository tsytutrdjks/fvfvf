import React, { useState } from 'react';
import { Login } from './components/Login';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Attendance } from './components/Attendance';
import { Grades } from './components/Grades';
import { Payments } from './components/Payments';
import { Materials } from './components/Materials';
import { Students } from './components/Students';
import Settings from './components/Settings';
import { DataProvider } from './context/DataContext';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [teacherData, setTeacherData] = useState(null);

  const handleLogin = (data: any) => {
    setTeacherData(data);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setTeacherData(null);
    setActiveTab('dashboard');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard teacherData={teacherData} setActiveTab={setActiveTab} />;
      case 'attendance':
        return <Attendance />;
      case 'grades':
        return <Grades />;
      case 'payments':
        return <Payments />;
      case 'materials':
        return <Materials />;
      case 'students':
        return <Students />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard teacherData={teacherData} setActiveTab={setActiveTab} />;
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} darkMode={darkMode} setDarkMode={setDarkMode} />;
  }

  return (
    <DataProvider>
      <div className={`flex min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`} dir="rtl">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          teacherData={teacherData}
          onLogout={handleLogout}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </DataProvider>
  );
}

export default App;
