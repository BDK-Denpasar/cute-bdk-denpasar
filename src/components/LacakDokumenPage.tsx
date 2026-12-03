import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileText,
  Search,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { formatTanggalIndonesia } from '../data/bknRules';
import { Employee, LeaveRequest, UserRole } from '../types/cute';

interface LacakDokumenPageProps {
  leaveRequests: LeaveRequest[];
  initialSearch?: string;
  currentRole: UserRole | null;
  currentEmployee: Employee | null;
  onAdvanceStep: (requestId: string) => void;
  onApproveAndPublish: (requestId: string) => void;
  onRejectRequest: (requestId: string) => void;
  onOpenSurat: (doc: LeaveRequest) => void;
  onOpenAuth: () => void;
}

const STEP_LABELS = [
  '1. Isi Form',
  '2. Verifikasi Atasan',
  '3. Cek Kepegawaian',
  '4. Persetujuan Pejabat',
  '5. Surat Terbit + QR',
];

export function LacakDokumenPage({
  leaveRequests,
  initialSearch = '',
  currentRole,
  currentEmployee,
  onAdvanceStep,
  onApproveAndPublish,
  onRejectRequest,
  onOpenSurat,
  onOpenAuth,
}: LacakDokumenPageProps) {
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Proses' | 'Terbit' | 'Ditolak'>(
    'Semua'
  );

  const isAdmin = currentRole === 'admin';
  const isPimpinan = currentRole === 'pimpinan';
  const isPegawai = currentRole === 'pegawai';

  const filteredRequests = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    return leaveRequests
      .filter((r) => {
        // Pegawai only sees own documents unless searching by exact document number
        if (isPegawai && currentEmployee && !q) {
          if (r.employeeId !== currentEmployee.id && r.nip !== currentEmployee.nip) {
            return false;
          }
        }

        if (statusFilter === 'Proses') {
          if (r.statusDokumen === 'Terbit' || r.statusDokumen === 'Ditolak') return false;
        } else if (statusFilter === 'Terbit') {
          if (r.statusDokumen !== 'Terbit') return false;
        } else if (statusFilter === 'Ditolak') {
          if (r.statusDokumen !== 'Ditolak') return false;
        }

        if (!q) return true;
        return (
          r.nomorDokumen.toLowerCase().includes(q) ||
          r.nama.toLowerCase().includes(q) ||
          r.nip.toLowerCase().includes(q) ||
          r.jenisCuti.toLowerCase().includes(q)
        );
      })
      .slice(0, 30);
  }, [leaveRequests, searchTerm, statusFilter, isPegawai, currentEmployee]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Lacak Dokumen & Persetujuan Cuti
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pantau status verifikasi 5 tahap secara real-time atau cetak Surat Cuti yang telah
            terbit.
          </p>
        </div>

        {!isAdmin && !isPimpinan && (
          <button
            type="button"
            onClick={onOpenAuth}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg whitespace-nowrap shrink-0"
          >
            <ShieldAlert className="w-4 h-4" />
            Masuk sebagai Pimpinan / Admin untuk Menyetujui Cuti
          </button>
        )}
      </div>

      {/* Search & Filter */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari Nomor Dokumen (contoh: ECT-2026-0148), Nama Pegawai, atau NIP..."
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
          {(['Semua', 'Proses', 'Terbit', 'Ditolak'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                statusFilter === tab
                  ? 'bg-white text-blue-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Document Cards List */}
      <div className="space-y-4">
        {filteredRequests.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-500">
            Tidak ada dokumen cuti yang cocok dengan filter pencarian Anda.
          </div>
        ) : (
          filteredRequests.map((doc) => {
            const isIssued = doc.statusDokumen === 'Terbit';
            const isRejected = doc.statusDokumen === 'Ditolak';

            return (
              <div
                key={doc.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-bold text-blue-800">{doc.nomorDokumen}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-slate-700">{doc.jenisCuti}</span>
                      {doc.capReason && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{doc.capReason}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-semibold inline-flex items-center gap-1 ${
                          isIssued
                            ? 'text-emerald-700'
                            : isRejected
                            ? 'text-rose-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {isIssued ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : isRejected ? (
                          <XCircle className="w-3.5 h-3.5" />
                        ) : (
                          <Clock className="w-3.5 h-3.5" />
                        )}
                        {doc.statusDokumen}
                      </span>
                    </div>

                    <h2 className="text-base font-bold text-slate-900">
                      {doc.nama}{' '}
                      <span className="font-mono text-xs font-normal text-slate-500">
                        (NIP {doc.nip})
                      </span>
                    </h2>

                    <p className="text-xs text-slate-600">
                      {doc.jabatan} · {doc.unitKerja} · Pelaksanaan:{' '}
                      <span className="font-semibold text-slate-800">
                        {formatTanggalIndonesia(doc.tanggalMulai)} s.d.{' '}
                        {formatTanggalIndonesia(doc.tanggalSelesai)} ({doc.lamaHari} hari)
                      </span>
                    </p>

                    {doc.lampiran && (
                      <p className="text-xs text-slate-500">
                        Lampiran: {doc.lampiran.requiredLabel} ({doc.lampiran.fileName})
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {isIssued && (
                      <button
                        type="button"
                        onClick={() => onOpenSurat(doc)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <FileText className="w-4 h-4" />
                        Lihat Surat & QR Code
                      </button>
                    )}

                    {!isIssued && !isRejected && (isAdmin || isPimpinan) && (
                      <>
                        {isAdmin && doc.currentStep < 4 && (
                          <button
                            type="button"
                            onClick={() => onAdvanceStep(doc.id)}
                            className="px-3.5 py-2 text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg whitespace-nowrap"
                          >
                            Verifikasi Lanjut
                          </button>
                        )}
                        {isPimpinan && (
                          <button
                            type="button"
                            onClick={() => onApproveAndPublish(doc.id)}
                            className="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg whitespace-nowrap"
                          >
                            Setujui & Terbitkan Surat
                          </button>
                        )}
                        {(isPimpinan || isAdmin) && (
                          <button
                            type="button"
                            onClick={() => onRejectRequest(doc.id)}
                            className="px-3.5 py-2 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 rounded-lg whitespace-nowrap"
                          >
                            Tolak
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* 5-Step Progress Indicator */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-3 border-t border-slate-100">
                  {STEP_LABELS.map((label, idx) => {
                    const stepNum = idx + 1;
                    const done = !isRejected && doc.currentStep >= stepNum;
                    return (
                      <div
                        key={label}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border ${
                          isRejected && stepNum === doc.currentStep
                            ? 'bg-rose-50 border-rose-200 text-rose-800 font-semibold'
                            : done
                            ? 'bg-blue-50 border-blue-200 text-blue-900 font-semibold'
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                        }`}
                      >
                        {label}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
