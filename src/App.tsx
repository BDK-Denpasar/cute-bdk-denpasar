import { useEffect, useMemo, useState } from 'react';
import { AlurLayananPage } from './components/AlurLayananPage';
import { AuthModal } from './components/AuthModal';
import { BdkLogo } from './components/BdkLogo';
import { CutiBersamaPage } from './components/CutiBersamaPage';
import { DataPegawaiPage } from './components/DataPegawaiPage';
import { Header } from './components/Header';
import { HomePortal } from './components/HomePortal';
import { JejakKarbonPage } from './components/JejakKarbonPage';
import { KetentuanPage } from './components/KetentuanPage';
import { LacakDokumenPage } from './components/LacakDokumenPage';
import { SuratCutiModal } from './components/SuratCutiModal';
import { SEED_EMPLOYEES, SEED_LEAVE_REQUESTS } from './data/seedData';
import { ActiveSection, Employee, LeaveRequest, UserRole } from './types/cute';

const STORAGE_KEYS = {
  employees: 'cute_bdk_denpasar_employees_v2',
  requests: 'cute_bdk_denpasar_requests_v2',
  role: 'cute_bdk_denpasar_role_v2',
  empId: 'cute_bdk_denpasar_emp_id_v2',
};

const VALID_SECTIONS: ActiveSection[] = [
  'beranda',
  'alur',
  'lacak',
  'karbon',
  'cuti-bersama',
  'pegawai',
  'ketentuan',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>(() => {
    const page = new URLSearchParams(window.location.search).get('page') as ActiveSection | null;
    if (page && VALID_SECTIONS.includes(page)) return page;
    return 'beranda';
  });
  const [trackInitialQuery, setTrackInitialQuery] = useState('');

  const [employees, setEmployees] = useState<Employee[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.employees);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage read error
    }
    return SEED_EMPLOYEES;
  });

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.requests);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage read error
    }
    return SEED_LEAVE_REQUESTS;
  });

  const [currentRole, setCurrentRole] = useState<UserRole | null>(() => {
    const demo = new URLSearchParams(window.location.search).get('demo');
    if (demo === 'admin' || demo === 'pimpinan' || demo === 'pegawai') return demo;
    const saved = localStorage.getItem(STORAGE_KEYS.role);
    if (saved === 'admin' || saved === 'pimpinan' || saved === 'pegawai') return saved;
    return null;
  });

  const [currentEmployeeId, setCurrentEmployeeId] = useState<string>(() => {
    const demo = new URLSearchParams(window.location.search).get('demo');
    if (demo === 'pimpinan') return SEED_EMPLOYEES[0].id;
    if (demo === 'pegawai') return SEED_EMPLOYEES[3].id;
    return localStorage.getItem(STORAGE_KEYS.empId) || SEED_EMPLOYEES[3].id;
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activeSuratDoc, setActiveSuratDoc] = useState<LeaveRequest | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.employees, JSON.stringify(employees));
    } catch {
      // ignore storage quota errors
    }
  }, [employees]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.requests, JSON.stringify(leaveRequests));
    } catch {
      // ignore storage quota errors
    }
  }, [leaveRequests]);

  useEffect(() => {
    if (currentRole) {
      localStorage.setItem(STORAGE_KEYS.role, currentRole);
    } else {
      localStorage.removeItem(STORAGE_KEYS.role);
    }
    localStorage.setItem(STORAGE_KEYS.empId, currentEmployeeId);
  }, [currentRole, currentEmployeeId]);

  const currentEmployee = useMemo(
    () => employees.find((e) => e.id === currentEmployeeId) || employees[0] || null,
    [employees, currentEmployeeId]
  );

  const issuedDocsCount = useMemo(
    () => leaveRequests.filter((r) => r.statusDokumen === 'Terbit').length,
    [leaveRequests]
  );

  const handleSelectSession = (role: UserRole, empId?: string) => {
    setCurrentRole(role);
    if (empId) setCurrentEmployeeId(empId);
  };

  const handleLogout = () => {
    setCurrentRole(null);
  };

  const handleAddEmployee = (emp: Employee) => {
    setEmployees((prev) => [emp, ...prev]);
  };

  const handleUpdateEmployee = (updated: Employee) => {
    setEmployees((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
  };

  const handleDeleteEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id));
  };

  const handleBulkImportEmployees = (
    imported: Employee[],
    mode: 'append' | 'replace' = 'append'
  ) => {
    if (mode === 'replace') {
      setEmployees(imported);
      return;
    }
    setEmployees((prev) => {
      const byNip = new Map(imported.map((imp) => [imp.nip, imp]));
      const updatedPrev = prev.map((existing) => {
        const match = byNip.get(existing.nip);
        if (!match) return existing;
        byNip.delete(existing.nip);
        return { ...existing, ...match, id: existing.id };
      });
      return [...Array.from(byNip.values()), ...updatedPrev];
    });
  };

  const handleSubmitLeave = (newReq: LeaveRequest) => {
    setLeaveRequests((prev) => [newReq, ...prev]);
  };

  const handleAdvanceStep = (requestId: string) => {
    setLeaveRequests((prev) =>
      prev.map((r) => {
        if (r.id !== requestId) return r;
        if (r.currentStep === 2) {
          return { ...r, currentStep: 3, statusDokumen: 'Menunggu Cek Kepegawaian' };
        }
        if (r.currentStep === 3) {
          return { ...r, currentStep: 4, statusDokumen: 'Menunggu Persetujuan Pejabat' };
        }
        return r;
      })
    );
  };

  const handleApproveAndPublish = (requestId: string) => {
    const target = leaveRequests.find((r) => r.id === requestId);
    if (!target) return;

    setLeaveRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              currentStep: 5,
              statusDokumen: 'Terbit',
              tanggalTerbit: '2026-12-03',
              pejabatPenyetuju: 'Dr. H. Saprillah, M.Si',
              catatanVerifikator: 'Disetujui secara elektronik oleh Pimpinan BDK Denpasar.',
            }
          : r
      )
    );

    // Deduct annual leave balance or lock annual leave if Cuti Besar is approved
    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== target.employeeId && emp.nip !== target.nip) return emp;
        if (target.jenisCuti === 'Cuti Tahunan') {
          return {
            ...emp,
            sisaCutiTahunan: Math.max(0, emp.sisaCutiTahunan - target.lamaHari),
          };
        }
        if (target.jenisCuti === 'Cuti Besar') {
          return {
            ...emp,
            cutiBesarTahunIni: true,
            sisaCutiTahunan: 0,
          };
        }
        return emp;
      })
    );
  };

  const handleRejectRequest = (requestId: string) => {
    setLeaveRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              statusDokumen: 'Ditolak',
              catatanVerifikator: 'Permohonan ditolak oleh verifikator / pimpinan.',
            }
          : r
      )
    );
  };

  const handleNavigateToTrack = (docNum: string) => {
    setTrackInitialQuery(docNum);
    setActiveSection('lacak');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToApply = () => {
    setActiveSection('beranda');
    setTimeout(() => {
      document.getElementById('form-pengajuan-cuti')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeSection={activeSection}
        onNavigate={(sec) => {
          setTrackInitialQuery('');
          setActiveSection(sec);
        }}
        currentRole={currentRole}
        currentEmployee={currentEmployee}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {activeSection === 'beranda' && (
          <HomePortal
            employees={employees}
            leaveRequests={leaveRequests}
            currentRole={currentRole}
            currentEmployee={currentEmployee}
            onSubmitLeave={handleSubmitLeave}
            onOpenSurat={(doc) => setActiveSuratDoc(doc)}
            onNavigateToTrack={handleNavigateToTrack}
            onNavigate={(sec) => {
              setTrackInitialQuery('');
              setActiveSection(sec);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeSection === 'alur' && (
          <AlurLayananPage
            onGoToApply={handleGoToApply}
            onGoToTrack={() => handleNavigateToTrack('')}
          />
        )}

        {activeSection === 'lacak' && (
          <LacakDokumenPage
            key={trackInitialQuery}
            leaveRequests={leaveRequests}
            initialSearch={trackInitialQuery}
            currentRole={currentRole}
            currentEmployee={currentEmployee}
            onAdvanceStep={handleAdvanceStep}
            onApproveAndPublish={handleApproveAndPublish}
            onRejectRequest={handleRejectRequest}
            onOpenSurat={(doc) => setActiveSuratDoc(doc)}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}

        {activeSection === 'karbon' && <JejakKarbonPage issuedDocsCount={issuedDocsCount} />}

        {activeSection === 'cuti-bersama' && <CutiBersamaPage />}

        {activeSection === 'pegawai' && (
          <DataPegawaiPage
            employees={employees}
            currentRole={currentRole}
            currentEmployee={currentEmployee}
            onAddEmployee={handleAddEmployee}
            onUpdateEmployee={handleUpdateEmployee}
            onDeleteEmployee={handleDeleteEmployee}
            onBulkImportEmployees={handleBulkImportEmployees}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}

        {activeSection === 'ketentuan' && <KetentuanPage />}
      </main>

      {/* Official BDK Denpasar Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto no-print">
        <div className="h-1 bg-[linear-gradient(90deg,#1d4ed8_0%,#14b8a6_35%,#fbbf24_70%,#f43f5e_100%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <BdkLogo className="w-8 h-8 shrink-0" />
            <div>
              <p className="font-display text-sm font-bold text-slate-900">
                CUTE - Cuti Elektronik BDK Denpasar
              </p>
              <p className="text-xs text-slate-500">
                Balai Pendidikan dan Pelatihan Keagamaan Denpasar · Kementerian Agama RI
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
            <button
              type="button"
              onClick={() => {
                setActiveSection('alur');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-blue-700"
            >
              Alur Layanan
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveSection('cuti-bersama');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-blue-700"
            >
              Cuti Bersama 2026
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveSection('ketentuan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-blue-700"
            >
              Ketentuan BKN
            </button>
            <span className="text-slate-400">·</span>
            <span>Jl. Mengwitani - Denpasar, Bali</span>
          </div>
        </div>
      </footer>

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        employees={employees}
        currentRole={currentRole}
        currentEmployeeId={currentEmployeeId}
        onSelectSession={handleSelectSession}
      />

      <SuratCutiModal doc={activeSuratDoc} onClose={() => setActiveSuratDoc(null)} />
    </div>
  );
}
