import { FormEvent, useState } from 'react';
import { AlertCircle, KeyRound, ShieldCheck, UserCheck, Users, X } from 'lucide-react';
import { Employee, UserRole } from '../types/cute';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  employees: Employee[];
  currentRole: UserRole | null;
  currentEmployeeId: string;
  onSelectSession: (role: UserRole, employeeId?: string) => void;
}

const DEMO_CREDENTIALS = {
  admin: { username: 'admin', password: '123' },
  pimpinan: { username: 'pimpinan', password: '123' },
  pegawaiPassword: '123',
};

export function AuthModal({
  open,
  onClose,
  employees,
  currentRole,
  currentEmployeeId,
  onSelectSession,
}: AuthModalProps) {
  const defaultPegawai =
    employees.find((e) => e.id === currentEmployeeId) || employees[3] || employees[0];

  const [usernameOrNip, setUsernameOrNip] = useState(
    currentRole === 'admin'
      ? DEMO_CREDENTIALS.admin.username
      : currentRole === 'pimpinan'
      ? DEMO_CREDENTIALS.pimpinan.username
      : defaultPegawai?.nip || ''
  );
  const [password, setPassword] = useState('');
  const [selectedSampleEmpId, setSelectedSampleEmpId] = useState(defaultPegawai?.id || '');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!open) return null;

  const handleManualLogin = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const idClean = usernameOrNip.trim().toLowerCase();
    const passClean = password.trim();

    if (!idClean || !passClean) {
      setErrorMsg('Masukkan Username/NIP dan Kata Sandi untuk masuk.');
      return;
    }

    if (
      (idClean === 'admin' || idClean === 'admin@kemenag.go.id') &&
      (passClean === DEMO_CREDENTIALS.admin.password || passClean === 'admin123')
    ) {
      onSelectSession('admin', employees[3]?.id);
      onClose();
      return;
    }

    if (
      (idClean === 'pimpinan' ||
        idClean === 'kepala' ||
        idClean === employees[0]?.nip) &&
      (passClean === DEMO_CREDENTIALS.pimpinan.password || passClean === 'pimpinan123')
    ) {
      onSelectSession('pimpinan', employees[0]?.id);
      onClose();
      return;
    }

    const matchedEmp = employees.find(
      (emp) =>
        emp.nip.toLowerCase() === idClean ||
        emp.email.toLowerCase() === idClean
    );

    if (
      matchedEmp &&
      (passClean === DEMO_CREDENTIALS.pegawaiPassword || passClean === 'pegawai123')
    ) {
      onSelectSession('pegawai', matchedEmp.id);
      onClose();
      return;
    }

    setErrorMsg(
      'Username/NIP atau kata sandi tidak sesuai. Gunakan akun uji coba di bawah untuk mencoba langsung.'
    );
  };

  const handleQuickDemo = (role: UserRole) => {
    setErrorMsg(null);
    if (role === 'admin') {
      setUsernameOrNip(DEMO_CREDENTIALS.admin.username);
      setPassword(DEMO_CREDENTIALS.admin.password);
      onSelectSession('admin', employees[3]?.id);
      onClose();
      return;
    }
    if (role === 'pimpinan') {
      setUsernameOrNip(DEMO_CREDENTIALS.pimpinan.username);
      setPassword(DEMO_CREDENTIALS.pimpinan.password);
      onSelectSession('pimpinan', employees[0]?.id);
      onClose();
      return;
    }
    const targetEmp =
      employees.find((e) => e.id === selectedSampleEmpId) || employees[3] || employees[0];
    if (targetEmp) {
      setUsernameOrNip(targetEmp.nip);
      setPassword(DEMO_CREDENTIALS.pegawaiPassword);
      onSelectSession('pegawai', targetEmp.id);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl shadow-xl w-full max-w-xl my-6 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 id="auth-modal-title" className="text-lg font-bold text-slate-900">
              Masuk Portal CUTE BDK Denpasar
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Masuk dengan NIP/Username dan Kata Sandi atau gunakan Akun Uji Coba di bawah.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
            aria-label="Tutup modal masuk"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Manual Login Form */}
          <form onSubmit={handleManualLogin} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  NIP / Username *
                </label>
                <input
                  type="text"
                  value={usernameOrNip}
                  onChange={(e) => setUsernameOrNip(e.target.value)}
                  placeholder="admin / pimpinan / NIP"
                  className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Kata Sandi / PIN *
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-900">
                <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn-timbul w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-gradient-to-b from-indigo-600 to-violet-700 hover:from-indigo-500 hover:to-violet-600 border border-indigo-400 border-b-4 border-b-violet-950 rounded-xl"
            >
              <KeyRound className="w-4 h-4" />
              Masuk ke Sistem
            </button>
          </form>

          {/* 1-Click Trial Accounts */}
          <div className="pt-5 border-t border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Akun Uji Coba (Klik untuk Masuk Langsung)
              </p>
              <span className="text-[11px] font-mono text-slate-500">Sandi uji coba: 123</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => handleQuickDemo('admin')}
                className="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition-colors flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-100 text-blue-700 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Uji Coba: Admin Kepegawaian
                    </div>
                    <p className="text-xs text-slate-600">
                      Tambah/edit/hapus pegawai, import Excel, & cek kepegawaian (user:{' '}
                      <span className="font-mono">admin</span> · sandi:{' '}
                      <span className="font-mono">123</span>)
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-blue-700 whitespace-nowrap shrink-0">
                  Masuk
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('pimpinan')}
                className="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition-colors flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-100 text-blue-700 shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Uji Coba: Pimpinan — Dr. H. Saprillah, M.Si
                    </div>
                    <p className="text-xs text-slate-600">
                      Kepala BDK Denpasar · Lihat semua 80 pegawai &amp; setujui/tolak cuti (user:{' '}
                      <span className="font-mono">pimpinan</span> · sandi:{' '}
                      <span className="font-mono">123</span>)
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-blue-700 whitespace-nowrap shrink-0">
                  Masuk
                </span>
              </button>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-blue-100 text-blue-700 shrink-0">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        Uji Coba: Pegawai BDK Denpasar
                      </div>
                      <p className="text-xs text-slate-600">
                        Hanya lihat data pribadi & ajukan cuti (sandi:{' '}
                        <span className="font-mono">123</span>)
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('pegawai')}
                    className="btn-timbul px-3.5 py-2 text-xs font-bold text-white bg-gradient-to-b from-teal-600 to-emerald-700 hover:from-teal-500 hover:to-emerald-600 border border-teal-400 border-b-[3px] border-b-emerald-950 rounded-lg whitespace-nowrap shrink-0"
                  >
                    Masuk Pegawai
                  </button>
                </div>

                <select
                  value={selectedSampleEmpId}
                  onChange={(e) => setSelectedSampleEmpId(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                  aria-label="Pilih pegawai untuk uji coba"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.nama} — NIP {emp.nip} ({emp.status})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
