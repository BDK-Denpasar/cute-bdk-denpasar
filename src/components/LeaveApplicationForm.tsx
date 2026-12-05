import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  FileUp,
  Lock,
  Send,
} from 'lucide-react';
import {
  BDK_UNITS,
  CAP_REASONS,
  calculateLeaveDuration,
  calculateTenure,
  checkSevenDayNoticeWarning,
  getLeaveOptionsForEmployee,
  getRequiredAttachmentSpec,
} from '../data/bknRules';
import {
  CapReason,
  Employee,
  EmployeeStatus,
  LeaveRequest,
  LeaveType,
  UserRole,
} from '../types/cute';
import { BDK_HEADER_BG_IMAGE } from './PageBanner';

interface LeaveApplicationFormProps {
  employees: Employee[];
  currentRole: UserRole | null;
  currentEmployee: Employee | null;
  onSubmitLeave: (newRequest: LeaveRequest) => void;
  onNavigateToTrack: (docNumber: string) => void;
}

const LEAVE_CARD_THEMES: Record<
  LeaveType,
  {
    selected: string;
    hover: string;
    titleSelected: string;
    checkColor: string;
    dotColor: string;
  }
> = {
  'Cuti Tahunan': {
    selected: 'bg-blue-50/90 border-blue-600 ring-2 ring-blue-500/20 shadow-xs',
    hover: 'bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50/30',
    titleSelected: 'text-blue-900',
    checkColor: 'text-blue-600',
    dotColor: 'bg-blue-600',
  },
  'Cuti Besar': {
    selected: 'bg-violet-50/90 border-violet-600 ring-2 ring-violet-500/20 shadow-xs',
    hover: 'bg-white border-slate-200 hover:border-violet-400 hover:bg-violet-50/30',
    titleSelected: 'text-violet-900',
    checkColor: 'text-violet-600',
    dotColor: 'bg-violet-600',
  },
  'Cuti Sakit': {
    selected: 'bg-rose-50/90 border-rose-600 ring-2 ring-rose-500/20 shadow-xs',
    hover: 'bg-white border-slate-200 hover:border-rose-400 hover:bg-rose-50/30',
    titleSelected: 'text-rose-900',
    checkColor: 'text-rose-600',
    dotColor: 'bg-rose-600',
  },
  'Cuti Melahirkan': {
    selected: 'bg-pink-50/90 border-pink-600 ring-2 ring-pink-500/20 shadow-xs',
    hover: 'bg-white border-slate-200 hover:border-pink-400 hover:bg-pink-50/30',
    titleSelected: 'text-pink-900',
    checkColor: 'text-pink-600',
    dotColor: 'bg-pink-600',
  },
  'Cuti Alasan Penting': {
    selected: 'bg-amber-50/90 border-amber-600 ring-2 ring-amber-500/20 shadow-xs',
    hover: 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50/30',
    titleSelected: 'text-amber-900',
    checkColor: 'text-amber-600',
    dotColor: 'bg-amber-500',
  },
  'Cuti Bersama': {
    selected: 'bg-teal-50/90 border-teal-600 ring-2 ring-teal-500/20 shadow-xs',
    hover: 'bg-white border-slate-200 hover:border-teal-400 hover:bg-teal-50/30',
    titleSelected: 'text-teal-900',
    checkColor: 'text-teal-600',
    dotColor: 'bg-teal-600',
  },
  'Cuti di Luar Tanggungan Negara': {
    selected: 'bg-indigo-50/90 border-indigo-600 ring-2 ring-indigo-500/20 shadow-xs',
    hover: 'bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/30',
    titleSelected: 'text-indigo-900',
    checkColor: 'text-indigo-600',
    dotColor: 'bg-indigo-600',
  },
};

export function LeaveApplicationForm({
  employees,
  currentRole,
  currentEmployee,
  onSubmitLeave,
  onNavigateToTrack,
}: LeaveApplicationFormProps) {
  const defaultEmp = currentEmployee || employees[3] || employees[0];

  const [selectedEmpId, setSelectedEmpId] = useState<string>(defaultEmp?.id || '');
  const [nama, setNama] = useState(defaultEmp?.nama || '');
  const [nip, setNip] = useState(defaultEmp?.nip || '');
  const [jabatan, setJabatan] = useState(defaultEmp?.jabatan || '');
  const [unitKerja, setUnitKerja] = useState(defaultEmp?.unitKerja || BDK_UNITS[0]);
  const [statusPegawai, setStatusPegawai] = useState<EmployeeStatus>(
    defaultEmp?.status || 'PNS'
  );
  const [tmt, setTmt] = useState(defaultEmp?.tmt || '2014-03-01');
  const [noHp, setNoHp] = useState(defaultEmp?.noHp || '');
  const [alamatCuti, setAlamatCuti] = useState('Jl. Gatot Subroto Timur, Denpasar, Bali');
  const [sisaCutiTahunan, setSisaCutiTahunan] = useState<number>(
    defaultEmp?.sisaCutiTahunan ?? 12
  );
  const [cutiBesarTahunIni, setCutiBesarTahunIni] = useState<boolean>(
    defaultEmp?.cutiBesarTahunIni ?? false
  );

  const [jenisCuti, setJenisCuti] = useState<LeaveType>('Cuti Tahunan');
  const [capReason, setCapReason] = useState<CapReason>('Keluarga Sakit Keras');
  const [isHaji, setIsHaji] = useState(false);
  const [anakKe, setAnakKe] = useState(1);
  const [tanggalMulai, setTanggalMulai] = useState('2026-12-14');
  const [tanggalSelesai, setTanggalSelesai] = useState('2026-12-16');
  const [alasan, setAlasan] = useState('');

  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    sizeText: string;
  } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedDoc, setSubmittedDoc] = useState<LeaveRequest | null>(null);

  // Sync when logged-in Pegawai changes
  useEffect(() => {
    if (currentRole === 'pegawai' && currentEmployee) {
      applyEmployeeRecord(currentEmployee);
    }
  }, [currentRole, currentEmployee]);

  const applyEmployeeRecord = (emp: Employee) => {
    setSelectedEmpId(emp.id);
    setNama(emp.nama);
    setNip(emp.nip);
    setJabatan(emp.jabatan);
    setUnitKerja(emp.unitKerja);
    setStatusPegawai(emp.status);
    setTmt(emp.tmt);
    setNoHp(emp.noHp);
    setSisaCutiTahunan(emp.sisaCutiTahunan);
    setCutiBesarTahunIni(emp.cutiBesarTahunIni);
    setFormError(null);
  };

  const handleSelectEmployeeDropdown = (empId: string) => {
    const found = employees.find((e) => e.id === empId);
    if (found) {
      applyEmployeeRecord(found);
    }
  };

  const leaveOptions = useMemo(
    () => getLeaveOptionsForEmployee(statusPegawai, tmt, sisaCutiTahunan, cutiBesarTahunIni),
    [statusPegawai, tmt, sisaCutiTahunan, cutiBesarTahunIni]
  );

  // Ensure selected jenisCuti stays valid when switching status/TMT
  useEffect(() => {
    const currentOpt = leaveOptions.find((o) => o.type === jenisCuti);
    if (!currentOpt || !currentOpt.visible || !currentOpt.allowed) {
      const firstAllowed = leaveOptions.find((o) => o.visible && o.allowed);
      if (firstAllowed) {
        setJenisCuti(firstAllowed.type);
      }
    }
  }, [leaveOptions, jenisCuti]);

  const lamaCutiOtomatis = useMemo(
    () => calculateLeaveDuration(tanggalMulai, tanggalSelesai, jenisCuti),
    [tanggalMulai, tanggalSelesai, jenisCuti]
  );

  const tenureInfo = useMemo(() => calculateTenure(tmt), [tmt]);

  const attachmentSpec = useMemo(
    () => getRequiredAttachmentSpec(jenisCuti, capReason, isHaji),
    [jenisCuti, capReason, isHaji]
  );

  const sevenDayWarning = useMemo(
    () => checkSevenDayNoticeWarning(tanggalMulai, jenisCuti),
    [tanggalMulai, jenisCuti]
  );

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const kb = Math.max(1, Math.round(file.size / 1024));
    const sizeText = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
    setUploadedFile({ name: file.name, sizeText });
    setFormError(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!nama.trim() || !nip.trim() || !jabatan.trim() || !noHp.trim() || !alamatCuti.trim()) {
      setFormError('Lengkapi seluruh identitas pegawai, nomor HP/WA, dan alamat selama cuti.');
      return;
    }

    const activeOpt = leaveOptions.find((o) => o.type === jenisCuti);
    if (!activeOpt || !activeOpt.allowed) {
      setFormError(
        activeOpt?.lockReason || 'Jenis cuti yang dipilih tidak memenuhi syarat peraturan BKN.'
      );
      return;
    }

    if (lamaCutiOtomatis <= 0) {
      setFormError(
        'Tanggal selesai harus sama atau lebih besar dari tanggal mulai (minimal 1 hari kerja).'
      );
      return;
    }

    if (jenisCuti === 'Cuti Tahunan' && lamaCutiOtomatis > sisaCutiTahunan) {
      setFormError(
        `Lama pengajuan (${lamaCutiOtomatis} hari kerja) melebihi sisa Cuti Tahunan Anda (${sisaCutiTahunan} hari kerja).`
      );
      return;
    }

    if (jenisCuti === 'Cuti Melahirkan' && (anakKe < 1 || anakKe > 3)) {
      setFormError('Cuti Melahirkan sesuai aturan BKN hanya berlaku untuk kelahiran anak ke-1 sampai ke-3.');
      return;
    }

    if (!alasan.trim()) {
      setFormError('Isi alasan detail pengajuan cuti.');
      return;
    }

    if (attachmentSpec.required && !uploadedFile) {
      setFormError(`Lampiran wajib belum diunggah: ${attachmentSpec.label}.`);
      return;
    }

    const randomCode = String(Math.floor(156 + Math.random() * 800)).padStart(4, '0');
    const docNum = `ECT-2026-${randomCode}`;

    const newReq: LeaveRequest = {
      id: `req-${Date.now()}`,
      nomorDokumen: docNum,
      kodeVerifikasi: docNum,
      employeeId: selectedEmpId || 'custom',
      nama: nama.trim(),
      nip: nip.trim(),
      jabatan: jabatan.trim(),
      unitKerja,
      statusPegawai,
      tmt,
      noHp: noHp.trim(),
      alamatCuti: alamatCuti.trim(),
      jenisCuti,
      capReason: jenisCuti === 'Cuti Alasan Penting' ? capReason : undefined,
      isHaji: jenisCuti === 'Cuti Besar' ? isHaji : undefined,
      anakKe: jenisCuti === 'Cuti Melahirkan' ? anakKe : undefined,
      tanggalMulai,
      tanggalSelesai,
      lamaHari: lamaCutiOtomatis,
      alasan: alasan.trim(),
      lampiran: uploadedFile
        ? {
            requiredLabel: attachmentSpec.label,
            fileName: uploadedFile.name,
            fileSizeText: uploadedFile.sizeText,
          }
        : undefined,
      statusDokumen: 'Menunggu Verifikasi Atasan',
      currentStep: 2,
      tanggalPengajuan: '2026-12-03',
    };

    onSubmitLeave(newReq);
    setSubmittedDoc(newReq);
    setAlasan('');
    setUploadedFile(null);
  };

  return (
    <section
      id="form-pengajuan-cuti"
      className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
    >
      <div className="relative overflow-hidden px-6 py-6 sm:px-7 sm:py-7 border-b border-blue-900/10 bg-gradient-to-r from-[#0B2D6B] via-[#1363DF] to-[#0D9488] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <img
          src={BDK_HEADER_BG_IMAGE}
          alt="Gedung Balai Diklat Keagamaan Denpasar"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[center_42%] scale-[1.14]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07204D]/86 via-[#0E5699]/60 to-[#0B7C73]/66"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-slate-950/20"
          aria-hidden="true"
        />
        <div className="relative">
          <h2 className="text-xl font-bold text-white drop-shadow-xs">
            Formulir Pengajuan Cuti Elektronik (Sesuai Aturan BKN)
          </h2>
          <p className="text-sm text-cyan-100 mt-1 drop-shadow-xs">
            Hak cuti dan lampiran wajib menyesuaikan secara otomatis berdasarkan status pegawai dan masa kerja.
          </p>
        </div>
        <div className="relative text-xs text-blue-100 font-medium tabular-nums shrink-0 bg-slate-950/35 backdrop-blur-xs border border-white/25 rounded-lg px-3.5 py-2">
          Masa Kerja: <span className="font-bold text-white">{tenureInfo.label}</span>
          {' · '}
          Sisa Cuti Tahunan:{' '}
          <span className="font-bold text-amber-300">
            {cutiBesarTahunIni
              ? 'Terkunci (Cuti Besar)'
              : tenureInfo.years < 1 || statusPegawai === 'CPNS'
              ? 'Belum Berhak'
              : `${sisaCutiTahunan} hari`}
          </span>
        </div>
      </div>

      {submittedDoc && (
        <div className="m-6 p-5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-emerald-950">
                Pengajuan Cuti Berhasil Dikirim ke Alur Verifikasi
              </h3>
              <p className="text-xs text-emerald-800 mt-1">
                Nomor Dokumen:{' '}
                <span className="font-mono font-bold">{submittedDoc.nomorDokumen}</span> · Status:{' '}
                {submittedDoc.statusDokumen}. Pegawai dilarang melaksanakan cuti sebelum surat
                resmi terbit.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToTrack(submittedDoc.nomorDokumen)}
            className="btn-timbul px-4 py-2 text-xs font-bold text-white bg-gradient-to-b from-violet-600 to-purple-700 hover:from-violet-500 hover:to-purple-600 border border-violet-400 border-b-[3px] border-b-purple-950 rounded-lg whitespace-nowrap shrink-0"
          >
            Lacak Dokumen Ini
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
        {/* Quick lookup bar (unless locked to Pegawai login) */}
        {currentRole !== 'pegawai' && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 via-cyan-50/70 to-teal-50 border border-blue-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <label
                htmlFor="quick-emp-select"
                className="block text-xs font-bold text-blue-900 uppercase tracking-wide"
              >
                Pilih Pegawai Terdaftar (Isi Otomatis Data BDK Denpasar)
              </label>
              <p className="text-xs text-teal-900 mt-0.5">
                Pilih dari 80+ pegawai untuk menguji aturan PNS, PPPK, CPNS, atau masa kerja &lt;1 thn / &ge;5 thn.
              </p>
            </div>
            <select
              id="quick-emp-select"
              value={selectedEmpId}
              onChange={(e) => handleSelectEmployeeDropdown(e.target.value)}
              className="md:w-96 px-3.5 py-2.5 text-sm bg-white border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.nama} ({emp.status} · TMT {emp.tmt.slice(0, 4)})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* 1. Identitas Pegawai */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-blue-600 text-white text-xs font-bold inline-flex items-center justify-center">
              1
            </span>
            Identitas & Data Kepegawaian
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nama Lengkap *
              </label>
              <input
                type="text"
                required
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                readOnly={currentRole === 'pegawai'}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 read-only:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">NIP *</label>
              <input
                type="text"
                required
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                readOnly={currentRole === 'pegawai'}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 read-only:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Jabatan *</label>
              <input
                type="text"
                required
                value={jabatan}
                onChange={(e) => setJabatan(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Unit Kerja *
              </label>
              <select
                value={unitKerja}
                onChange={(e) => setUnitKerja(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {BDK_UNITS.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Status Pegawai *
              </label>
              <select
                value={statusPegawai}
                onChange={(e) => setStatusPegawai(e.target.value as EmployeeStatus)}
                disabled={currentRole === 'pegawai'}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-50"
              >
                <option value="PNS">PNS</option>
                <option value="PPPK">PPPK</option>
                <option value="CPNS">CPNS</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                TMT Kerja (Penentu Masa Kerja) *
              </label>
              <input
                type="date"
                required
                value={tmt}
                onChange={(e) => setTmt(e.target.value)}
                readOnly={currentRole === 'pegawai'}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 read-only:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                No. HP / WhatsApp Aktif *
              </label>
              <input
                type="tel"
                required
                value={noHp}
                onChange={(e) => setNoHp(e.target.value)}
                placeholder="0812xxxxxxxx"
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Alamat Lengkap Selama Menjalankan Cuti *
              </label>
              <input
                type="text"
                required
                value={alamatCuti}
                onChange={(e) => setAlamatCuti(e.target.value)}
                placeholder="Masukkan alamat yang dapat dihubungi selama cuti"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
        </div>

        {/* 2. Jenis Cuti sesuai Status BKN */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-violet-600 text-white text-xs font-bold inline-flex items-center justify-center">
                2
              </span>
              Pilihan Jenis Cuti (
              {statusPegawai === 'PPPK'
                ? '4 Jenis Cuti PPPK · Peraturan BKN No. 7/2022'
                : '7 Jenis Cuti PNS · Peraturan BKN No. 24/2017 jo. 7/2021'}
              )
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {leaveOptions
              .filter((opt) => opt.visible)
              .map((opt) => {
                const isSelected = jenisCuti === opt.type && opt.allowed;
                const theme = LEAVE_CARD_THEMES[opt.type];
                return (
                  <button
                    key={opt.type}
                    type="button"
                    disabled={!opt.allowed}
                    onClick={() => {
                      setJenisCuti(opt.type);
                      setUploadedFile(null);
                      setFormError(null);
                    }}
                    className={`btn-timbul text-left p-4 rounded-xl border border-b-[3px] flex flex-col justify-between gap-2 ${
                      !opt.allowed
                        ? 'bg-slate-50 border-slate-200 opacity-75 cursor-not-allowed shadow-none'
                        : isSelected
                        ? theme.selected
                        : theme.hover
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`text-sm font-bold inline-flex items-center gap-2 ${
                          isSelected ? theme.titleSelected : 'text-slate-900'
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            opt.allowed ? theme.dotColor : 'bg-slate-300'
                          }`}
                        />
                        {opt.type}
                      </span>
                      {!opt.allowed ? (
                        <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      ) : isSelected ? (
                        <CheckCircle2 className={`w-4 h-4 ${theme.checkColor} shrink-0 mt-0.5`} />
                      ) : null}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{opt.ruleSummary}</p>
                    {!opt.allowed && opt.lockReason && (
                      <p className="text-xs font-semibold text-amber-700 pt-1">
                        {opt.lockReason}
                      </p>
                    )}
                  </button>
                );
              })}
          </div>

          {/* Conditional Sub-options */}
          {jenisCuti === 'Cuti Alasan Penting' && (
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5">
              <label className="block text-xs font-bold text-amber-950">
                Sub-Pilihan Alasan Cuti Alasan Penting (CAP) *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {CAP_REASONS.map((reason) => (
                  <button
                    key={reason}
                    type="button"
                    onClick={() => {
                      setCapReason(reason);
                      setUploadedFile(null);
                    }}
                    className={`px-3.5 py-2.5 text-xs font-medium rounded-lg border text-left transition-colors ${
                      capReason === reason
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'bg-white text-slate-700 border-amber-200 hover:border-amber-400'
                    }`}
                  >
                    {reason}
                  </button>
                ))}
              </div>
            </div>
          )}

          {jenisCuti === 'Cuti Besar' && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
              <input
                id="is-haji-checkbox"
                type="checkbox"
                checked={isHaji}
                onChange={(e) => {
                  setIsHaji(e.target.checked);
                  setUploadedFile(null);
                }}
                className="mt-0.5 w-4 h-4 text-blue-700 border-slate-300 rounded focus:ring-blue-600"
              />
              <label htmlFor="is-haji-checkbox" className="text-xs text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900 block">
                  Cuti Besar untuk Ibadah Haji / Keagamaan Khusus
                </span>
                Centang jika pengajuan Cuti Besar digunakan untuk menunaikan ibadah haji (wajib
                melampirkan Bukti Pelunasan BPIH + Jadwal Travel/Kloter). Mengambil Cuti Besar akan
                mengunci Cuti Tahunan di tahun berjalan.
              </label>
            </div>
          )}

          {jenisCuti === 'Cuti Melahirkan' && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Kelahiran Anak Ke-Berapa? (Aturan BKN: Anak ke-1 s.d. ke-3)
                </p>
                <p className="text-xs text-slate-600">
                  Untuk persalinan anak ke-4 dan seterusnya, pegawai dapat mengajukan Cuti Besar.
                </p>
              </div>
              <select
                value={anakKe}
                onChange={(e) => setAnakKe(Number(e.target.value))}
                className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value={1}>Anak ke-1</option>
                <option value={2}>Anak ke-2</option>
                <option value={3}>Anak ke-3</option>
              </select>
            </div>
          )}
        </div>

        {/* 3. Jadwal & Alasan */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-teal-600 text-white text-xs font-bold inline-flex items-center justify-center">
              3
            </span>
            Tanggal Pelaksanaan, Alasan & Lampiran Wajib
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Tanggal Mulai *
              </label>
              <input
                type="date"
                required
                value={tanggalMulai}
                onChange={(e) => setTanggalMulai(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Tanggal Selesai *
              </label>
              <input
                type="date"
                required
                value={tanggalSelesai}
                min={tanggalMulai}
                onChange={(e) => setTanggalSelesai(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Lama Cuti Otomatis
              </label>
              <div className="px-3.5 py-2.5 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0A2E5C] tabular-nums">
                  <CalendarDays className="w-4 h-4 text-[#0F4C81]" />
                  {lamaCutiOtomatis}{' '}
                  {jenisCuti === 'Cuti Tahunan' || jenisCuti === 'Cuti Alasan Penting'
                    ? 'Hari Kerja'
                    : 'Hari Kalender'}
                </span>
                {jenisCuti === 'Cuti Tahunan' && lamaCutiOtomatis > 0 && (
                  <span className="text-[11px] font-semibold text-blue-800 tabular-nums">
                    Sisa: {Math.max(0, sisaCutiTahunan - lamaCutiOtomatis)} hr
                  </span>
                )}
              </div>
            </div>
          </div>

          {sevenDayWarning && (
            <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>{sevenDayWarning}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Alasan Detail Pengajuan Cuti *
            </label>
            <textarea
              rows={3}
              required
              value={alasan}
              onChange={(e) => setAlasan(e.target.value)}
              placeholder="Jelaskan keperluan cuti secara jelas untuk pertimbangan atasan langsung..."
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Automatic Attachment Requirement */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Lampiran Dokumen: {attachmentSpec.label}{' '}
                  {attachmentSpec.required ? (
                    <span className="text-rose-700">(Wajib Diunggah)</span>
                  ) : (
                    <span className="text-slate-500">(Opsional)</span>
                  )}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">{attachmentSpec.description}</p>
              </div>
              <label className="btn-timbul inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-violet-900 bg-violet-50 border border-violet-300 border-b-[3px] border-b-violet-500 hover:bg-violet-100 rounded-lg cursor-pointer whitespace-nowrap shrink-0">
                <FileUp className="w-4 h-4 text-violet-700" />
                {uploadedFile ? 'Ganti Berkas' : 'Pilih Berkas (PDF/JPG/PNG)'}
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            {uploadedFile && (
              <div className="px-3.5 py-2 rounded-lg bg-white border border-emerald-200 flex items-center justify-between text-xs">
                <span className="font-medium text-emerald-900 truncate">
                  Berkas terlampir: {uploadedFile.name}
                </span>
                <span className="font-mono text-emerald-700 shrink-0 ml-2">
                  {uploadedFile.sizeText}
                </span>
              </div>
            )}
          </div>
        </div>

        {formError && (
          <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-sm text-rose-900">
            <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
            <span>{formError}</span>
          </div>
        )}

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200">
          <p className="text-xs text-slate-500">
            Dengan menekan Ajukan Cuti, permohonan diteruskan ke Atasan Langsung dan Kepegawaian
            BDK Denpasar.
          </p>
          <button
            type="submit"
            className="btn-timbul inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-gradient-to-b from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 border border-emerald-400 border-b-4 border-b-emerald-950 rounded-xl whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" />
            Ajukan Cuti
          </button>
        </div>
      </form>
    </section>
  );
}
