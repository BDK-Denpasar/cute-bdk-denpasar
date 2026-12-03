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

const NAV_ITEMS: Array<{ id: ActiveSection; label: string }> = [
  { id: 'alur', label: 'Alur Layanan' },
  { id: 'lacak', label: 'Lacak Dokumen' },
  { id: 'karbon', label: 'Jejak Karbon' },
  { id: 'cuti-bersama', label: 'Cuti Bersama' },
  { id: 'pegawai', label: 'Data Pegawai' },
  { id: 'ketentuan', label: 'Ketentuan' },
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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo + Single-line Title */}
        <button
          type="button"
          onClick={() => handleNav('beranda')}
          className="flex items-center gap-3 text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg py-1"
        >
          <BdkLogo className="w-9 h-9 shrink-0" />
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
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                  isActive
                    ? 'text-blue-700 border-blue-700 font-semibold'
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
                className="text-xs font-medium text-slate-700 hover:text-blue-700 whitespace-nowrap max-w-[190px] truncate"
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                Keluar
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors shadow-xs whitespace-nowrap shrink-0"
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
            Beranda & Pengajuan Cuti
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
                  className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg"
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
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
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
