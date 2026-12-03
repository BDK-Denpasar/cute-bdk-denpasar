import {
  CapReason,
  CutiBersamaDate,
  Employee,
  EmployeeStatus,
  LeaveType,
  LiburNasionalDate,
} from '../types/cute';

export const CUTI_BERSAMA_2026: CutiBersamaDate[] = [
  {
    id: 'cb-1',
    hari: 'Senin',
    tanggalLabel: '16 Februari 2026',
    isoDate: '2026-02-16',
    keterangan: 'Tahun Baru Imlek 2577 Kongzili',
  },
  {
    id: 'cb-2',
    hari: 'Rabu',
    tanggalLabel: '18 Maret 2026',
    isoDate: '2026-03-18',
    keterangan: 'Hari Suci Nyepi (Tahun Baru Saka 1948)',
  },
  {
    id: 'cb-3',
    hari: 'Jumat',
    tanggalLabel: '20 Maret 2026',
    isoDate: '2026-03-20',
    keterangan: 'Hari Raya Idul Fitri 1447 Hijriah',
  },
  {
    id: 'cb-4',
    hari: 'Senin',
    tanggalLabel: '23 Maret 2026',
    isoDate: '2026-03-23',
    keterangan: 'Hari Raya Idul Fitri 1447 Hijriah',
  },
  {
    id: 'cb-5',
    hari: 'Selasa',
    tanggalLabel: '24 Maret 2026',
    isoDate: '2026-03-24',
    keterangan: 'Hari Raya Idul Fitri 1447 Hijriah',
  },
  {
    id: 'cb-6',
    hari: 'Jumat',
    tanggalLabel: '15 Mei 2026',
    isoDate: '2026-05-15',
    keterangan: 'Kenaikan Yesus Kristus',
  },
  {
    id: 'cb-7',
    hari: 'Kamis',
    tanggalLabel: '28 Mei 2026',
    isoDate: '2026-05-28',
    keterangan: 'Hari Raya Idul Adha 1447 Hijriah',
  },
  {
    id: 'cb-8',
    hari: 'Kamis',
    tanggalLabel: '24 Desember 2026',
    isoDate: '2026-12-24',
    keterangan: 'Kelahiran Yesus Kristus (Natal)',
  },
];

export const LIBUR_NASIONAL_2026: LiburNasionalDate[] = [
  { tanggalLabel: '1 Januari 2026', isoDate: '2026-01-01', keterangan: 'Tahun Baru 2026 Masehi' },
  { tanggalLabel: '16 Januari 2026', isoDate: '2026-01-16', keterangan: 'Isra Mikraj Nabi Muhammad SAW' },
  { tanggalLabel: '17 Februari 2026', isoDate: '2026-02-17', keterangan: 'Tahun Baru Imlek 2577 Kongzili' },
  { tanggalLabel: '19 Maret 2026', isoDate: '2026-03-19', keterangan: 'Hari Suci Nyepi (Tahun Baru Saka 1948)' },
  { tanggalLabel: '21 Maret 2026', isoDate: '2026-03-21', keterangan: 'Hari Raya Idul Fitri 1447 Hijriah (Hari Pertama)' },
  { tanggalLabel: '22 Maret 2026', isoDate: '2026-03-22', keterangan: 'Hari Raya Idul Fitri 1447 Hijriah (Hari Kedua)' },
  { tanggalLabel: '3 April 2026', isoDate: '2026-04-03', keterangan: 'Wafat Yesus Kristus' },
  { tanggalLabel: '5 April 2026', isoDate: '2026-04-05', keterangan: 'Kebangkitan Yesus Kristus (Paskah)' },
  { tanggalLabel: '1 Mei 2026', isoDate: '2026-05-01', keterangan: 'Hari Buruh Internasional' },
  { tanggalLabel: '14 Mei 2026', isoDate: '2026-05-14', keterangan: 'Kenaikan Yesus Kristus' },
  { tanggalLabel: '27 Mei 2026', isoDate: '2026-05-27', keterangan: 'Hari Raya Idul Adha 1447 Hijriah' },
  { tanggalLabel: '31 Mei 2026', isoDate: '2026-05-31', keterangan: 'Hari Raya Waisak 2570 BE' },
  { tanggalLabel: '1 Juni 2026', isoDate: '2026-06-01', keterangan: 'Hari Lahir Pancasila' },
  { tanggalLabel: '16 Juni 2026', isoDate: '2026-06-16', keterangan: '1 Muharam Tahun Baru Islam 1448 Hijriah' },
  { tanggalLabel: '17 Agustus 2026', isoDate: '2026-08-17', keterangan: 'Proklamasi Kemerdekaan RI' },
  { tanggalLabel: '25 Agustus 2026', isoDate: '2026-08-25', keterangan: 'Maulid Nabi Muhammad SAW' },
  { tanggalLabel: '25 Desember 2026', isoDate: '2026-12-25', keterangan: 'Kelahiran Yesus Kristus (Natal)' },
];

const ALL_OFFICIAL_OFF_DATES = new Set<string>([
  ...CUTI_BERSAMA_2026.map((d) => d.isoDate),
  ...LIBUR_NASIONAL_2026.map((d) => d.isoDate),
]);

export const ALL_LEAVE_TYPES: LeaveType[] = [
  'Cuti Tahunan',
  'Cuti Besar',
  'Cuti Sakit',
  'Cuti Melahirkan',
  'Cuti Alasan Penting',
  'Cuti Bersama',
  'Cuti di Luar Tanggungan Negara',
];

export const PPPK_LEAVE_TYPES: LeaveType[] = [
  'Cuti Tahunan',
  'Cuti Sakit',
  'Cuti Melahirkan',
  'Cuti Bersama',
];

export const CAP_REASONS: CapReason[] = [
  'Keluarga Sakit Keras',
  'Keluarga Meninggal Dunia',
  'Melangsungkan Perkawinan',
  'Istri Melahirkan / Operasi Caesar',
  'Kebakaran Rumah / Bencana Alam',
];

export const BDK_UNITS: string[] = [
  'Subbagian Tata Usaha',
  'Seksi Diklat Tenaga Teknis Pendidikan dan Keagamaan',
  'Seksi Diklat Tenaga Administrasi',
  'Kelompok Jabatan Fungsional Widyaiswara',
  'Unit Kepegawaian & Perencanaan',
  'Unit Layanan Pengadaan & BMN',
];

export interface TenureResult {
  years: number;
  months: number;
  totalMonths: number;
  label: string;
}

export function calculateTenure(tmtStr: string, refDate = new Date('2026-12-03')): TenureResult {
  if (!tmtStr) {
    return { years: 0, months: 0, totalMonths: 0, label: '0 tahun 0 bulan' };
  }
  const start = new Date(tmtStr);
  if (Number.isNaN(start.getTime())) {
    return { years: 0, months: 0, totalMonths: 0, label: '0 tahun 0 bulan' };
  }
  let years = refDate.getFullYear() - start.getFullYear();
  let months = refDate.getMonth() - start.getMonth();
  if (refDate.getDate() < start.getDate()) {
    months -= 1;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (years < 0) {
    return { years: 0, months: 0, totalMonths: 0, label: '0 tahun 0 bulan' };
  }
  const totalMonths = years * 12 + months;
  return {
    years,
    months,
    totalMonths,
    label: `${years} tahun ${months} bulan`,
  };
}

export function calculateLeaveDuration(
  startStr: string,
  endStr: string,
  leaveType: LeaveType
): number {
  if (!startStr || !endStr) return 0;
  const start = new Date(startStr + 'T00:00:00');
  const end = new Date(endStr + 'T00:00:00');
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
    return 0;
  }

  // Cuti Tahunan & Cuti Alasan Penting count working days (excluding Sat, Sun, and official 2026 holidays/cuti bersama)
  if (leaveType === 'Cuti Tahunan' || leaveType === 'Cuti Alasan Penting' || leaveType === 'Cuti Bersama') {
    let workingDays = 0;
    const cursor = new Date(start);
    while (cursor <= end) {
      const day = cursor.getDay();
      const iso = cursor.toISOString().slice(0, 10);
      if (day !== 0 && day !== 6 && !ALL_OFFICIAL_OFF_DATES.has(iso)) {
        workingDays += 1;
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return workingDays;
  }

  // Cuti Besar, Cuti Sakit, Cuti Melahirkan, CLTN count calendar days
  const diffMs = end.getTime() - start.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
}

export interface LeaveOptionAvailability {
  type: LeaveType;
  visible: boolean;
  allowed: boolean;
  lockReason?: string;
  ruleSummary: string;
}

export function getLeaveOptionsForEmployee(
  status: EmployeeStatus,
  tmt: string,
  sisaCutiTahunan: number,
  cutiBesarTahunIni: boolean
): LeaveOptionAvailability[] {
  const tenure = calculateTenure(tmt);
  const isPPPK = status === 'PPPK';
  const isCPNS = status === 'CPNS';

  const ruleDescriptions: Record<LeaveType, string> = {
    'Cuti Tahunan': 'Maks. 12 hari kerja/tahun · Minimal masa kerja 1 tahun terus-menerus.',
    'Cuti Besar': 'Maks. 3 bulan · Minimal 5 tahun kerja PNS · Menghapus hak Cuti Tahunan di tahun berjalan.',
    'Cuti Sakit': 'Wajib melampirkan Surat Keterangan Dokter resmi.',
    'Cuti Melahirkan': '3 bulan kalender · Berlaku untuk kelahiran anak ke-1 sampai ke-3.',
    'Cuti Alasan Penting': 'Maksimal 1 bulan · Untuk keluarga sakit keras/meninggal, nikah, atau musibah.',
    'Cuti Bersama': 'Otomatis berlaku sesuai SKB 3 Menteri · Tidak mengurangi hak Cuti Tahunan.',
    'Cuti di Luar Tanggungan Negara': 'Maks. 3 tahun (+1 tahun perpanjangan) · Wajib persetujuan Kepala BKN.',
  };

  return ALL_LEAVE_TYPES.map((type) => {
    // PPPK only displays 4 types per Peraturan BKN No. 7 Tahun 2022
    if (isPPPK && !PPPK_LEAVE_TYPES.includes(type)) {
      return {
        type,
        visible: false,
        allowed: false,
        lockReason: 'Tidak tersedia untuk status PPPK (Peraturan BKN No. 7 Tahun 2022)',
        ruleSummary: ruleDescriptions[type],
      };
    }

    if (type === 'Cuti Tahunan') {
      if (isCPNS || tenure.years < 1) {
        return {
          type,
          visible: true,
          allowed: false,
          lockReason: 'Belum Berhak (Masa kerja < 1 tahun)',
          ruleSummary: ruleDescriptions[type],
        };
      }
      if (cutiBesarTahunIni) {
        return {
          type,
          visible: true,
          allowed: false,
          lockReason: 'Terkunci (Telah mengambil Cuti Besar di tahun yang sama)',
          ruleSummary: ruleDescriptions[type],
        };
      }
      if (sisaCutiTahunan <= 0) {
        return {
          type,
          visible: true,
          allowed: false,
          lockReason: 'Kuota Cuti Tahunan (12 hari) tahun ini telah habis',
          ruleSummary: ruleDescriptions[type],
        };
      }
      return {
        type,
        visible: true,
        allowed: true,
        ruleSummary: `${ruleDescriptions[type]} Sisa Anda: ${sisaCutiTahunan} hari kerja.`,
      };
    }

    if (type === 'Cuti Besar') {
      if (isCPNS) {
        return {
          type,
          visible: true,
          allowed: false,
          lockReason: 'Belum Berhak (Khusus PNS masa kerja min. 5 tahun)',
          ruleSummary: ruleDescriptions[type],
        };
      }
      if (tenure.years < 5) {
        return {
          type,
          visible: true,
          allowed: false,
          lockReason: `Belum Berhak (Masa kerja ${tenure.label}, minimal 5 tahun)`,
          ruleSummary: ruleDescriptions[type],
        };
      }
      return { type, visible: true, allowed: true, ruleSummary: ruleDescriptions[type] };
    }

    if (type === 'Cuti di Luar Tanggungan Negara') {
      if (isCPNS || tenure.years < 5) {
        return {
          type,
          visible: true,
          allowed: false,
          lockReason: `Belum Berhak (Minimal PNS 5 tahun kerja terus-menerus)`,
          ruleSummary: ruleDescriptions[type],
        };
      }
      return { type, visible: true, allowed: true, ruleSummary: ruleDescriptions[type] };
    }

    if (type === 'Cuti Bersama') {
      return {
        type,
        visible: true,
        allowed: false,
        lockReason: 'Otomatis berlaku (Tidak perlu diajukan — lihat kalender SKB 3 Menteri)',
        ruleSummary: ruleDescriptions[type],
      };
    }

    return { type, visible: true, allowed: true, ruleSummary: ruleDescriptions[type] };
  });
}

export interface RequiredAttachmentSpec {
  required: boolean;
  label: string;
  description: string;
}

export function getRequiredAttachmentSpec(
  leaveType: LeaveType,
  capReason?: CapReason,
  isHaji?: boolean
): RequiredAttachmentSpec {
  if (leaveType === 'Cuti Sakit') {
    return {
      required: true,
      label: 'Surat Keterangan Dokter',
      description: 'Wajib unggah Surat Keterangan Dokter dari fasilitas kesehatan resmi (PDF/JPG/PNG).',
    };
  }
  if (leaveType === 'Cuti Melahirkan') {
    return {
      required: true,
      label: 'Surat Keterangan Dokter / Bidan + HPL',
      description: 'Wajib unggah surat dokter/bidan yang mencantumkan Hari Perkiraan Lahir (HPL).',
    };
  }
  if (leaveType === 'Cuti Alasan Penting') {
    if (capReason === 'Keluarga Meninggal Dunia') {
      return {
        required: true,
        label: 'Surat Keterangan Kematian',
        description: 'Wajib unggah Surat Keterangan Kematian dari RS/Kelurahan/Desa.',
      };
    }
    if (capReason === 'Keluarga Sakit Keras') {
      return {
        required: true,
        label: 'Surat Keterangan Rawat Inap',
        description: 'Wajib unggah Surat Keterangan Rawat Inap atau rekomendasi dokter RS.',
      };
    }
    if (capReason === 'Kebakaran Rumah / Bencana Alam') {
      return {
        required: true,
        label: 'Surat Keterangan Ketua RT / Kepala Dusun',
        description: 'Wajib unggah Surat Keterangan dari Ketua RT / Kelian Banjar / BPBD setempat.',
      };
    }
    if (capReason === 'Melangsungkan Perkawinan') {
      return {
        required: true,
        label: 'Surat Pengantar KUA / Catatan Sipil',
        description: 'Unggah surat pengantar nikah dari KUA/Dukcapil atau undangan resmi.',
      };
    }
    if (capReason === 'Istri Melahirkan / Operasi Caesar') {
      return {
        required: true,
        label: 'Surat Keterangan RS / Kelahiran',
        description: 'Unggah surat keterangan rawat bersalin / operasi dari rumah sakit.',
      };
    }
  }
  if (leaveType === 'Cuti Besar') {
    if (isHaji) {
      return {
        required: true,
        label: 'Bukti Pelunasan + Jadwal Travel / Kloter Haji',
        description: 'Untuk Cuti Besar Ibadah Haji: wajib melampirkan bukti pelunasan BPIH dan jadwal keberangkatan.',
      };
    }
    return {
      required: false,
      label: 'Dokumen Pendukung Cuti Besar (Opsional)',
      description: 'Lampiran tambahan bila diperlukan untuk pertimbangan atasan langsung.',
    };
  }
  if (leaveType === 'Cuti di Luar Tanggungan Negara') {
    return {
      required: true,
      label: 'Surat Permohonan CLTN & Bukti Alasan Mendesak',
      description: 'Wajib melampirkan dokumen pendukung untuk diteruskan ke Kepala BKN.',
    };
  }
  return {
    required: false,
    label: 'Dokumen Pendukung (Opsional)',
    description: 'Tidak ada lampiran wajib untuk Cuti Tahunan, kecuali diminta atasan langsung.',
  };
}

export function formatTanggalIndonesia(isoDate: string): string {
  if (!isoDate) return '-';
  const date = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function checkSevenDayNoticeWarning(
  startStr: string,
  leaveType: LeaveType,
  todayStr = '2026-12-03'
): string | null {
  if (!startStr) return null;
  if (leaveType === 'Cuti Sakit' || leaveType === 'Cuti Alasan Penting') {
    return null;
  }
  const start = new Date(startStr + 'T00:00:00');
  const today = new Date(todayStr + 'T00:00:00');
  const diffDays = Math.ceil((start.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 7) {
    return `Sesuai ketentuan BDK Denpasar, pengajuan ${leaveType} idealnya dilakukan minimal 7 hari sebelum tanggal mulai cuti (selisih saat ini: ${diffDays} hari).`;
  }
  return null;
}

export function getPegawaiEligibilitySummary(emp: Pick<Employee, 'status' | 'tmt' | 'sisaCutiTahunan' | 'cutiBesarTahunIni'>): string {
  const tenure = calculateTenure(emp.tmt);
  if (emp.status === 'PPPK') {
    return tenure.years < 1
      ? 'PPPK · Cuti Tahunan Belum Berhak (<1 thn) · 4 Jenis Cuti'
      : 'PPPK · 4 Jenis Cuti Terbuka';
  }
  if (emp.status === 'CPNS' || tenure.years < 1) {
    return 'Masa Kerja < 1 Thn · Cuti Tahunan Belum Berhak';
  }
  if (emp.cutiBesarTahunIni) {
    return 'Cuti Besar Aktif · Cuti Tahunan Tahun Ini Terkunci';
  }
  if (tenure.years >= 5) {
    return 'PNS ≥ 5 Thn · Semua 7 Jenis Cuti (Cuti Besar & CLTN Terbuka)';
  }
  return 'PNS 1–4 Thn · Cuti Tahunan Aktif (Cuti Besar/CLTN < 5 Thn)';
}
