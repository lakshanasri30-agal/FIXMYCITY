import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { LangContext } from '../../contexts/LangContext';
import { useTranslation } from 'react-i18next';
import { Globe, User, LogOut, Code } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { language, changeLanguage } = useContext(LangContext);
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'mr', name: 'मराठी' },
    { code: 'bn', name: 'বাংলা' },
    { code: 'gu', name: 'ગુજરાતી' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'kn', name: 'ಕನ್ನಡ' }
  ];

  return (
    <nav className="bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <Code className="h-8 w-8 text-brand-500" />
              <span className="font-bold text-xl tracking-tight text-gray-900">
                Fix My <span className="text-brand-500">City</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-6">
            
            {/* Language Selector */}
            <div className="relative group/lang flex items-center pr-4 border-r border-gray-200">
              <Globe className="h-5 w-5 text-gray-500 mr-2" />
              <select 
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-transparent border-none text-sm font-medium text-gray-700 outline-none cursor-pointer hover:text-brand-600 transition-colors focus:ring-0"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
            </div>

            {/* Auth Links */}
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <Link 
                    to="/dashboard" 
                    className="text-gray-700 hover:text-brand-600 px-3 py-2 rounded-md text-sm font-medium transition-colors hidden sm:block"
                  >
                    {t('nav.dashboard')}
                  </Link>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-100 hidden sm:flex">
                     <div className="bg-brand-100 p-1.5 rounded-full">
                       <User size={14} className="text-brand-600" />
                     </div>
                     <span className="text-sm font-medium text-gray-700 truncate max-w-[100px]">
                       {user.name.split(' ')[0]}
                     </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-gray-500 hover:text-red-600 px-2 py-2 rounded-md transition-colors tooltip flex items-center"
                    title={t('nav.logout')}
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    className="text-gray-600 hover:text-brand-600 px-3 py-2 rounded-md text-sm font-medium transition-colors border border-transparent hover:border-brand-200"
                  >
                    {t('auth.login')}
                  </Link>
                  <Link 
                    to="/register" 
                    className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-md text-sm font-semibold transition-all shadow-sm hover:shadow active:scale-95"
                  >
                    {t('auth.register')}
                  </Link>
                </>
              )}
            </div>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
