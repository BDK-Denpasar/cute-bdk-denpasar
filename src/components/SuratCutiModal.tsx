import { useState } from 'react';
import { Check, Copy, Printer, ShieldCheck, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { formatTanggalIndonesia } from '../data/bknRules';
import { LeaveRequest } from '../types/cute';
import { BdkLogo } from './BdkLogo';

interface SuratCutiModalProps {
  doc: LeaveRequest | null;
  onClose: () => void;
}

export function SuratCutiModal({ doc, onClose }: SuratCutiModalProps) {
  const [copied, setCopied] = useState(false);

  if (!doc) return null;

  const verificationUrl = `${window.location.origin}${window.location.pathname}?verify=${encodeURIComponent(
    doc.nomorDokumen
  )}`;

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(verificationUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="surat-cuti-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl shadow-2xl w-full max-w-3xl my-6 overflow-hidden print-only-letter">
        {/* Modal Controls */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <ShieldCheck className="w-4 h-4 text-[#0F4C81]" />
            <span id="surat-cuti-title">Surat Pemberian Cuti Elektronik · {doc.nomorDokumen}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="btn-timbul inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-amber-950 bg-amber-50 border border-amber-300 border-b-[3px] border-b-amber-500 hover:bg-amber-100 rounded-lg"
            >
              {copied ? (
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
            <button
              type="button"
              onClick={handlePrint}
              className="btn-timbul inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-b from-rose-600 to-pink-700 hover:from-rose-500 hover:to-pink-600 border border-rose-400 border-b-[3px] border-b-rose-950 rounded-lg"
            >
              <Printer className="w-4 h-4" />
              Cetak / Simpan PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-200"
              aria-label="Tutup surat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Official Document Body */}
        <div className="p-6 sm:p-10 text-slate-900 space-y-6 bg-white">
          {/* Kop Surat */}
          <div className="flex items-start justify-between gap-4 pb-5 border-b-2 border-slate-900">
            <div className="flex items-center gap-4">
              <BdkLogo className="w-14 h-14 shrink-0" />
              <div>
                <p className="text-xs font-semibold tracking-wide text-slate-700 uppercase">
                  Kementerian Agama Republik Indonesia
                </p>
                <p className="text-base sm:text-lg font-bold text-slate-900">
                  BALAI PENDIDIKAN DAN PELATIHAN KEAGAMAAN DENPASAR
                </p>
                <p className="text-xs text-slate-600">
                  Jl. Mengwitani - Denpasar, Bali · Layanan Cuti Elektronik (CUTE BDK Denpasar)
                </p>
              </div>
            </div>

            {/* Corner QR Code */}
            <div className="text-center shrink-0 border border-slate-200 p-2 rounded-lg bg-white">
              <QRCodeSVG value={verificationUrl} size={72} level="M" />
              <p className="font-mono text-[10px] text-slate-600 mt-1">{doc.kodeVerifikasi}</p>
            </div>
          </div>

          <div className="text-center space-y-1">
            <h3 className="text-base font-bold uppercase tracking-wide underline">
              SURAT IZIN {doc.jenisCuti.toUpperCase()}
            </h3>
            <p className="font-mono text-sm text-slate-700">Nomor: {doc.nomorDokumen}</p>
          </div>

          <p className="text-sm leading-relaxed text-slate-800">
            Berdasarkan Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara,
            Peraturan Pemerintah Nomor 11 Tahun 2017 jo. PP Nomor 17 Tahun 2020, serta
            Peraturan BKN Nomor 24 Tahun 2017 jo. Nomor 7 Tahun 2021 / Nomor 7 Tahun 2022,
            dengan ini diberikan izin <strong>{doc.jenisCuti}</strong> kepada pegawai:
          </p>

          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-4 py-2.5 bg-slate-50 font-medium text-slate-600 w-44">
                    Nama Lengkap
                  </td>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">{doc.nama}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 bg-slate-50 font-medium text-slate-600">NIP</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-slate-900">{doc.nip}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 bg-slate-50 font-medium text-slate-600">
                    Jabatan / Status
                  </td>
                  <td className="px-4 py-2.5 text-slate-900">
                    {doc.jabatan} ({doc.statusPegawai})
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 bg-slate-50 font-medium text-slate-600">Unit Kerja</td>
                  <td className="px-4 py-2.5 text-slate-900">{doc.unitKerja}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 bg-slate-50 font-medium text-slate-600">Jenis Cuti</td>
                  <td className="px-4 py-2.5 text-slate-900">
                    {doc.jenisCuti}
                    {doc.capReason ? ` (${doc.capReason})` : ''}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 bg-slate-50 font-medium text-slate-600">
                    Tanggal Pelaksanaan
                  </td>
                  <td className="px-4 py-2.5 text-slate-900">
                    {formatTanggalIndonesia(doc.tanggalMulai)} s.d.{' '}
                    {formatTanggalIndonesia(doc.tanggalSelesai)}{' '}
                    <span className="font-semibold tabular-nums">({doc.lamaHari} hari)</span>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 bg-slate-50 font-medium text-slate-600">
                    Alamat Selama Cuti
                  </td>
                  <td className="px-4 py-2.5 text-slate-900">{doc.alamatCuti}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 bg-slate-50 font-medium text-slate-600">Alasan</td>
                  <td className="px-4 py-2.5 text-slate-900">{doc.alasan}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-4">
            <div className="text-xs text-slate-600 space-y-1 max-w-sm">
              <p className="font-semibold text-slate-800">Status Dokumen: {doc.statusDokumen}</p>
              <p>
                Dokumen ini diterbitkan secara elektronik melalui sistem paperless CUTE BDK
                Denpasar. Keaslian dokumen dapat diverifikasi melalui kode{' '}
                <span className="font-mono font-semibold">{doc.kodeVerifikasi}</span>.
              </p>
            </div>

            <div className="text-sm text-slate-800 space-y-1 sm:text-right">
              <p>
                Denpasar, {formatTanggalIndonesia(doc.tanggalTerbit || doc.tanggalPengajuan)}
              </p>
              <p className="font-semibold">Kepala Balai Diklat Keagamaan Denpasar,</p>
              <div className="py-3 text-xs font-mono text-[#0F4C81]">
                [Ditandatangani Secara Elektronik]
              </div>
              <p className="font-bold underline">{doc.pejabatPenyetuju || 'Dr. H. Saprillah, M.Si'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
