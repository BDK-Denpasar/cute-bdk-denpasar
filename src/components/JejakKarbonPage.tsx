import { Droplets, FileText, Leaf, Trees } from 'lucide-react';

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
      <div className="space-y-3">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Jejak Karbon & Penghematan Kertas (Paperless)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Transformasi layanan cuti elektronik BDK Denpasar menghilangkan pencetakan formulir,
          lembar disposisi fisik, dan arsip map kertas secara menyeluruh.
        </p>
      </div>

      {/* Live Environmental Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Kertas A4 Dihemat</p>
          <p className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
            {sheetsSaved.toLocaleString('id-ID')} Lembar
          </p>
          <p className="text-xs text-slate-600">
            Dari {issuedDocsCount} dokumen cuti elektronik terbit (4 lembar/berkas)
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Leaf className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Emisi Karbon Dihindari</p>
          <p className="font-display text-3xl font-extrabold text-emerald-700 tabular-nums">
            {co2KgSaved} kg CO₂e
          </p>
          <p className="text-xs text-slate-600">
            Pengurangan emisi produksi kertas, tinta, dan kurir dokumen
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
            <Droplets className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Air Produksi Dihemat</p>
          <p className="font-display text-3xl font-extrabold text-blue-800 tabular-nums">
            {waterLitersSaved} Liter
          </p>
          <p className="text-xs text-slate-600">
            Estimasi penghematan air proses pulp dan pemutihan kertas
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Trees className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Kontribusi Pohon</p>
          <p className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
            {treesPreserved} Pohon
          </p>
          <p className="text-xs text-slate-600">
            Bertambah otomatis setiap kali Surat Cuti baru diterbitkan
          </p>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">
            Perbandingan Proses Manual vs Paperless CUTE BDK Denpasar
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold text-slate-600 uppercase bg-slate-50/50">
                <th className="py-3.5 px-6">Aspek Layanan</th>
                <th className="py-3.5 px-6">Sistem Kertas Konvensional</th>
                <th className="py-3.5 px-6">CUTE BDK Denpasar (Paperless)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-3.5 px-6 font-semibold text-slate-900">Penggunaan Kertas</td>
                <td className="py-3.5 px-6 text-slate-600">4–6 lembar A4 + fotokopi lampiran</td>
                <td className="py-3.5 px-6 text-emerald-700 font-semibold">
                  0 lembar kertas (100% digital PDF & unggah berkas)
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-semibold text-slate-900">Tanda Tangan & Verifikasi</td>
                <td className="py-3.5 px-6 text-slate-600">Paraf berjenjang fisik antar meja</td>
                <td className="py-3.5 px-6 text-blue-800 font-semibold">
                  Persetujuan elektronik & verifikasi publik kode QR
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-6 font-semibold text-slate-900">Pengarsipan Kepegawaian</td>
                <td className="py-3.5 px-6 text-slate-600">Lemari arsip fisik rawan rusak/hilang</td>
                <td className="py-3.5 px-6 text-slate-800">
                  Arsip digital terstruktur & pelacakan real-time
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
