import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, FileText, User, LogOut, Moon, Sun, MessageSquare, BrainCircuit, Settings } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  user: UserProfile | null;
  onLogout: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, isDarkMode, toggleTheme }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-navy-900 dark:bg-black border-b border-navy-800 dark:border-navy-900 sticky top-0 z-50 text-white shadow-lg transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold tracking-tight text-white">Oppurt-UNITY</span>
            </Link>
            {user && (
              <div className="hidden lg:ml-6 lg:flex lg:space-x-8">
                <Link
                  to="/dashboard"
                  className={`${
                    isActive('/dashboard') ? 'border-accent-gold text-white' : 'border-transparent text-navy-100 hover:border-navy-300 hover:text-white'
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
                >
                  <Briefcase className="w-4 h-4 mr-2" />
                  Jobs
                </Link>
                <Link
                  to="/resume"
                  className={`${
                    isActive('/resume') ? 'border-accent-gold text-white' : 'border-transparent text-navy-100 hover:border-navy-300 hover:text-white'
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Resume Enhancer
                </Link>
                <Link
                  to="/interview"
                  className={`${
                    isActive('/interview') ? 'border-accent-gold text-white' : 'border-transparent text-navy-100 hover:border-navy-300 hover:text-white'
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
                >
                  <BrainCircuit className="w-4 h-4 mr-2" />
                  Interview Prep
                </Link>
                <Link
                  to="/community"
                  className={`${
                    isActive('/community') ? 'border-accent-gold text-white' : 'border-transparent text-navy-100 hover:border-navy-300 hover:text-white'
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Community
                </Link>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
             <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-navy-300 hover:text-white hover:bg-navy-800 dark:hover:bg-navy-800 focus:outline-none transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="flex items-center text-sm font-medium text-navy-100 hover:text-white transition-colors">
                  <User className="w-5 h-5 mr-2 text-navy-300" />
                  <span className="hidden md:block">{user.name}</span>
                </Link>
                <button
                  onClick={onLogout}
                  className="p-2 rounded-full text-navy-300 hover:text-white hover:bg-navy-800 focus:outline-none transition-colors"
                  aria-label="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="text-navy-100 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Log in</Link>
                <Link to="/login" className="bg-white text-navy-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-beige-100 transition-colors">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Bar (Simplified) */}
      {user && (
        <div className="lg:hidden bg-navy-800 dark:bg-navy-900 overflow-x-auto whitespace-nowrap py-2 px-4 flex space-x-6 border-b border-navy-700">
           <Link to="/dashboard" className="text-navy-100 text-sm hover:text-white flex items-center"><Briefcase className="w-4 h-4 mr-1"/> Jobs</Link>
           <Link to="/resume" className="text-navy-100 text-sm hover:text-white flex items-center"><FileText className="w-4 h-4 mr-1"/> Enhancer</Link>
           <Link to="/interview" className="text-navy-100 text-sm hover:text-white flex items-center"><BrainCircuit className="w-4 h-4 mr-1"/> Prep</Link>
           <Link to="/community" className="text-navy-100 text-sm hover:text-white flex items-center"><MessageSquare className="w-4 h-4 mr-1"/> Community</Link>
           <Link to="/profile" className="text-navy-100 text-sm hover:text-white flex items-center"><Settings className="w-4 h-4 mr-1"/> Profile</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;