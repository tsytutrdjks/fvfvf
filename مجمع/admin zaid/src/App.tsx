import React, { useState } from 'react';
import AdminLogin from './components/AdminLogin';
import { Dashboard } from './components/Dashboard';
import { TeacherProvider } from './context/TeacherContext';
import { PlatformProvider } from './context/PlatformContext';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  return (
    <PlatformProvider>
      <TeacherProvider>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
          {isLoggedIn ? <Dashboard /> : <AdminLogin onLoginSuccess={handleLoginSuccess} />}
        </div>
      </TeacherProvider>
    </PlatformProvider>
  );
}

export default App;
