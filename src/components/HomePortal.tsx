import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  FileSearch,
  FileText,
  SearchCheck,
  XCircle,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { formatTanggalIndonesia } from '../data/bknRules';
import { Employee, LeaveRequest, UserRole } from '../types/cute';
import { LeaveApplicationForm } from './LeaveApplicationForm';

interface HomePortalProps {
  employees: Employee[];
  leaveRequests: LeaveRequest[];
  currentRole: UserRole | null;
  currentEmployee: Employee | null;
  onSubmitLeave: (req: LeaveRequest) => void;
  onOpenSurat: (doc: LeaveRequest) => void;
  onNavigateToTrack: (docNumber: string) => void;
}

export function HomePortal({
  employees,
  leaveRequests,
  currentRole,
  currentEmployee,
  onSubmitLeave,
  onOpenSurat,
  onNavigateToTrack,
}: HomePortalProps) {
  const [verifyInput, setVerifyInput] = useState('');
  const [verifyResult, setVerifyResult] = useState<{
    searched: string;
    doc: LeaveRequest | null;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('verify');
    if (code && code.trim()) {
      const clean = code.trim().toUpperCase();
      setVerifyInput(clean);
      const matched =
        leaveRequests.find(
          (r) =>
            r.nomorDokumen.toUpperCase() === clean ||
            r.kodeVerifikasi.toUpperCase() === clean
        ) || null;
      setVerifyResult({ searched: clean, doc: matched });
    }
  }, [leaveRequests]);

  const issuedCount = leaveRequests.filter((r) => r.statusDokumen === 'Terbit').length;
  const pendingCount = leaveRequests.filter(
    (r) =>
      r.statusDokumen !== 'Terbit' && r.statusDokumen !== 'Ditolak'
  ).length;
  const todayIso = '2026-12-03';
  const onLeaveTodayCount = leaveRequests.filter(
    (r) =>
      r.statusDokumen === 'Terbit' &&
      r.tanggalMulai <= todayIso &&
      r.tanggalSelesai >= todayIso
  ).length;

  const runVerification = (rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) return;
    const matched =
      leaveRequests.find(
        (r) =>
          r.nomorDokumen.toUpperCase() === clean ||
          r.kodeVerifikasi.toUpperCase() === clean
      ) || null;
    setVerifyResult({ searched: clean, doc: matched });
  };

  const handleVerifySubmit = (e: FormEvent) => {
    e.preventDefault();
    runVerification(verifyInput || 'ECT-2026-0148');
  };

  return (
    <div className="space-y-12 pb-16">
      {/* HERO & VERIFIKASI DOKUMEN (BDK Semarang Clean Blue-White Aesthetic) */}
      <section className="bg-gradient-to-b from-blue-900 via-blue-800 to-blue-700 text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b border-blue-900">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
              CUTE - CUTI ELEKTRONIK BDK DENPASAR
            </h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Layanan cuti elektronik yang cepat, transparan, dan ramah lingkungan untuk{' '}
              <span className="font-semibold text-white tabular-nums">{employees.length}</span>{' '}
              pegawai BDK Denpasar.
            </p>
            <p className="text-xs sm:text-sm text-blue-100/90 max-w-4xl mx-auto leading-relaxed">
              Dasar hukum: UU No. 20 Tahun 2023 · PP No. 11 Tahun 2017 jo PP No. 17 Tahun 2020 ·
              Peraturan BKN No. 24 Tahun 2017 jo No. 7 Tahun 2021 · Peraturan BKN No. 7 Tahun 2022
              untuk PPPK.
            </p>
          </div>

          {/* KOTAK PUTIH BESAR: VERIFIKASI DOKUMEN */}
          <div className="bg-white text-slate-900 rounded-2xl shadow-xl border border-blue-100 p-6 sm:p-8 max-w-4xl mx-auto space-y-5">
            <form onSubmit={handleVerifySubmit} className="space-y-3">
              <label
                htmlFor="verify-doc-input"
                className="block text-xs font-bold tracking-wider text-blue-900 uppercase"
              >
                NOMOR DOKUMEN ATAU KODE VERIFIKASI
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <FileSearch className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="verify-doc-input"
                    type="text"
                    value={verifyInput}
                    onChange={(e) => setVerifyInput(e.target.value)}
                    placeholder="ECT-2026-0148"
                    className="w-full pl-11 pr-4 py-3.5 text-base font-mono text-slate-900 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors shadow-xs whitespace-nowrap shrink-0"
                >
                  <SearchCheck className="w-4 h-4" />
                  Periksa Keaslian
                </button>
              </div>
            </form>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
              <p>
                Tertera pada surat cuti dan pada kode QR di sudut dokumen. Bisa diperiksa siapa
                saja, tanpa masuk akun.
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-slate-500">Contoh uji:</span>
                {['ECT-2026-0148', 'ECT-2026-0149', 'ECT-2026-0151'].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setVerifyInput(sample);
                      runVerification(sample);
                    }}
                    className="font-mono text-blue-700 hover:underline font-medium"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            {/* Verification Result */}
            {verifyResult && (
              <div className="pt-4 border-t border-slate-200">
                {verifyResult.doc ? (
                  <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-5">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 ${
                            verifyResult.doc.statusDokumen === 'Terbit'
                              ? 'text-emerald-600'
                              : verifyResult.doc.statusDokumen === 'Ditolak'
                              ? 'text-rose-600'
                              : 'text-amber-600'
                          }`}
                        />
                        <span>
                          Dokumen Terdaftar: {verifyResult.doc.nomorDokumen} · Status:{' '}
                          {verifyResult.doc.statusDokumen}
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm text-slate-700 space-y-1">
                        <p>
                          <span className="font-semibold">{verifyResult.doc.nama}</span> · NIP{' '}
                          <span className="font-mono">{verifyResult.doc.nip}</span>
                        </p>
                        <p>
                          {verifyResult.doc.jenisCuti} ({verifyResult.doc.lamaHari} hari) ·{' '}
                          {formatTanggalIndonesia(verifyResult.doc.tanggalMulai)} s.d.{' '}
                          {formatTanggalIndonesia(verifyResult.doc.tanggalSelesai)}
                        </p>
                        <p className="text-xs text-slate-500">{verifyResult.doc.unitKerja}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <div className="p-2 bg-white border border-slate-200 rounded-lg">
                        <QRCodeSVG
                          value={`${window.location.origin}/?verify=${verifyResult.doc.nomorDokumen}`}
                          size={60}
                        />
                      </div>
                      {verifyResult.doc.statusDokumen === 'Terbit' ? (
                        <button
                          type="button"
                          onClick={() => onOpenSurat(verifyResult.doc!)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg whitespace-nowrap"
                        >
                          <FileText className="w-4 h-4" />
                          Lihat Surat Cuti
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigateToTrack(verifyResult.doc!.nomorDokumen)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-blue-700 bg-white border border-blue-300 hover:bg-blue-50 rounded-lg whitespace-nowrap"
                        >
                          Lihat Progres
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-3 text-sm text-rose-900">
                    <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                    <span>
                      Kode verifikasi <span className="font-mono font-bold">{verifyResult.searched}</span>{' '}
                      tidak ditemukan dalam arsip dokumen cuti BDK Denpasar.
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. STATISTIK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Pegawai Terdaftar
            </p>
            <p className="mt-2 text-3xl font-extrabold text-blue-900 tabular-nums font-display">
              {employees.length}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Bertambah otomatis saat admin tambah pegawai
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Dokumen Cuti Terbit
            </p>
            <p className="mt-2 text-3xl font-extrabold text-blue-700 tabular-nums font-display">
              {issuedCount}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Surat cuti elektronik bertanda tangan digital
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Sedang Diverifikasi
            </p>
            <p className="mt-2 text-3xl font-extrabold text-amber-600 tabular-nums font-display">
              {pendingCount}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Menunggu atasan, kepegawaian, atau pejabat
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Pegawai Cuti Hari Ini
            </p>
            <p className="mt-2 text-3xl font-extrabold text-emerald-700 tabular-nums font-display">
              {onLeaveTodayCount}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Sedang melaksanakan izin cuti resmi
            </p>
          </div>
        </div>
      </section>

      {/* 5. FORM PENGAJUAN CUTI - SESUAI BKN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LeaveApplicationForm
          employees={employees}
          currentRole={currentRole}
          currentEmployee={currentEmployee}
          onSubmitLeave={onSubmitLeave}
          onNavigateToTrack={onNavigateToTrack}
        />
      </section>
    </div>
  );
}
