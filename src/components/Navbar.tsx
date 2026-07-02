import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { Shield, Coins, Award, LogOut, Menu, User as UserIcon } from 'lucide-react';

interface NavbarProps {
  onToggleSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const { currentUser, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-[#d4fafa] shadow-sm px-4 py-3 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-3">
        {currentUser && (
          <button
            onClick={onToggleSidebar}
            className="p-1.5 rounded-lg text-[#09A1A1] hover:bg-[#E9FFFF] lg:hidden focus:outline-none"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <Link to="/" className="flex items-center gap-2">
          <div className="p-2 bg-[#09A1A1] rounded-lg text-white">
            <Shield className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-[#042F2F]">
            {t('appName')}
          </span>
        </Link>
      </div>

      {/* Right Side Options */}
      <div className="flex items-center gap-4">
        <LanguageSelector />

        {currentUser ? (
          <div className="flex items-center gap-3">
            {currentUser.role === 'user' && (
              <div className="hidden sm:flex items-center gap-3 bg-[#E9FFFF] rounded-lg p-1 px-3 border border-[#d4fafa]">
                <div className="flex items-center gap-1 text-[#C97A1A] font-semibold text-sm">
                  <Coins className="w-4 h-4" />
                  <span>{currentUser.credits}</span>
                  <span className="text-[#09A1A1] font-normal text-xs ml-0.5">{t('rewards')}</span>
                </div>
                <div className="w-px h-4 bg-[#d4fafa]"></div>
                <div className="flex items-center gap-1 text-[#09A1A1] font-semibold text-sm">
                  <Award className="w-4 h-4" />
                  <span>{currentUser.trustScore}%</span>
                  <span className="text-[#09A1A1] font-normal text-xs ml-0.5">{t('trustScore')}</span>
                </div>
              </div>
            )}

            <Link
              to={currentUser.role === 'user' ? '/user/profile' : '#'}
              className="flex items-center gap-2 bg-[#E9FFFF] hover:bg-[#d4fafa] border border-[#d4fafa] p-1.5 px-3 rounded-lg text-[#042F2F] transition"
            >
              {currentUser.profileImage ? (
                <img
                  src={currentUser.profileImage}
                  alt={currentUser.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
              ) : (
                <UserIcon className="w-4 h-4 text-[#09A1A1]" />
              )}
              <span className="text-xs font-bold hidden sm:inline">{currentUser.name}</span>
            </Link>

            <button
              onClick={handleLogout}
              className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
              title={t('logout')}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="bg-[#09A1A1] hover:bg-[#078888] text-white font-semibold text-sm px-4 py-2 rounded-lg transition"
          >
            {t('login')}
          </Link>
        )}
      </div>
    </nav>
  );
};
