import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  LayoutDashboard, PlusCircle, FileText, CheckSquare, Map, Award,
  User, Settings, Users, FolderTree, BarChart2, Building, Shield, X
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { currentUser } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();

  if (!currentUser) return null;

  const role = currentUser.role;

  const citizenLinks = [
    { to: '/user/dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { to: '/user/add-complaint', label: t('addComplaint'), icon: PlusCircle },
    { to: '/user/my-complaints', label: t('myComplaints'), icon: FileText },
    { to: '/user/verify', label: t('communityVerification'), icon: CheckSquare },
    { to: '/user/map', label: t('mapView'), icon: Map },
    { to: '/user/rewards', label: t('rewards'), icon: Award },
    { to: '/user/profile', label: t('profile'), icon: User },
    // { to: '/analytics', label: 'Analytics', icon: BarChart2 }
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: t('adminDashboard'), icon: LayoutDashboard },
    { to: '/admin/complaints', label: 'Complaint Management', icon: FileText },
    { to: '/admin/categorization', label: 'Categorize & Assign', icon: FolderTree },
    { to: '/admin/users', label: 'User Directory', icon: Users },
    // { to: '/analytics', label: 'Analytics', icon: BarChart2 }
  ];

  const deptLinks = [
    { to: '/department/dashboard', label: t('departmentDashboard'), icon: LayoutDashboard },
    // { to: '/analytics', label: 'System Analytics', icon: BarChart2 }
  ];

  const activeLinks = role === 'admin' ? adminLinks : role === 'department' ? deptLinks : citizenLinks;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#042F2F]/50 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#042F2F] text-white flex flex-col transform transition-transform lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:static`}
      >
        {/* Header */}
        <div className="p-4 flex items-center justify-between border-b border-[#09A1A1]/30">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#09A1A1]" />
            <span className="font-black tracking-wide text-lg text-white">Hero Central</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-[#7AD8D8] hover:bg-[#09A1A1]/20 lg:hidden focus:outline-none"
            aria-label="Close Sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Role Banner */}
        <div className="p-4 bg-[#09A1A1]/10 border-b border-[#09A1A1]/20 flex items-center gap-3">
          <div className="p-2 bg-[#09A1A1]/20 rounded-lg">
            {role === 'admin' ? (
              <Shield className="w-5 h-5 text-[#09A1A1]" />
            ) : role === 'department' ? (
              <Building className="w-5 h-5 text-[#F6C992]" />
            ) : (
              <User className="w-5 h-5 text-[#7AD8D8]" />
            )}
          </div>
          <div>
            <p className="text-xs text-[#7AD8D8] uppercase font-bold tracking-wider">Active Workspace</p>
            <p className="text-sm font-semibold text-white">
              {role === 'admin' ? 'Super Admin' : role === 'department' ? 'Municipal Dept.' : 'Citizen Portal'}
            </p>
          </div>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {activeLinks.map(link => {
            const Icon = link.icon;
            const isActive = location.pathname === link.to;

            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={`flex items-center gap-3.5 px-3.5 py-2.5 rounded-lg text-sm font-medium transition duration-200 ${
                  isActive
                    ? 'bg-[#09A1A1] text-white shadow-md shadow-[#09A1A1]/25 font-semibold'
                    : 'text-[#a8ecec] hover:bg-[#09A1A1]/20 hover:text-white'
                }`}
              >
                <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-white' : 'text-[#7AD8D8]'}`} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer info */}
        <div className="p-4 border-t border-[#09A1A1]/20 bg-[#021818]/40 text-center text-xs text-[#7AD8D8]">
          <p>© 2026 Community Hero</p>
          <p className="text-[10px] mt-0.5 font-mono">v1.1.0-beta</p>
        </div>
      </aside>
    </>
  );
};