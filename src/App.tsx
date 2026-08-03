import { useState } from 'react';
import LandingPage from './components/LandingPage';
import DataBNBA from './components/DataBNBA';
import { UserCircle, LogOut } from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  if (!isLoggedIn) {
    return <LandingPage onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9] flex font-sans text-slate-800">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex-shrink-0 flex flex-col">
        <div className="p-5 flex flex-col items-center border-b border-slate-100 mb-2">
          <div className="flex items-center gap-3 w-full justify-center mb-1">
            <div className="w-8 h-8 bg-[#00475e] text-white flex flex-wrap content-center justify-center rounded-sm relative">
              <div className="w-3 h-3 border-2 border-white rounded-full"></div>
              <div className="absolute w-[2px] h-3 bg-yellow-400 rotate-45"></div>
            </div>
            <div>
              <h1 className="font-bold text-[#00475e] text-xs leading-tight tracking-wide">SISTEM UMKM</h1>
              <h2 className="text-[9px] text-amber-500 font-bold uppercase tracking-wider">KABUPATEN BERAU</h2>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm text-[#00475e] font-medium bg-blue-50/50 rounded-xl transition-colors">
            <div className="w-2 h-2 rounded-full bg-[#00475e]"></div>
            Detail Data UMKM (BNBA)
          </a>
        </nav>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-end px-6 sticky top-0 z-30 shadow-sm">
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
            >
              <UserCircle className="w-6 h-6" />
            </button>
            
            {/* Profile Dropdown */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-2 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 py-3 border-b border-slate-100 mb-1">
                  <p className="text-sm font-bold text-slate-800">Ahmad Fauzi, S.Kom</p>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">NIP: 19850123 201001 1 002</p>
                  <p className="text-[11px] text-[#00475e] font-medium mt-1.5 bg-blue-50 inline-block px-2 py-0.5 rounded">Diskoperindag Berau</p>
                </div>
                <button 
                  onClick={() => setIsLoggedIn(false)}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <DataBNBA />
          </div>
        </main>
      </div>
      
    </div>
  );
}
