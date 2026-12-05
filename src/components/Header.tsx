import { useState } from 'react';
import { LogIn, LogOut, Menu, X } from 'lucide-react';
import { ActiveSection, Employee, UserRole } from '../types/cute';
import { BdkLogo } from './BdkLogo';

interface HeaderProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
  currentRole: UserRole | null;
  currentEmployee: Employee | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: Array<{ id: ActiveSection; label: string; activeColor: string }> = [
  { id: 'alur', label: 'Alur Layanan', activeColor: 'text-blue-700 border-blue-600' },
  { id: 'lacak', label: 'Lacak Dokumen', activeColor: 'text-violet-700 border-violet-600' },
  { id: 'karbon', label: 'Jejak Karbon', activeColor: 'text-emerald-700 border-emerald-600' },
  { id: 'cuti-bersama', label: 'Cuti Bersama', activeColor: 'text-orange-700 border-orange-500' },
  { id: 'pegawai', label: 'Data Pegawai', activeColor: 'text-teal-700 border-teal-600' },
  { id: 'ketentuan', label: 'Ketentuan', activeColor: 'text-rose-700 border-rose-600' },
];

const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Admin Kepegawaian',
  pimpinan: 'Pimpinan',
  pegawai: 'Pegawai',
};

export function Header({
  activeSection,
  onNavigate,
  currentRole,
  currentEmployee,
  onOpenAuth,
  onLogout,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: ActiveSection) => {
    onNavigate(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs no-print">
      <div className="h-1.5 bg-[linear-gradient(90deg,#1d4ed8_0%,#14b8a6_35%,#fbbf24_70%,#f43f5e_100%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo + Single-line Title */}
        <button
          type="button"
          onClick={() => handleNav('beranda')}
          className="flex items-center gap-3 text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg py-1 group"
        >
          <BdkLogo className="w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900 whitespace-nowrap">
            CUTE - CUTI ELEKTRONIK
          </span>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors ${
                  isActive
                    ? `${item.activeColor} font-semibold`
                    : 'text-slate-600 border-transparent hover:text-blue-700 hover:border-blue-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action (Masuk / Active Session) */}
        <div className="flex items-center gap-3 shrink-0">
          {currentRole ? (
            <div className="hidden sm:flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenAuth}
                className="text-xs font-semibold text-blue-800 hover:text-blue-950 whitespace-nowrap max-w-[200px] truncate underline-offset-4 hover:underline"
                title="Ganti peran akun"
              >
                {ROLE_LABELS[currentRole]}
                {currentRole === 'pegawai' && currentEmployee
                  ? ` · ${currentEmployee.nama.split(',')[0]}`
                  : ''}
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="btn-timbul inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 border border-slate-300 border-b-[3px] border-b-slate-400 rounded-lg whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                Keluar
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="btn-timbul hidden sm:inline-flex items-center gap-2 px-5 py-2 text-sm font-bold text-white bg-gradient-to-b from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 border border-blue-500 border-b-[3px] border-b-indigo-950 rounded-xl whitespace-nowrap shrink-0"
            >
              <LogIn className="w-4 h-4" />
              Masuk
            </button>
          )}

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNav('beranda')}
            className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              activeSection === 'beranda'
                ? 'bg-blue-50 text-blue-700 font-semibold'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Beranda &amp; Pengajuan Cuti
          </button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeSection === item.id
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-200">
            {currentRole ? (
              <div className="flex items-center justify-between gap-3 px-2">
                <span className="text-xs font-medium text-slate-600 truncate">
                  {ROLE_LABELS[currentRole]}
                  {currentRole === 'pegawai' && currentEmployee
                    ? ` · ${currentEmployee.nama}`
                    : ''}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    setMobileOpen(false);
                  }}
                  className="btn-timbul px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-300 border-b-[3px] border-b-slate-400 rounded-lg"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="btn-timbul w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-gradient-to-b from-blue-600 to-indigo-700 border border-blue-500 border-b-[3px] border-b-indigo-950 rounded-xl"
              >
                <LogIn className="w-4 h-4" />
                Masuk
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
