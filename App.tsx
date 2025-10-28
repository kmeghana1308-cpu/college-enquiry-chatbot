import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import HomePage from './components/HomePage';
import { Theme, User } from './types';

type View = 'login' | 'signup' | 'home';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme') as Theme;
      if (storedTheme) {
        return storedTheme;
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>('login');

  useEffect(() => {
    // Check for a logged-in user in localStorage on initial load
    try {
      const loggedInUser = localStorage.getItem('currentUser');
      if (loggedInUser) {
        setCurrentUser(JSON.parse(loggedInUser));
        setCurrentView('home');
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('currentUser');
    }
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleAuthSuccess = (user: User) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
    setCurrentUser(user);
    setCurrentView('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setCurrentView('login');
  };

  const handleNavigateToSignup = () => setCurrentView('signup');
  const handleNavigateToLogin = () => setCurrentView('login');
  
  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return currentUser ? <HomePage user={currentUser} theme={theme} onLogout={handleLogout} toggleTheme={toggleTheme} /> : <LoginPage onLoginSuccess={handleAuthSuccess} onNavigateToSignup={handleNavigateToSignup} />;
      case 'signup':
        return <SignupPage onSignupSuccess={handleAuthSuccess} onNavigateToLogin={handleNavigateToLogin} />;
      case 'login':
      default:
        return <LoginPage onLoginSuccess={handleAuthSuccess} onNavigateToSignup={handleNavigateToSignup} />;
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-800 bg-gray-100 dark:bg-gray-900 dark:text-gray-200 transition-colors duration-300">
      {renderContent()}
    </div>
  );
};

export default App;
