import { CalendarCheck2, Info } from 'lucide-react';
import { CUTI_BERSAMA_2026, LIBUR_NASIONAL_2026 } from '../data/bknRules';

export function CutiBersamaPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Cuti Bersama Tahun 2026 — SKB 3 Menteri
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-4xl leading-relaxed">
          Ditetapkan Pemerintah melalui Surat Keputusan Bersama (SKB) 3 Menteri Nomor 1497 Tahun
          2025, Nomor 2 Tahun 2025, dan Nomor 5 Tahun 2025 tentang Hari Libur Nasional dan Cuti
          Bersama Tahun 2026.
        </p>
      </div>

      {/* Key Guarantee Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-3.5">
          <Info className="w-6 h-6 text-blue-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-blue-950">
              Tidak Mengurangi Cuti Tahunan 12 Hari & Berlaku Otomatis
            </h2>
            <p className="text-sm text-blue-900 leading-relaxed">
              Berdasarkan peraturan perundang-undangan kepegawaian (Keppres & Peraturan BKN), Cuti
              Bersama ASN tidak memotong hak Cuti Tahunan 12 hari kerja dan tidak perlu diajukan
              melalui formulir permohonan cuti.
            </p>
          </div>
        </div>

        <div className="bg-white border border-blue-200 rounded-xl px-5 py-4 text-center shrink-0">
          <p className="text-xs font-semibold text-slate-500 uppercase">Total Hari Libur 2026</p>
          <p className="font-display text-2xl font-extrabold text-blue-800 tabular-nums mt-1">
            17 + 8 = 25 Hari
          </p>
          <p className="text-xs text-slate-600">17 Libur Nasional + 8 Cuti Bersama</p>
        </div>
      </div>

      {/* 8 Daftar Tanggal Cuti Bersama */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2.5">
          <CalendarCheck2 className="w-5 h-5 text-blue-700" />
          <h2 className="text-base font-bold text-slate-900">
            Daftar 8 Hari Cuti Bersama Tahun 2026
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold text-slate-600 uppercase bg-slate-50/50">
                <th className="py-3 px-6 w-16">No</th>
                <th className="py-3 px-6">Hari</th>
                <th className="py-3 px-6">Tanggal</th>
                <th className="py-3 px-6">Keterangan Perayaan</th>
                <th className="py-3 px-6">Status Hak Cuti</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {CUTI_BERSAMA_2026.map((item, idx) => (
                <tr key={item.id} className="hover:bg-blue-50/30">
                  <td className="py-3.5 px-6 font-mono tabular-nums text-slate-500">{idx + 1}</td>
                  <td className="py-3.5 px-6 font-semibold text-slate-900">{item.hari}</td>
                  <td className="py-3.5 px-6 font-mono tabular-nums text-blue-800 font-semibold">
                    {item.tanggalLabel}
                  </td>
                  <td className="py-3.5 px-6 text-slate-800">{item.keterangan}</td>
                  <td className="py-3.5 px-6 text-xs text-emerald-700 font-semibold">
                    Otomatis berlaku · Tidak memotong cuti tahunan
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 17 Daftar Hari Libur Nasional */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">
            Daftar 17 Hari Libur Nasional Tahun 2026
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:gap-px bg-slate-200">
          {LIBUR_NASIONAL_2026.map((libur, idx) => (
            <div key={libur.isoDate} className="bg-white p-4 space-y-1">
              <div className="text-xs font-mono font-semibold text-blue-700 tabular-nums">
                {String(idx + 1).padStart(2, '0')}. {libur.tanggalLabel}
              </div>
              <div className="text-sm font-medium text-slate-900">{libur.keterangan}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
