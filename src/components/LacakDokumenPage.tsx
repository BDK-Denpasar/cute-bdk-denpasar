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

const HEADER_BG_IMAGE = `${import.meta.env.BASE_URL}assets/aistudio/IMG_20261204_075622_8b0d504f.jpg`;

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

const STEP_DONE_CLASSES = [
  'bg-blue-50 border-blue-300 text-blue-900 font-semibold',
  'bg-amber-50 border-amber-300 text-amber-900 font-semibold',
  'bg-indigo-50 border-indigo-300 text-indigo-900 font-semibold',
  'bg-violet-50 border-violet-300 text-violet-900 font-semibold',
  'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold',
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

  const summaryCounts = useMemo(() => {
    const atasan = leaveRequests.filter(
      (r) => r.statusDokumen === 'Menunggu Verifikasi Atasan'
    ).length;
    const kepegawaian = leaveRequests.filter(
      (r) => r.statusDokumen === 'Menunggu Cek Kepegawaian'
    ).length;
    const pejabat = leaveRequests.filter(
      (r) => r.statusDokumen === 'Menunggu Persetujuan Pejabat'
    ).length;
    const terbit = leaveRequests.filter((r) => r.statusDokumen === 'Terbit').length;
    return { atasan, kepegawaian, pejabat, terbit };
  }, [leaveRequests]);

  const filteredRequests = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    return leaveRequests
      .filter((r) => {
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
      <div className="relative overflow-hidden bg-gradient-to-r from-[#1E1B4B] via-[#1D4ED8] to-[#0891B2] text-white rounded-2xl p-7 sm:p-8 shadow-sm">
        <img
          src={HEADER_BG_IMAGE}
          alt="Gedung Balai Diklat Keagamaan Denpasar"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[center_35%] scale-[1.08] opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1E1B4B]/85 via-[#1D4ED8]/75 to-[#0891B2]/75"
          aria-hidden="true"
        />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
              Pemantauan Berkas Elektronik
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Lacak Dokumen &amp; Persetujuan Cuti
            </h1>
            <p className="text-sm text-cyan-100 mt-1">
              Pantau status verifikasi 5 tahap secara real-time atau cetak Surat Cuti yang telah
              terbit.
            </p>
          </div>

          {!isAdmin && !isPimpinan && (
            <button
              type="button"
              onClick={onOpenAuth}
              className="btn-timbul inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-950 bg-gradient-to-b from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 border border-amber-200 border-b-[3px] border-b-amber-600 rounded-xl whitespace-nowrap shrink-0"
            >
              <ShieldAlert className="w-4 h-4 text-slate-900" />
              Masuk sebagai Pimpinan / Admin untuk Menyetujui Cuti
            </button>
          )}
        </div>
      </div>

      {/* 4-column Pipeline Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => setStatusFilter('Proses')}
          className="text-left bg-white border border-slate-200 border-t-4 border-t-amber-500 rounded-xl p-4 hover:border-amber-400 transition-colors shadow-xs"
        >
          <p className="text-xs font-semibold text-slate-500">Verifikasi Atasan</p>
          <p className="mt-1 text-2xl font-extrabold text-amber-600 tabular-nums font-display">
            {summaryCounts.atasan}
          </p>
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter('Proses')}
          className="text-left bg-white border border-slate-200 border-t-4 border-t-blue-600 rounded-xl p-4 hover:border-blue-400 transition-colors shadow-xs"
        >
          <p className="text-xs font-semibold text-slate-500">Cek Kepegawaian</p>
          <p className="mt-1 text-2xl font-extrabold text-blue-700 tabular-nums font-display">
            {summaryCounts.kepegawaian}
          </p>
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter('Proses')}
          className="text-left bg-white border border-slate-200 border-t-4 border-t-violet-600 rounded-xl p-4 hover:border-violet-400 transition-colors shadow-xs"
        >
          <p className="text-xs font-semibold text-slate-500">Persetujuan Pejabat</p>
          <p className="mt-1 text-2xl font-extrabold text-violet-700 tabular-nums font-display">
            {summaryCounts.pejabat}
          </p>
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter('Terbit')}
          className="text-left bg-white border border-slate-200 border-t-4 border-t-emerald-600 rounded-xl p-4 hover:border-emerald-400 transition-colors shadow-xs"
        >
          <p className="text-xs font-semibold text-slate-500">Surat Resmi Terbit</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-700 tabular-nums font-display">
            {summaryCounts.terbit}
          </p>
        </button>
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
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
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
                  ? 'bg-white text-[#0F4C81] shadow-xs'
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
                className="bg-white border border-slate-200 hover:border-blue-200 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-bold text-[#0F4C81]">{doc.nomorDokumen}</span>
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
                        className="btn-timbul inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-b from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 border border-blue-500 border-b-[3px] border-b-blue-950 rounded-lg whitespace-nowrap"
                      >
                        <FileText className="w-4 h-4" />
                        Lihat Surat &amp; QR Code
                      </button>
                    )}

                    {!isIssued && !isRejected && (isAdmin || isPimpinan) && (
                      <>
                        {isAdmin && doc.currentStep < 4 && (
                          <button
                            type="button"
                            onClick={() => onAdvanceStep(doc.id)}
                            className="btn-timbul px-3.5 py-2 text-xs font-bold text-blue-800 bg-blue-50 border border-blue-300 border-b-[3px] border-b-blue-400 hover:bg-blue-100 rounded-lg whitespace-nowrap"
                          >
                            Verifikasi Lanjut
                          </button>
                        )}
                        {isPimpinan && (
                          <button
                            type="button"
                            onClick={() => onApproveAndPublish(doc.id)}
                            className="btn-timbul px-4 py-2 text-xs font-bold text-white bg-gradient-to-b from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 border border-emerald-400 border-b-[3px] border-b-emerald-800 rounded-lg whitespace-nowrap"
                          >
                            Setujui &amp; Terbitkan Surat
                          </button>
                        )}
                        {(isPimpinan || isAdmin) && (
                          <button
                            type="button"
                            onClick={() => onRejectRequest(doc.id)}
                            className="btn-timbul px-3.5 py-2 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-300 border-b-[3px] border-b-rose-400 hover:bg-rose-100 rounded-lg whitespace-nowrap"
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
                            ? 'bg-rose-50 border-rose-300 text-rose-800 font-semibold'
                            : done
                            ? STEP_DONE_CLASSES[idx]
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
