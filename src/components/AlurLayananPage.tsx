import { ArrowRight, CheckSquare, ClipboardList, FileCheck2, QrCode, UserCheck } from 'lucide-react';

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
  },
  {
    step: 2,
    title: '2. Atasan Verifikasi',
    actor: 'Atasan Langsung / Kepala Seksi / Kasubbag',
    desc: 'Atasan langsung memeriksa kelayakan jadwal kerja unit, beban tugas pelayanan/kediklatan, serta kebenaran alasan cuti yang diajukan.',
    icon: UserCheck,
  },
  {
    step: 3,
    title: '3. Kepegawaian Cek Sisa Cuti',
    actor: 'Admin Kepegawaian BDK Denpasar',
    desc: 'Tim Kepegawaian memverifikasi sisa kuota Cuti Tahunan (maks. 12 hari kerja), masa kerja TMT (1 tahun / 5 tahun), kelengkapan dokumen BKN, serta status Cuti Besar tahun berjalan.',
    icon: CheckSquare,
  },
  {
    step: 4,
    title: '4. Pejabat Setujui',
    actor: 'Kepala BDK Denpasar / Pejabat Berwenang',
    desc: 'Pejabat yang berwenang memberikan cuti menetapkan persetujuan elektronik atau penolakan disertai catatan resmi.',
    icon: FileCheck2,
  },
  {
    step: 5,
    title: '5. Surat Cuti Terbit + QR Code',
    actor: 'Sistem CUTE BDK Denpasar (Paperless)',
    desc: 'Surat Pemberian Cuti bernomor resmi (ECT-2026-XXXX) terbit secara digital dengan kode QR verifikasi keaslian di sudut dokumen dan memotong sisa cuti secara otomatis.',
    icon: QrCode,
  },
];

export function AlurLayananPage({ onGoToApply, onGoToTrack }: AlurLayananPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="space-y-3">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Alur Layanan Cuti Elektronik (5 Langkah)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Seluruh proses pengajuan hingga penerbitan surat izin cuti di Balai Diklat Keagamaan
          Denpasar berjalan secara digital tanpa kertas (paperless) dan dapat dipantau secara
          real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xs"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-slate-900">{item.title}</h2>
                <p className="text-xs font-semibold text-blue-700">{item.actor}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500">
                Tahap 0{item.step} dari 05
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-blue-950">
            Siap Mengajukan Cuti atau Memantau Permohonan Anda?
          </h3>
          <p className="text-xs sm:text-sm text-blue-900 mt-1">
            Ingat: Pegawai tidak diperkenankan meninggalkan tugas sebelum Surat Cuti Elektronik
            berstatus Terbit.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onGoToTrack}
            className="px-4 py-2.5 text-xs font-semibold text-blue-800 bg-white border border-blue-300 hover:bg-blue-100 rounded-lg transition-colors"
          >
            Lacak Dokumen
          </button>
          <button
            type="button"
            onClick={onGoToApply}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
          >
            Isi Form Pengajuan
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
