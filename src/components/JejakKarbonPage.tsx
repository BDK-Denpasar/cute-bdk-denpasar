import { Droplets, FileText, Leaf, Trees } from 'lucide-react';

const HEADER_BG_IMAGE = `${import.meta.env.BASE_URL}assets/aistudio/IMG_20261204_075622_8b0d504f.jpg`;

interface JejakKarbonPageProps {
  issuedDocsCount: number;
}

export function JejakKarbonPage({ issuedDocsCount }: JejakKarbonPageProps) {
  // Each conventional paper leave dossier averages 4 A4 sheets (form, disposition, verification, final decree)
  const sheetsSaved = issuedDocsCount * 4;
  // Standard paper metrics: ~5g CO2e per sheet, ~10L water per A4 sheet lifecycle, ~8,333 sheets per tree
  const co2KgSaved = ((sheetsSaved * 4.6) / 1000).toFixed(1);
  const waterLitersSaved = (sheetsSaved * 10).toLocaleString('id-ID');
  const treesPreserved = (sheetsSaved / 8333).toFixed(2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="relative overflow-hidden bg-gradient-to-r from-[#064E3B] via-[#0D9488] to-[#0284C7] text-white rounded-2xl p-7 sm:p-8 shadow-sm">
        <img
          src={HEADER_BG_IMAGE}
          alt="Gedung Balai Diklat Keagamaan Denpasar"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[center_35%] scale-[1.08] opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#064E3B]/85 via-[#0D9488]/75 to-[#0284C7]/75"
          aria-hidden="true"
        />
        <div className="relative space-y-2">
          <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
            Inisiatif Paperless Ramah Lingkungan
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Jejak Karbon &amp; Penghematan Kertas (Paperless)
          </h1>
          <p className="text-sm sm:text-base text-emerald-50 max-w-3xl leading-relaxed">
            Transformasi layanan cuti elektronik BDK Denpasar menghilangkan pencetakan formulir,
            lembar disposisi fisik, dan arsip map kertas secara menyeluruh.
          </p>
        </div>
      </div>

      {/* Live Environmental Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 border-t-4 border-t-emerald-600 rounded-xl p-6 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Kertas A4 Dihemat</p>
          <p className="font-display text-3xl font-extrabold text-emerald-900 tabular-nums">
            {sheetsSaved.toLocaleString('id-ID')} Lembar
          </p>
          <p className="text-xs text-slate-600">
            Dari {issuedDocsCount} dokumen cuti elektronik terbit (4 lembar/berkas)
          </p>
        </div>

        <div className="bg-white border border-slate-200 border-t-4 border-t-teal-600 rounded-xl p-6 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
            <Leaf className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Emisi Karbon Dihindari</p>
          <p className="font-display text-3xl font-extrabold text-teal-700 tabular-nums">
            {co2KgSaved} kg CO₂e
          </p>
          <p className="text-xs text-slate-600">
            Pengurangan emisi produksi kertas, tinta, dan kurir dokumen
          </p>
        </div>

        <div className="bg-white border border-slate-200 border-t-4 border-t-sky-600 rounded-xl p-6 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
            <Droplets className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Air Produksi Dihemat</p>
          <p className="font-display text-3xl font-extrabold text-sky-700 tabular-nums">
            {waterLitersSaved} Liter
          </p>
          <p className="text-xs text-slate-600">
            Estimasi penghematan air proses pulp dan pemutihan kertas
          </p>
        </div>

        <div className="bg-white border border-slate-200 border-t-4 border-t-amber-500 rounded-xl p-6 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
            <Trees className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Kontribusi Pohon</p>
          <p className="font-display text-3xl font-extrabold text-amber-700 tabular-nums">
            {treesPreserved} Pohon
          </p>
          <p className="text-xs text-slate-600">
            Bertambah otomatis setiap kali Surat Cuti baru diterbitkan
          </p>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 bg-gradient-to-r from-emerald-50 to-sky-50 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">
            Perbandingan Proses Manual vs Paperless CUTE BDK Denpasar
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold text-slate-600 uppercase bg-slate-50/70">
                <th className="py-3.5 px-6">Aspek Layanan</th>
                <th className="py-3.5 px-6">Sistem Kertas Konvensional</th>
                <th className="py-3.5 px-6">CUTE BDK Denpasar (Paperless)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="hover:bg-emerald-50/25">
                <td className="py-3.5 px-6 font-semibold text-slate-900">Penggunaan Kertas</td>
                <td className="py-3.5 px-6 text-slate-600">4–6 lembar A4 + fotokopi lampiran</td>
                <td className="py-3.5 px-6 text-emerald-700 font-semibold">
                  0 lembar kertas (100% digital PDF &amp; unggah berkas)
                </td>
              </tr>
              <tr className="hover:bg-sky-50/25">
                <td className="py-3.5 px-6 font-semibold text-slate-900">Tanda Tangan &amp; Verifikasi</td>
                <td className="py-3.5 px-6 text-slate-600">Paraf berjenjang fisik antar meja</td>
                <td className="py-3.5 px-6 text-sky-700 font-semibold">
                  Persetujuan elektronik &amp; verifikasi publik kode QR
                </td>
              </tr>
              <tr className="hover:bg-teal-50/25">
                <td className="py-3.5 px-6 font-semibold text-slate-900">Pengarsipan Kepegawaian</td>
                <td className="py-3.5 px-6 text-slate-600">Lemari arsip fisik rawan rusak/hilang</td>
                <td className="py-3.5 px-6 text-teal-700 font-semibold">
                  Arsip digital terstruktur &amp; pelacakan real-time
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
