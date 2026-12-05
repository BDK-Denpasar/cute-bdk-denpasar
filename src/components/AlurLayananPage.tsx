import { ArrowRight, CheckSquare, ClipboardList, FileCheck2, QrCode, UserCheck } from 'lucide-react';

const HEADER_BG_IMAGE = `${import.meta.env.BASE_URL}assets/aistudio/IMG_20261204_075622_8b0d504f.jpg`;

interface AlurLayananPageProps {
  onGoToApply: () => void;
  onGoToTrack: () => void;
}

const STEPS = [
  {
    step: 1,
    title: '1. Pegawai Isi Form',
    actor: 'Pemohon Cuti (PNS / PPPK / CPNS)',
    desc: 'Pegawai mengisi formulir cuti elektronik di portal CUTE BDK Denpasar minimal 7 hari sebelum tanggal mulai cuti (kecuali sakit/alasan mendesak) dan mengunggah lampiran wajib sesuai jenis cuti.',
    icon: ClipboardList,
    badgeBg: 'bg-blue-600',
    accentText: 'text-blue-700',
    cardBorder: 'border-blue-200 hover:border-blue-400',
  },
  {
    step: 2,
    title: '2. Atasan Verifikasi',
    actor: 'Atasan Langsung / Kepala Seksi / Kasubbag',
    desc: 'Atasan langsung memeriksa kelayakan jadwal kerja unit, beban tugas pelayanan/kediklatan, serta kebenaran alasan cuti yang diajukan.',
    icon: UserCheck,
    badgeBg: 'bg-indigo-600',
    accentText: 'text-indigo-700',
    cardBorder: 'border-indigo-200 hover:border-indigo-400',
  },
  {
    step: 3,
    title: '3. Kepegawaian Cek Sisa Cuti',
    actor: 'Admin Kepegawaian BDK Denpasar',
    desc: 'Tim Kepegawaian memverifikasi sisa kuota Cuti Tahunan (maks. 12 hari kerja), masa kerja TMT (1 tahun / 5 tahun), kelengkapan dokumen BKN, serta status Cuti Besar tahun berjalan.',
    icon: CheckSquare,
    badgeBg: 'bg-amber-500',
    accentText: 'text-amber-700',
    cardBorder: 'border-amber-200 hover:border-amber-400',
  },
  {
    step: 4,
    title: '4. Pejabat Setujui',
    actor: 'Kepala BDK Denpasar (Dr. H. Saprillah, M.Si)',
    desc: 'Pejabat yang berwenang memberikan cuti menetapkan persetujuan elektronik atau penolakan disertai catatan resmi.',
    icon: FileCheck2,
    badgeBg: 'bg-violet-600',
    accentText: 'text-violet-700',
    cardBorder: 'border-violet-200 hover:border-violet-400',
  },
  {
    step: 5,
    title: '5. Surat Cuti Terbit + QR Code',
    actor: 'Sistem CUTE BDK Denpasar (Paperless)',
    desc: 'Surat Pemberian Cuti bernomor resmi (ECT-2026-XXXX) terbit secara digital dengan kode QR verifikasi keaslian di sudut dokumen dan memotong sisa cuti secara otomatis.',
    icon: QrCode,
    badgeBg: 'bg-emerald-600',
    accentText: 'text-emerald-700',
    cardBorder: 'border-emerald-200 hover:border-emerald-400',
  },
];

export function AlurLayananPage({ onGoToApply, onGoToTrack }: AlurLayananPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-800 via-indigo-700 to-teal-600 text-white rounded-2xl p-7 sm:p-9 shadow-sm">
        <img
          src={HEADER_BG_IMAGE}
          alt="Gedung Balai Diklat Keagamaan Denpasar"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[center_35%] scale-[1.08] opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B2D6B]/85 via-indigo-800/75 to-teal-700/75"
          aria-hidden="true"
        />
        <div className="relative space-y-2">
          <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
            Standar Operasional Layanan
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Alur Layanan Cuti Elektronik (5 Langkah)
          </h1>
          <p className="text-sm sm:text-base text-sky-50 max-w-3xl leading-relaxed">
            Seluruh proses pengajuan hingga penerbitan surat izin cuti di Balai Diklat Keagamaan
            Denpasar berjalan secara digital tanpa kertas (paperless) dan dapat dipantau secara
            real-time.
          </p>
        </div>
      </div>

      <div className="relative">
        <div
          className="hidden md:block absolute top-11 left-10 right-10 h-1 rounded-full bg-gradient-to-r from-blue-500 via-amber-400 to-emerald-500"
          aria-hidden="true"
        />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className={`bg-white border ${item.cardBorder} rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xs transition-colors`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-11 h-11 rounded-xl ${item.badgeBg} text-white flex items-center justify-center shadow-xs`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`font-mono text-xs font-bold ${item.accentText}`}>
                      0{item.step}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-slate-900">{item.title}</h2>
                  <p className={`text-xs font-semibold ${item.accentText}`}>{item.actor}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500">
                  Tahap 0{item.step} dari 05
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-teal-50 border border-blue-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Siap Mengajukan Cuti atau Memantau Permohonan Anda?
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 mt-1">
            Ingat: Pegawai tidak diperkenankan meninggalkan tugas sebelum Surat Cuti Elektronik
            berstatus Terbit.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onGoToTrack}
            className="btn-timbul px-4 py-2.5 text-xs font-bold text-indigo-800 bg-white border border-indigo-300 border-b-[3px] border-b-indigo-400 hover:bg-indigo-50 rounded-xl"
          >
            Lacak Dokumen
          </button>
          <button
            type="button"
            onClick={onGoToApply}
            className="btn-timbul inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-b from-blue-600 to-teal-600 hover:from-blue-500 hover:to-teal-500 border border-blue-500 border-b-[3px] border-b-teal-900 rounded-xl"
          >
            Isi Form Pengajuan
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
