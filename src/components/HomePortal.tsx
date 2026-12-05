import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  FileSearch,
  FileText,
  SearchCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { CUTI_BERSAMA_2026, formatTanggalIndonesia } from '../data/bknRules';
import { ActiveSection, Employee, LeaveRequest, UserRole } from '../types/cute';
import { LeaveApplicationForm } from './LeaveApplicationForm';
import { BDK_HEADER_BG_IMAGE } from './PageBanner';

interface HomePortalProps {
  employees: Employee[];
  leaveRequests: LeaveRequest[];
  currentRole: UserRole | null;
  currentEmployee: Employee | null;
  onSubmitLeave: (req: LeaveRequest) => void;
  onOpenSurat: (doc: LeaveRequest) => void;
  onNavigateToTrack: (docNumber: string) => void;
  onNavigate: (sec: ActiveSection) => void;
}

const ACTIVE_CARD_THEMES = [
  'bg-blue-50/80 border-blue-200 hover:border-blue-400',
  'bg-emerald-50/80 border-emerald-200 hover:border-emerald-400',
  'bg-violet-50/80 border-violet-200 hover:border-violet-400',
];

export function HomePortal({
  employees,
  leaveRequests,
  currentRole,
  currentEmployee,
  onSubmitLeave,
  onOpenSurat,
  onNavigateToTrack,
  onNavigate,
}: HomePortalProps) {
  const [verifyInput, setVerifyInput] = useState('');
  const [verifyResult, setVerifyResult] = useState<{
    searched: string;
    doc: LeaveRequest | null;
  } | null>(null);
  const [copiedDoc, setCopiedDoc] = useState(false);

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
    (r) => r.statusDokumen !== 'Terbit' && r.statusDokumen !== 'Ditolak'
  ).length;
  const todayIso = '2026-12-03';
  const onLeaveTodayList = leaveRequests.filter(
    (r) =>
      r.statusDokumen === 'Terbit' &&
      r.tanggalMulai <= todayIso &&
      r.tanggalSelesai >= todayIso
  );

  const runVerification = (rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) return;
    setCopiedDoc(false);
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

  const handleCopyVerifyLink = (docNum: string) => {
    const url = `${window.location.origin}${window.location.pathname}?verify=${encodeURIComponent(
      docNum
    )}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedDoc(true);
    setTimeout(() => setCopiedDoc(false), 2000);
  };

  const scrollToForm = () => {
    document.getElementById('form-pengajuan-cuti')?.scrollIntoView({ behavior: 'smooth' });
  };

  const upcomingCutiBersama = CUTI_BERSAMA_2026[CUTI_BERSAMA_2026.length - 1];

  return (
    <div className="space-y-10 pb-16">
      {/* HERO & VERIFIKASI DOKUMEN */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2D6B] via-[#1363DF] to-[#0D9488] text-white pt-12 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Campus Architectural Header Image */}
        <img
          src={BDK_HEADER_BG_IMAGE}
          alt="Gedung Balai Diklat Keagamaan Denpasar"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="absolute inset-0 w-full h-full object-cover object-[center_22%] scale-[1.12]"
        />
        {/* Measured Multi-Color Contrast Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#061A3A]/72 via-[#0A2E5C]/44 to-[#0B5E5B]/58"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-slate-950/42"
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-amber-300 uppercase drop-shadow-xs">
              Balai Pendidikan dan Pelatihan Keagamaan Denpasar · Kementerian Agama RI
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance drop-shadow-sm">
              CUTE - CUTI ELEKTRONIK BDK DENPASAR
            </h1>
            <p className="text-base sm:text-lg text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-xs">
              Layanan cuti elektronik yang cepat, transparan, dan ramah lingkungan untuk{' '}
              <span className="font-bold text-amber-300 tabular-nums">{employees.length}</span>{' '}
              pegawai BDK Denpasar.
            </p>
            <p className="text-xs sm:text-sm text-sky-100 max-w-4xl mx-auto leading-relaxed drop-shadow-xs">
              Dasar hukum: UU No. 20 Tahun 2023 · PP No. 11 Tahun 2017 jo PP No. 17 Tahun 2020 ·
              Peraturan BKN No. 24 Tahun 2017 jo No. 7 Tahun 2021 · Peraturan BKN No. 7 Tahun 2022
              untuk PPPK.
            </p>

            {/* Colorful Raised Quick Action Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={scrollToForm}
                className="btn-timbul inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-slate-950 bg-gradient-to-b from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 border border-amber-200 border-b-4 border-b-amber-600 rounded-xl"
              >
                Ajukan Cuti Baru
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pegawai')}
                className="btn-timbul inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-gradient-to-b from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 border border-emerald-400 border-b-4 border-b-emerald-800 rounded-xl"
              >
                Lihat {employees.length} Pegawai
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cuti-bersama')}
                className="btn-timbul inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 border border-indigo-400 border-b-4 border-b-indigo-900 rounded-xl"
              >
                Cuti Bersama 2026
              </button>
            </div>
          </div>

          {/* KOTAK PUTIH BESAR: VERIFIKASI DOKUMEN */}
          <div className="bg-white text-slate-900 rounded-2xl shadow-2xl border border-white/80 p-6 sm:p-8 max-w-4xl mx-auto space-y-5">
            <form onSubmit={handleVerifySubmit} className="space-y-3">
              <label
                htmlFor="verify-doc-input"
                className="block text-xs font-bold tracking-wider text-blue-800 uppercase"
              >
                NOMOR DOKUMEN ATAU KODE VERIFIKASI
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <FileSearch className="w-5 h-5 text-blue-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="verify-doc-input"
                    type="text"
                    value={verifyInput}
                    onChange={(e) => setVerifyInput(e.target.value)}
                    placeholder="ECT-2026-0148"
                    className="w-full pl-11 pr-4 py-3.5 text-base font-mono text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-timbul inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-gradient-to-b from-rose-600 to-pink-700 hover:from-rose-500 hover:to-pink-600 border border-rose-400 border-b-4 border-b-rose-950 rounded-xl whitespace-nowrap shrink-0"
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
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-slate-500">Contoh uji:</span>
                {['ECT-2026-0148', 'ECT-2026-0149', 'ECT-2026-0151'].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setVerifyInput(sample);
                      runVerification(sample);
                    }}
                    className="font-mono text-blue-700 hover:text-teal-700 hover:underline font-semibold"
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
                  <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-blue-50 via-teal-50/60 to-emerald-50/60 border border-teal-200 flex flex-col md:flex-row md:items-center justify-between gap-5">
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
                          <span className="font-semibold text-slate-900">
                            {verifyResult.doc.nama}
                          </span>{' '}
                          · NIP <span className="font-mono">{verifyResult.doc.nip}</span>
                        </p>
                        <p>
                          {verifyResult.doc.jenisCuti} ({verifyResult.doc.lamaHari} hari) ·{' '}
                          {formatTanggalIndonesia(verifyResult.doc.tanggalMulai)} s.d.{' '}
                          {formatTanggalIndonesia(verifyResult.doc.tanggalSelesai)}
                        </p>
                        <p className="text-xs text-slate-500">{verifyResult.doc.unitKerja}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <div className="p-2 bg-white border border-slate-200 rounded-lg">
                        <QRCodeSVG
                          value={`${window.location.origin}${window.location.pathname}?verify=${verifyResult.doc.nomorDokumen}`}
                          size={60}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        {verifyResult.doc.statusDokumen === 'Terbit' ? (
                          <button
                            type="button"
                            onClick={() => onOpenSurat(verifyResult.doc!)}
                            className="btn-timbul inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-b from-teal-600 to-emerald-700 hover:from-teal-500 hover:to-emerald-600 border border-teal-400 border-b-[3px] border-b-emerald-950 rounded-lg whitespace-nowrap"
                          >
                            <FileText className="w-4 h-4" />
                            Lihat Surat Cuti
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onNavigateToTrack(verifyResult.doc!.nomorDokumen)}
                            className="btn-timbul inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-violet-900 bg-violet-50 border border-violet-300 border-b-[3px] border-b-violet-500 hover:bg-violet-100 rounded-lg whitespace-nowrap"
                          >
                            Lihat Progres
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleCopyVerifyLink(verifyResult.doc!.nomorDokumen)}
                          className="btn-timbul inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-950 bg-amber-50 border border-amber-300 border-b-[3px] border-b-amber-500 hover:bg-amber-100 rounded-lg whitespace-nowrap"
                        >
                          {copiedDoc ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-700" />
                              Tautan Tersalin
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-amber-700" />
                              Salin Link Verifikasi
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-3 text-sm text-rose-900">
                    <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                    <span>
                      Kode verifikasi{' '}
                      <span className="font-mono font-bold">{verifyResult.searched}</span> tidak
                      ditemukan dalam arsip dokumen cuti BDK Denpasar.
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. STATISTIK COLORFUL TIMBUL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('pegawai')}
            className="btn-timbul text-left bg-white border border-blue-200 border-t-4 border-t-blue-600 border-b-4 border-b-blue-300 rounded-xl p-6"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-blue-800 uppercase tracking-wide">
                Pegawai Terdaftar
              </p>
              <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-sm">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-blue-900 tabular-nums font-display">
              {employees.length}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Bertambah otomatis saat admin tambah pegawai
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateToTrack('')}
            className="btn-timbul text-left bg-white border border-emerald-200 border-t-4 border-t-emerald-600 border-b-4 border-b-emerald-300 rounded-xl p-6"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
                Dokumen Cuti Terbit
              </p>
              <div className="p-2.5 rounded-xl bg-emerald-600 text-white shadow-sm">
                <FileCheck2 className="w-4 h-4" />
              </div>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-emerald-700 tabular-nums font-display">
              {issuedCount}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Surat cuti elektronik bertanda tangan digital
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateToTrack('')}
            className="btn-timbul text-left bg-white border border-amber-200 border-t-4 border-t-amber-500 border-b-4 border-b-amber-300 rounded-xl p-6"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-amber-800 uppercase tracking-wide">
                Sedang Diverifikasi
              </p>
              <div className="p-2.5 rounded-xl bg-amber-500 text-white shadow-sm">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-amber-600 tabular-nums font-display">
              {pendingCount}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Menunggu atasan, kepegawaian, atau pejabat
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateToTrack('')}
            className="btn-timbul text-left bg-white border border-violet-200 border-t-4 border-t-violet-600 border-b-4 border-b-violet-300 rounded-xl p-6"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-violet-800 uppercase tracking-wide">
                Pegawai Cuti Hari Ini
              </p>
              <div className="p-2.5 rounded-xl bg-violet-600 text-white shadow-sm">
                <CalendarCheck2 className="w-4 h-4" />
              </div>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-violet-700 tabular-nums font-display">
              {onLeaveTodayList.length}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Sedang melaksanakan izin cuti resmi
            </p>
          </button>
        </div>
      </section>

      {/* RINGKASAN CUTI HARI INI & CUTI BERSAMA TERDEKAT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Pegawai Sedang Cuti Hari Ini ({onLeaveTodayList.length} Orang)
              </h2>
              <button
                type="button"
                onClick={() => onNavigateToTrack('')}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Lihat Semua Arsip →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {onLeaveTodayList.slice(0, 3).map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenSurat(item)}
                  className={`btn-timbul text-left p-3.5 rounded-xl border border-b-[3px] space-y-1 ${
                    ACTIVE_CARD_THEMES[idx % ACTIVE_CARD_THEMES.length]
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-slate-900">
                    {item.nomorDokumen}
                  </div>
                  <div className="text-xs font-bold text-slate-900 truncate">{item.nama}</div>
                  <div className="text-[11px] text-slate-700">
                    {item.jenisCuti} · s.d. {formatTanggalIndonesia(item.tanggalSelesai)}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 border border-amber-200 rounded-xl p-5 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-amber-800 uppercase tracking-wide">
                Cuti Bersama SKB 3 Menteri 2026
              </p>
              <p className="text-sm font-bold text-slate-900">
                {upcomingCutiBersama.hari}, {upcomingCutiBersama.tanggalLabel}
              </p>
              <p className="text-xs text-slate-700">
                {upcomingCutiBersama.keterangan} — Otomatis berlaku, tidak memotong Cuti Tahunan
                12 hari kerja.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('cuti-bersama')}
              className="self-start text-xs font-bold text-rose-700 hover:underline"
            >
              Lihat 8 Tanggal Cuti Bersama &amp; 17 Libur Nasional →
            </button>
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
