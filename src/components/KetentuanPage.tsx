import { AlertTriangle, BookOpen, CheckCircle2, FileText } from 'lucide-react';
import { PageBanner } from './PageBanner';

export function KetentuanPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <PageBanner
        kicker="Regulasi Kepegawaian ASN & BKN"
        title="Ketentuan & Regulasi Cuti Pegawai BDK Denpasar"
        description="Pedoman pelaksanaan cuti aparatur sipil negara di lingkungan Balai Diklat Keagamaan Denpasar mengacu pada peraturan perundang-undangan kepegawaian nasional."
        gradientClass="bg-gradient-to-br from-[#4C0519] via-[#9F1239] to-[#BE185D]"
        scrimClass="bg-gradient-to-r from-[#3F0515]/84 via-[#881337]/56 to-[#BE185D]/60"
        kickerClass="text-rose-200"
        stripeClass="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200"
      />

      {/* Critical Operational Rules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-amber-50 border border-amber-200 border-t-4 border-t-amber-500 rounded-xl p-6 space-y-2.5 shadow-xs">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-base">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            Aturan Batas Waktu Pengajuan Minimal 7 Hari
          </div>
          <p className="text-sm text-amber-950 leading-relaxed">
            Pengajuan cuti terencana (Cuti Tahunan, Cuti Besar, CLTN) wajib diajukan paling lambat{' '}
            <strong>7 (tujuh) hari</strong> sebelum tanggal mulai cuti, kecuali untuk keperluan
            mendesak seperti Cuti Sakit atau Cuti Alasan Penting (keluarga meninggal/sakit
            keras/musibah).
          </p>
        </div>

        <div className="bg-rose-50 border border-rose-200 border-t-4 border-t-rose-500 rounded-xl p-6 space-y-2.5 shadow-xs">
          <div className="flex items-center gap-2 text-rose-900 font-bold text-base">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
            Larangan Cuti Sebelum Surat Resmi Terbit
          </div>
          <p className="text-sm text-rose-950 leading-relaxed">
            Pegawai <strong>tidak diperbolehkan melaksanakan cuti</strong> atau meninggalkan tugas
            kedinasan sebelum Surat Pemberian Cuti Elektronik resmi berstatus{' '}
            <strong>Terbit</strong> dan memiliki kode verifikasi QR.
          </p>
        </div>
      </div>

      {/* Dasar Hukum */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-indigo-700" />
          <h2 className="text-lg font-bold text-slate-900">Dasar Hukum Layanan Cuti</h2>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-700">
          <li className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 border-t-4 border-t-blue-600">
            <span className="font-bold text-blue-950 block">UU No. 20 Tahun 2023</span>
            Tentang Aparatur Sipil Negara (ASN).
          </li>
          <li className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-200 border-t-4 border-t-indigo-600">
            <span className="font-bold text-indigo-950 block">
              PP No. 11 Tahun 2017 jo. PP No. 17 Tahun 2020
            </span>
            Tentang Manajemen Pegawai Negeri Sipil.
          </li>
          <li className="p-4 rounded-xl bg-violet-50/50 border border-violet-200 border-t-4 border-t-violet-600">
            <span className="font-bold text-violet-950 block">
              Peraturan BKN No. 24 Tahun 2017 jo. No. 7 Tahun 2021
            </span>
            Tata Cara Pemberian Cuti Pegawai Negeri Sipil (7 Jenis Cuti PNS).
          </li>
          <li className="p-4 rounded-xl bg-teal-50/50 border border-teal-200 border-t-4 border-t-teal-600">
            <span className="font-bold text-teal-950 block">Peraturan BKN No. 7 Tahun 2022</span>
            Tata Cara Pemberian Cuti Pegawai Pemerintah dengan Perjanjian Kerja (4 Jenis Cuti
            PPPK).
          </li>
        </ul>
      </section>

      {/* Matrix PNS vs PPPK & Lampiran */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-50 to-violet-50 border-b border-slate-200 flex items-center gap-2.5">
          <FileText className="w-5 h-5 text-indigo-700" />
          <h2 className="text-base font-bold text-slate-900">
            Ketentuan 7 Jenis Cuti, Hak PNS vs PPPK &amp; Lampiran Wajib
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold text-slate-600 uppercase bg-slate-50/70">
                <th className="py-3.5 px-5">Jenis Cuti</th>
                <th className="py-3.5 px-5">PNS</th>
                <th className="py-3.5 px-5">PPPK</th>
                <th className="py-3.5 px-5">Syarat Masa Kerja &amp; Batas Waktu</th>
                <th className="py-3.5 px-5">Lampiran Wajib Otomatis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
              <tr className="hover:bg-blue-50/25">
                <td className="py-3.5 px-5 font-bold text-blue-800">1. Cuti Tahunan</td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-slate-700">
                  12 hari kerja/tahun · Minimal kerja 1 tahun terus-menerus (kurang dari 1 tahun:
                  Belum Berhak)
                </td>
                <td className="py-3.5 px-5 text-slate-600">Opsional</td>
              </tr>
              <tr className="hover:bg-violet-50/25">
                <td className="py-3.5 px-5 font-bold text-violet-800">2. Cuti Besar</td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-slate-400">Tidak</td>
                <td className="py-3.5 px-5 text-slate-700">
                  Maks. 3 bulan · Minimal 5 tahun kerja PNS · Menghapus Cuti Tahunan di tahun yang
                  sama
                </td>
                <td className="py-3.5 px-5 text-slate-600">
                  Ibadah Haji: Bukti Pelunasan + Jadwal Travel
                </td>
              </tr>
              <tr className="hover:bg-rose-50/25">
                <td className="py-3.5 px-5 font-bold text-rose-800">3. Cuti Sakit</td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-slate-700">Sesuai rekomendasi medis</td>
                <td className="py-3.5 px-5 text-slate-800 font-medium">Surat Keterangan Dokter</td>
              </tr>
              <tr className="hover:bg-pink-50/25">
                <td className="py-3.5 px-5 font-bold text-pink-800">4. Cuti Melahirkan</td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-slate-700">3 bulan · Anak ke-1 sampai ke-3</td>
                <td className="py-3.5 px-5 text-slate-800 font-medium">
                  Surat Dokter/Bidan + Perkiraan HPL
                </td>
              </tr>
              <tr className="hover:bg-amber-50/25">
                <td className="py-3.5 px-5 font-bold text-amber-800">
                  5. Cuti Alasan Penting (CAP)
                </td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-slate-400">Tidak</td>
                <td className="py-3.5 px-5 text-slate-700">
                  Maks. 1 bulan (keluarga sakit keras/meninggal, perkawinan, istri melahirkan,
                  musibah)
                </td>
                <td className="py-3.5 px-5 text-slate-800 font-medium">
                  Meninggal: Surat Kematian · Sakit Keras: Surat Rawat Inap · Musibah: Surat Ketua
                  RT
                </td>
              </tr>
              <tr className="hover:bg-teal-50/25">
                <td className="py-3.5 px-5 font-bold text-teal-800">6. Cuti Bersama</td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-slate-700">
                  8 hari di tahun 2026 (SKB 3 Menteri) · Otomatis berlaku, tidak potong cuti tahunan
                </td>
                <td className="py-3.5 px-5 text-emerald-700 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Tidak perlu diajukan
                </td>
              </tr>
              <tr className="hover:bg-indigo-50/25">
                <td className="py-3.5 px-5 font-bold text-indigo-800">
                  7. Cuti di Luar Tanggungan Negara (CLTN)
                </td>
                <td className="py-3.5 px-5 text-emerald-700 font-semibold">Ya</td>
                <td className="py-3.5 px-5 text-slate-400">Tidak</td>
                <td className="py-3.5 px-5 text-slate-700">
                  Maks. 3 tahun + 1 tahun perpanjangan · Min. 5 tahun kerja PNS · Persetujuan
                  Kepala BKN
                </td>
                <td className="py-3.5 px-5 text-slate-800 font-medium">
                  Surat Permohonan &amp; Rekomendasi Kepala BDK
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
