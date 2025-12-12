import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import ResumeBuilder from './pages/ResumeBuilder';
import InterviewPrep from './pages/InterviewPrep';
import Community from './pages/Community';
import Profile from './pages/Profile';
import { UserProfile } from './types';

// Protected Route Component
interface ProtectedRouteProps {
  user: UserProfile | null;
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ user, children }) => {
  if (!user) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

function App() {
  // Restore user from local storage if available
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const savedUser = localStorage.getItem('oppurtunity_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.error("Failed to restore user session", e);
      return null;
    }
  });

  // Restore theme from local storage or system preference
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('oppurtunity_theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (e) {
      return false;
    }
  });

  // Persist user session
  useEffect(() => {
    if (user) {
      localStorage.setItem('oppurtunity_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('oppurtunity_user');
    }
  }, [user]);

  // Persist theme preference
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('oppurtunity_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('oppurtunity_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLogin = (profile: UserProfile) => {
    setUser(profile);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleUpdateUser = (updatedProfile: UserProfile) => {
    setUser(updatedProfile);
  };

  return (
    <Router>
      <div className="min-h-screen bg-beige-50 dark:bg-navy-950 flex flex-col font-sans text-navy-900 dark:text-beige-50 transition-colors duration-200">
        <Navbar 
          user={user} 
          onLogout={handleLogout} 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme} 
        />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              !user ? (
                <Landing onLogin={handleLogin} />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            } />
            
            <Route path="/login" element={<Navigate to="/" replace />} />
            
            <Route path="/dashboard" element={
              <ProtectedRoute user={user}>
                <Dashboard user={user as UserProfile} />
              </ProtectedRoute>
            } />
            
            <Route path="/resume" element={
              <ProtectedRoute user={user}>
                <ResumeBuilder user={user as UserProfile} />
              </ProtectedRoute>
            } />
            
            <Route path="/interview" element={
              <ProtectedRoute user={user}>
                <InterviewPrep user={user as UserProfile} />
              </ProtectedRoute>
            } />

            <Route path="/community" element={
              <ProtectedRoute user={user}>
                <Community user={user as UserProfile} />
              </ProtectedRoute>
            } />

            <Route path="/profile" element={
              <ProtectedRoute user={user}>
                <Profile user={user as UserProfile} onUpdate={handleUpdateUser} />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
        
        <footer className="bg-beige-100 dark:bg-navy-900 border-t border-beige-200 dark:border-navy-800 py-6 transition-colors duration-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-navy-800 dark:text-navy-200 text-sm">
              &copy; 2025 Oppurt-UNITY. Empowering Abilities.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;