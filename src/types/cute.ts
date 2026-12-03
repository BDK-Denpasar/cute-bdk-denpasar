export type EmployeeStatus = 'PNS' | 'PPPK' | 'CPNS';

export type UserRole = 'admin' | 'pimpinan' | 'pegawai';

export type LeaveType =
  | 'Cuti Tahunan'
  | 'Cuti Besar'
  | 'Cuti Sakit'
  | 'Cuti Melahirkan'
  | 'Cuti Alasan Penting'
  | 'Cuti Bersama'
  | 'Cuti di Luar Tanggungan Negara';

export type CapReason =
  | 'Keluarga Sakit Keras'
  | 'Keluarga Meninggal Dunia'
  | 'Melangsungkan Perkawinan'
  | 'Istri Melahirkan / Operasi Caesar'
  | 'Kebakaran Rumah / Bencana Alam';

export type LeaveDocStatus =
  | 'Menunggu Verifikasi Atasan'
  | 'Menunggu Cek Kepegawaian'
  | 'Menunggu Persetujuan Pejabat'
  | 'Terbit'
  | 'Ditolak';

export type ActiveSection =
  | 'beranda'
  | 'alur'
  | 'lacak'
  | 'karbon'
  | 'cuti-bersama'
  | 'pegawai'
  | 'ketentuan';

export interface Employee {
  id: string;
  nama: string;
  nip: string;
  nik: string;
  jabatan: string;
  unitKerja: string;
  status: EmployeeStatus;
  tmt: string; // YYYY-MM-DD
  noHp: string;
  email: string;
  foto?: string;
  sisaCutiTahunan: number;
  cutiBesarTahunIni: boolean;
}

export interface AttachmentInfo {
  requiredLabel: string;
  fileName: string;
  fileSizeText: string;
}

export interface LeaveRequest {
  id: string;
  nomorDokumen: string;
  kodeVerifikasi: string;
  employeeId: string;
  nama: string;
  nip: string;
  jabatan: string;
  unitKerja: string;
  statusPegawai: EmployeeStatus;
  tmt: string;
  noHp: string;
  alamatCuti: string;
  jenisCuti: LeaveType;
  capReason?: CapReason;
  isHaji?: boolean;
  anakKe?: number;
  tanggalMulai: string; // YYYY-MM-DD
  tanggalSelesai: string; // YYYY-MM-DD
  lamaHari: number;
  alasan: string;
  lampiran?: AttachmentInfo;
  statusDokumen: LeaveDocStatus;
  currentStep: 1 | 2 | 3 | 4 | 5;
  tanggalPengajuan: string; // YYYY-MM-DD
  tanggalTerbit?: string; // YYYY-MM-DD
  pejabatPenyetuju?: string;
  catatanVerifikator?: string;
}

export interface CutiBersamaDate {
  id: string;
  hari: string;
  tanggalLabel: string;
  isoDate: string;
  keterangan: string;
}

export interface LiburNasionalDate {
  tanggalLabel: string;
  isoDate: string;
  keterangan: string;
}
