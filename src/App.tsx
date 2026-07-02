import React, { useState } from 'react';
import { HashRouter } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ComplaintProvider } from './context/ComplaintContext';
import Dashboard from './pages/Dashboard';
import AddComplaint from './pages/AddComplaint';
import AdminDashboard from './pages/AdminDashboard';
import MapView from './pages/MapView';
import { Preloader } from './components/Preloader';
import { Login } from './components/Login';
import { 
  Building, MapPin, Sparkles, LogIn, ChevronDown, User, ShieldCheck,
  FileText, Map, PlusCircle, LayoutDashboard, Radio
} from 'lucide-react';

const MainLayout: React.FC = () => {
  const { currentUser, login, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState<'feed' | 'map' | 'report' | 'admin'>('feed');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleProfileSwitch = (role: 'citizen' | 'admin' | 'department', email: string, name: string, dept?: string) => {
    login(email, role, dept, name);
    setShowProfileMenu(false);
    // Auto route to admin page if user logged in as admin/dept
    if (role === 'admin' || role === 'department') {
      setCurrentPage('admin');
    } else {
      setCurrentPage('feed');
    }
  };

  const handleQuickAdminLogin = () => {
    login('admin.officer@gov.in', 'admin', undefined, 'Officer Aditya Roy');
    setCurrentPage('admin');
    setShowProfileMenu(false);
  };

  if (isLoading) {
    return <Preloader onComplete={() => setIsLoading(false)} />;
  }

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      
      {/* GLOBAL HEADER */}
      <header className="sticky top-0 z-[1010] bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('feed')}>
            <div className="bg-emerald-600 text-white p-2.5 rounded-xl shadow-md shadow-emerald-600/10">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight flex items-center gap-1.5">
                CivicSense AI
                <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  India Region
                </span>
              </h1>
              <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Hyperlocal Redressal</p>
            </div>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setCurrentPage('feed')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                currentPage === 'feed'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Citizen Feed
            </button>

            <button
              onClick={() => setCurrentPage('map')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                currentPage === 'map'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Map className="w-4 h-4" />
              Live Incident Map
            </button>

            <button
              onClick={() => setCurrentPage('report')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                currentPage === 'report'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              Report Issue
            </button>

            {(currentUser?.role === 'admin' || currentUser?.role === 'department') && (
              <button
                onClick={() => setCurrentPage('admin')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  currentPage === 'admin'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Building className="w-4 h-4" />
                Operations Desk
              </button>
            )}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            
            {/* PROMINENT ADMIN LOGIN BUTTON */}
            {currentUser?.role !== 'admin' && currentUser?.role !== 'department' ? (
              <button
                onClick={handleQuickAdminLogin}
                className="bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-amber-600/10 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Officer / Admin Login</span>
              </button>
            ) : (
              <div className="hidden sm:flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl px-3 py-1.5 text-xs font-bold">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-600" />
                <span>Admin Session</span>
              </div>
            )}

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-all text-xs font-bold text-slate-700"
              >
                <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
                  {currentUser?.name[0] || 'K'}
                </div>
                <span className="hidden sm:inline max-w-[100px] truncate">{currentUser?.name || 'Kriti Jindal'}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* Profile Selection Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-2.5 z-[1050] space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block px-2 py-1">
                    Select Test Persona
                  </span>
                  
                  {/* Kriti Jindal (Citizen) */}
                  <button
                    onClick={() => handleProfileSwitch('citizen', 'kritijindal03@gmail.com', 'Kriti Jindal')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-left text-xs hover:bg-emerald-50/50 group transition-all"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 font-extrabold flex items-center justify-center">KJ</div>
                    <div>
                      <strong className="text-slate-800 block group-hover:text-emerald-900">Kriti Jindal (Citizen)</strong>
                      <span className="text-[10px] text-slate-400">180 pts • Level 3 Guardian</span>
                    </div>
                  </button>

                  {/* Officer Aditya Roy (Admin) */}
                  <button
                    onClick={() => handleProfileSwitch('admin', 'admin.officer@gov.in', 'Officer Aditya Roy')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-left text-xs hover:bg-emerald-50/50 group transition-all"
                  >
                    <div className="w-7 h-7 rounded-lg bg-rose-100 text-rose-700 font-extrabold flex items-center justify-center">AR</div>
                    <div>
                      <strong className="text-slate-800 block group-hover:text-emerald-900">Officer Aditya Roy (Admin)</strong>
                      <span className="text-[10px] text-slate-400">Full municipal routing rights</span>
                    </div>
                  </button>

                  {/* Vikram Malhotra (Roads Dept Head) */}
                  <button
                    onClick={() => handleProfileSwitch('department', 'roads.head@gov.in', 'Vikram Malhotra', 'Roads & Infrastructure')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-left text-xs hover:bg-emerald-50/50 group transition-all"
                  >
                    <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 font-extrabold flex items-center justify-center">VM</div>
                    <div>
                      <strong className="text-slate-800 block group-hover:text-emerald-900">Vikram Malhotra (Roads Dept)</strong>
                      <span className="text-[10px] text-slate-400">Dispatch & resolving authority</span>
                    </div>
                  </button>

                  <div className="h-px bg-slate-100 my-2"></div>

                  <div className="px-2 text-[10px] text-slate-400">
                    Logged in as: <strong className="text-slate-600">{currentUser?.email}</strong>
                  </div>
                  
                  <button
                    onClick={() => {
                      logout();
                      setShowProfileMenu(false);
                      setCurrentPage('feed');
                    }}
                    className="w-full text-left text-xs text-rose-600 hover:bg-rose-50 p-2 rounded-lg font-bold block"
                  >
                    Logout / Clear Session
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE FLOATING NAV BAR */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-[1000] bg-white/95 backdrop-blur-md border border-slate-200/80 p-2 rounded-2xl shadow-lg flex justify-around">
        <button
          onClick={() => setCurrentPage('feed')}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold p-2 rounded-xl transition-all ${
            currentPage === 'feed' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Feed</span>
        </button>

        <button
          onClick={() => setCurrentPage('map')}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold p-2 rounded-xl transition-all ${
            currentPage === 'map' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500'
          }`}
        >
          <Map className="w-4 h-4" />
          <span>Map</span>
        </button>

        <button
          onClick={() => setCurrentPage('report')}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold p-2 rounded-xl transition-all ${
            currentPage === 'report' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500'
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>Report</span>
        </button>

        <button
          onClick={() => {
            if (currentUser?.role === 'admin' || currentUser?.role === 'department') {
              setCurrentPage('admin');
            } else {
              handleQuickAdminLogin();
            }
          }}
          className={`flex flex-col items-center gap-1 text-[10px] font-bold p-2 rounded-xl transition-all ${
            currentPage === 'admin' || currentUser?.role === 'admin' ? 'text-amber-600 bg-amber-50' : 'text-slate-500'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>{currentUser?.role === 'admin' ? 'Ops' : 'Admin'}</span>
        </button>
      </div>

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:py-8">
        {currentPage === 'feed' && <Dashboard />}
        {currentPage === 'map' && <MapView />}
        {currentPage === 'report' && <AddComplaint onSuccess={() => setCurrentPage('feed')} />}
        {currentPage === 'admin' && <AdminDashboard />}
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-slate-400 text-xs hidden md:block">
        <p>© 2026 CivicSense AI India. Empowering Indian communities through transparent, AI-driven hyperlocal civic coordination.</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AuthProvider>
        <ComplaintProvider>
          <MainLayout />
        </ComplaintProvider>
      </AuthProvider>
    </HashRouter>
  );
};

export default App;
