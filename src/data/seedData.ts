import { Employee, EmployeeStatus, LeaveRequest } from '../types/cute';
import { BDK_UNITS } from './bknRules';

const RAW_STAFF_NAMES: Array<{
  nama: string;
  jabatan: string;
  unitIdx: number;
  status: EmployeeStatus;
  tmt: string;
  sisaCutiTahunan: number;
  cutiBesarTahunIni?: boolean;
}> = [
  { nama: 'Dr. H. Saprillah, M.Si', jabatan: 'Kepala Balai Diklat Keagamaan Denpasar', unitIdx: 0, status: 'PNS', tmt: '2001-03-01', sisaCutiTahunan: 10 },
  { nama: 'I Wayan Suarjaya, S.Ag., M.Pd.H.', jabatan: 'Kepala Subbagian Tata Usaha', unitIdx: 0, status: 'PNS', tmt: '2005-01-01', sisaCutiTahunan: 11 },
  { nama: 'Dr. I Made Adi Wirawan, M.Pd.', jabatan: 'Widyaiswara Ahli Madya', unitIdx: 3, status: 'PNS', tmt: '2006-04-01', sisaCutiTahunan: 8 },
  { nama: 'Ni Luh Putu Ayu Sriasih, S.Kom., M.M.', jabatan: 'Analis SDM Aparatur Ahli Muda', unitIdx: 4, status: 'PNS', tmt: '2014-03-01', sisaCutiTahunan: 12 },
  { nama: 'Ida Bagus Gede Mahendra, S.Pd., M.Ag.', jabatan: 'Kepala Seksi Diklat Tenaga Teknis', unitIdx: 1, status: 'PNS', tmt: '2008-02-01', sisaCutiTahunan: 9 },
  { nama: 'Dra. Ni Ketut Dewi Lestari, M.Si.', jabatan: 'Kepala Seksi Diklat Tenaga Administrasi', unitIdx: 2, status: 'PNS', tmt: '2004-01-01', sisaCutiTahunan: 0, cutiBesarTahunIni: true },
  { nama: 'H. Ahmad Fauzan, S.Pd.I., M.Pd.', jabatan: 'Widyaiswara Ahli Madya', unitIdx: 3, status: 'PNS', tmt: '2009-05-01', sisaCutiTahunan: 10 },
  { nama: 'Gusti Ngurah Putra Pratama, S.E.', jabatan: 'Perencana Ahli Muda', unitIdx: 4, status: 'PNS', tmt: '2016-03-01', sisaCutiTahunan: 12 },
  { nama: 'Ni Putu Eka Wulandari, S.Ak.', jabatan: 'Bendahara Pengeluaran', unitIdx: 0, status: 'PNS', tmt: '2018-04-01', sisaCutiTahunan: 7 },
  { nama: 'I Komang Agus Setiawan, S.Kom.', jabatan: 'Pranata Komputer Ahli Pertama', unitIdx: 0, status: 'PNS', tmt: '2020-12-01', sisaCutiTahunan: 11 },
  { nama: 'Ni Made Ratna Sari, S.Pd.', jabatan: 'Pengembang Teknologi Pembelajaran', unitIdx: 1, status: 'PNS', tmt: '2019-03-01', sisaCutiTahunan: 9 },
  { nama: 'I Gede Surya Dharma, S.H.', jabatan: 'Analis Hukum Ahli Pertama', unitIdx: 0, status: 'PPPK', tmt: '2023-06-01', sisaCutiTahunan: 12 },
  { nama: 'Siti Nurhaliza Rahmawati, S.Sos.', jabatan: 'Arsiparis Terampil', unitIdx: 0, status: 'PPPK', tmt: '2024-02-01', sisaCutiTahunan: 10 },
  { nama: 'I Kadek Arya Wibawa, S.T.', jabatan: 'Pengelola Pengadaan Barang/Jasa', unitIdx: 5, status: 'PNS', tmt: '2017-03-01', sisaCutiTahunan: 12 },
  { nama: 'Ni Wayan Sukmawati, S.I.Pust.', jabatan: 'Pustakawan Ahli Pertama', unitIdx: 1, status: 'PNS', tmt: '2021-02-01', sisaCutiTahunan: 12 },
  { nama: 'Muhammad Ridwan Hakim, S.E.', jabatan: 'Analis Pengelolaan Keuangan APBN', unitIdx: 0, status: 'CPNS', tmt: '2026-04-01', sisaCutiTahunan: 0 },
  { nama: 'Dr. Ni Luh Gede Saraswati, M.Pd.', jabatan: 'Widyaiswara Ahli Utama', unitIdx: 3, status: 'PNS', tmt: '1999-03-01', sisaCutiTahunan: 12 },
  { nama: 'I Nyoman Triana Putra, M.Pd.H.', jabatan: 'Widyaiswara Ahli Madya', unitIdx: 3, status: 'PNS', tmt: '2007-01-01', sisaCutiTahunan: 9 },
  { nama: 'Dewi Anggraini Kusuma, S.Psi.', jabatan: 'Asesor SDM Aparatur Ahli Pertama', unitIdx: 4, status: 'PNS', tmt: '2022-03-01', sisaCutiTahunan: 12 },
  { nama: 'I Putu Hendra Wijaya, A.Md.Kom.', jabatan: 'Pranata Komputer Terampil', unitIdx: 0, status: 'PPPK', tmt: '2023-08-01', sisaCutiTahunan: 11 },
  { nama: 'Luh Putu Kartika Dewi, S.Pd.', jabatan: 'Analis Diklat Tenaga Teknis', unitIdx: 1, status: 'PNS', tmt: '2015-03-01', sisaCutiTahunan: 10 },
  { nama: 'Drs. H. Zainul Arifin, M.Ag.', jabatan: 'Widyaiswara Ahli Madya', unitIdx: 3, status: 'PNS', tmt: '2003-02-01', sisaCutiTahunan: 8 },
  { nama: 'Ni Kadek Ayu Puspita, S.E.', jabatan: 'Penyusun Laporan Keuangan', unitIdx: 0, status: 'PNS', tmt: '2019-04-01', sisaCutiTahunan: 12 },
  { nama: 'I Made Bagus Darmawan, S.Kom.', jabatan: 'Pranata Hubungan Masyarakat', unitIdx: 0, status: 'PPPK', tmt: '2024-03-01', sisaCutiTahunan: 12 },
  { nama: 'Ida Ayu Ketut Chandrawati, M.Pd.', jabatan: 'Widyaiswara Ahli Muda', unitIdx: 3, status: 'PNS', tmt: '2012-03-01', sisaCutiTahunan: 11 },
  { nama: 'Rizky Ramadhan Putra, S.E.', jabatan: 'Analis Kebijakan Ahli Pertama', unitIdx: 2, status: 'CPNS', tmt: '2026-03-01', sisaCutiTahunan: 0 },
  { nama: 'Ni Putu Intan Permata, S.Sos.', jabatan: 'Analis Pengembangan Kompetensi', unitIdx: 2, status: 'PNS', tmt: '2018-03-01', sisaCutiTahunan: 10 },
  { nama: 'I Wayan Gede Suputra, S.Pd.', jabatan: 'Penyelenggara Diklat Ahli Muda', unitIdx: 1, status: 'PNS', tmt: '2013-02-01', sisaCutiTahunan: 9 },
  { nama: 'Fitriani Hidayah, S.Pd.I., M.Pd.', jabatan: 'Widyaiswara Ahli Muda', unitIdx: 3, status: 'PNS', tmt: '2014-04-01', sisaCutiTahunan: 12 },
  { nama: 'Anak Agung Ngurah Rai, S.E.', jabatan: 'Penata Layanan Operasional BMN', unitIdx: 5, status: 'PNS', tmt: '2016-01-01', sisaCutiTahunan: 11 },
];

const BALINESE_SURNAMES_FIRST = [
  'I Wayan', 'I Made', 'I Nyoman', 'I Ketut', 'I Putu', 'I Kadek', 'I Komang', 'I Gede',
  'Ni Luh', 'Ni Made', 'Ni Wayan', 'Ni Ketut', 'Ni Putu', 'Ni Kadek', 'Ida Bagus', 'Ida Ayu',
  'Anak Agung', 'Gusti Ayu', 'Cokorda', 'Desak Putu', 'Ahmad', 'Nurul', 'Budi', 'Siti', 'Rina',
];

const MIDDLE_GIVEN = [
  'Adi', 'Surya', 'Dewi', 'Citra', 'Agung', 'Dharma', 'Mahendra', 'Wulandari', 'Pratama',
  'Lestari', 'Puspita', 'Santoso', 'Hidayat', 'Ayu', 'Nugraha', 'Sari', 'Kusuma', 'Permana',
  'Utama', 'Rahayu', 'Wijaya', 'Setiawan', 'Fajar', 'Kencana', 'Bintang',
];

const LAST_NAMES = [
  'Saputra', 'Wibowo', 'Kartika', 'Astuti', 'Maulana', 'Arifin', 'Suputra', 'Sriasih',
  'Mahardika', 'Pratiwi', 'Sudarsana', 'Yuliani', 'Purnama', 'Gunawan', 'Handayani',
  'Ningsih', 'Kurniawan', 'Wiratama', 'Anggara', 'Sanjaya', 'Suharto', 'Febrianti',
  'Wardani', 'Haryanto', 'Pramesti',
];

const TITLES = [
  'S.Pd.', 'S.Kom.', 'S.E.', 'S.Sos.', 'S.Ag.', 'M.Pd.', 'S.H.', 'A.Md.', 'S.Psi.', 'M.M.',
];

const JABATAN_POOL = [
  'Widyaiswara Ahli Muda',
  'Widyaiswara Ahli Pertama',
  'Analis SDM Aparatur Ahli Pertama',
  'Analis Pengembangan Kompetensi ASN',
  'Pengembang Teknologi Pembelajaran',
  'Pranata Komputer Ahli Pertama',
  'Penyelenggara Diklat Teknis',
  'Penyelenggara Diklat Administrasi',
  'Arsiparis Ahli Pertama',
  'Perencana Ahli Pertama',
  'Pengelola BMN dan Rumah Tangga',
  'Bendahara Penerimaan',
  'Pranata Keuangan APBN Terampil',
  'Pustakawan Terampil',
  'Analis Kebijakan Diklat',
];

function generateNip(index: number, tmt: string): string {
  const birthYear = 1972 + (index % 26);
  const birthMonth = String((index % 12) + 1).padStart(2, '0');
  const birthDay = String(((index * 3) % 28) + 1).padStart(2, '0');
  const tmtYear = tmt.slice(0, 4);
  const tmtMonth = tmt.slice(5, 7);
  const gender = index % 2 === 0 ? '1' : '2';
  const seq = String((index % 90) + 1).padStart(3, '0');
  return `${birthYear}${birthMonth}${birthDay}${tmtYear}${tmtMonth}${gender}${seq}`;
}

function generateNik(index: number): string {
  const birthYear = String(72 + (index % 26)).padStart(2, '0');
  const birthMonth = String((index % 12) + 1).padStart(2, '0');
  const birthDay = String(((index * 3) % 28) + 1).padStart(2, '0');
  const tail = String(1000 + index).slice(-4);
  return `517102${birthDay}${birthMonth}${birthYear}${tail}`;
}

function buildEightyEmployees(): Employee[] {
  const list: Employee[] = [];

  for (let i = 0; i < 80; i++) {
    if (i < RAW_STAFF_NAMES.length) {
      const r = RAW_STAFF_NAMES[i];
      const nip = generateNip(i + 1, r.tmt);
      const slug = r.nama
        .toLowerCase()
        .replace(/[^a-z\s]/g, '')
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .join('.');
      list.push({
        id: `emp-${String(i + 1).padStart(3, '0')}`,
        nama: r.nama,
        nip,
        nik: generateNik(i + 1),
        jabatan: r.jabatan,
        unitKerja: BDK_UNITS[r.unitIdx],
        status: r.status,
        tmt: r.tmt,
        noHp: `081${String(234560000 + i * 719).slice(0, 9)}`,
        email: `${slug || 'pegawai'}.${i + 1}@kemenag.go.id`,
        sisaCutiTahunan: r.sisaCutiTahunan,
        cutiBesarTahunIni: Boolean(r.cutiBesarTahunIni),
      });
    } else {
      const f = BALINESE_SURNAMES_FIRST[i % BALINESE_SURNAMES_FIRST.length];
      const m = MIDDLE_GIVEN[(i * 7) % MIDDLE_GIVEN.length];
      const l = LAST_NAMES[(i * 11) % LAST_NAMES.length];
      const t = TITLES[i % TITLES.length];
      const nama = `${f} ${m} ${l}, ${t}`;

      const status: EmployeeStatus =
        i % 7 === 0 ? 'PPPK' : i === 78 || i === 79 ? 'CPNS' : 'PNS';

      let tmt = '2015-03-01';
      if (status === 'PPPK') {
        tmt = i % 2 === 0 ? '2023-05-01' : '2024-02-01';
      } else if (status === 'CPNS') {
        tmt = '2026-04-01';
      } else {
        const year = 2004 + (i % 19);
        const month = String(((i % 6) + 1)).padStart(2, '0');
        tmt = `${year}-${month}-01`;
      }

      const sisaCutiTahunan =
        status === 'CPNS' ? 0 : i % 19 === 0 ? 0 : 7 + (i % 6);
      const cutiBesarTahunIni = status === 'PNS' && i === 45;

      const nip = generateNip(i + 1, tmt);
      list.push({
        id: `emp-${String(i + 1).padStart(3, '0')}`,
        nama,
        nip,
        nik: generateNik(i + 1),
        jabatan: JABATAN_POOL[i % JABATAN_POOL.length],
        unitKerja: BDK_UNITS[i % BDK_UNITS.length],
        status,
        tmt,
        noHp: `081${String(345670000 + i * 913).slice(0, 9)}`,
        email: `${f.toLowerCase().replace(/\s+/g, '')}.${l.toLowerCase()}${i + 1}@kemenag.go.id`,
        sisaCutiTahunan: cutiBesarTahunIni ? 0 : Math.min(12, sisaCutiTahunan),
        cutiBesarTahunIni,
      });
    }
  }

  return list;
}

export const SEED_EMPLOYEES: Employee[] = buildEightyEmployees();

function buildSeedLeaveRequests(employees: Employee[]): LeaveRequest[] {
  const requests: LeaveRequest[] = [];

  // 1. Flagship sample ECT-2026-0148 (featured in Verifikasi Dokumen placeholder)
  const e1 = employees[3]; // Ni Luh Putu Ayu Sriasih
  requests.push({
    id: 'req-0148',
    nomorDokumen: 'ECT-2026-0148',
    kodeVerifikasi: 'ECT-2026-0148',
    employeeId: e1.id,
    nama: e1.nama,
    nip: e1.nip,
    jabatan: e1.jabatan,
    unitKerja: e1.unitKerja,
    statusPegawai: e1.status,
    tmt: e1.tmt,
    noHp: e1.noHp,
    alamatCuti: 'Jl. Gatot Subroto Timur No. 42, Denpasar Timur, Bali',
    jenisCuti: 'Cuti Tahunan',
    tanggalMulai: '2026-12-02',
    tanggalSelesai: '2026-12-04',
    lamaHari: 3,
    alasan: 'Menghadiri upacara adat keluarga (Pitra Yadnya) di Kabupaten Tabanan.',
    statusDokumen: 'Terbit',
    currentStep: 5,
    tanggalPengajuan: '2026-11-20',
    tanggalTerbit: '2026-11-24',
    pejabatPenyetuju: 'Dr. H. Saprillah, M.Si',
    catatanVerifikator: 'Disetujui sesuai sisa hak cuti tahunan 2026.',
  });

  // 2. Active today #2: ECT-2026-0149
  const e2 = employees[6]; // H. Ahmad Fauzan
  requests.push({
    id: 'req-0149',
    nomorDokumen: 'ECT-2026-0149',
    kodeVerifikasi: 'ECT-2026-0149',
    employeeId: e2.id,
    nama: e2.nama,
    nip: e2.nip,
    jabatan: e2.jabatan,
    unitKerja: e2.unitKerja,
    statusPegawai: e2.status,
    tmt: e2.tmt,
    noHp: e2.noHp,
    alamatCuti: 'Perum Dalung Permai Blok G-14, Badung, Bali',
    jenisCuti: 'Cuti Sakit',
    tanggalMulai: '2026-12-02',
    tanggalSelesai: '2026-12-04',
    lamaHari: 3,
    alasan: 'Pemulihan pasca tindakan medis rawat jalan sesuai anjuran dokter RSUP Prof. Ngoerah.',
    lampiran: {
      requiredLabel: 'Surat Keterangan Dokter',
      fileName: 'surat_dokter_ahmad_fauzan.pdf',
      fileSizeText: '420 KB',
    },
    statusDokumen: 'Terbit',
    currentStep: 5,
    tanggalPengajuan: '2026-12-01',
    tanggalTerbit: '2026-12-01',
    pejabatPenyetuju: 'Dr. H. Saprillah, M.Si',
    catatanVerifikator: 'Surat dokter terverifikasi sah.',
  });

  // 3. Active today #3: ECT-2026-0150
  const e3 = employees[10]; // Ni Made Ratna Sari
  requests.push({
    id: 'req-0150',
    nomorDokumen: 'ECT-2026-0150',
    kodeVerifikasi: 'ECT-2026-0150',
    employeeId: e3.id,
    nama: e3.nama,
    nip: e3.nip,
    jabatan: e3.jabatan,
    unitKerja: e3.unitKerja,
    statusPegawai: e3.status,
    tmt: e3.tmt,
    noHp: e3.noHp,
    alamatCuti: 'Jl. Tukad Yeh Aya No. 118, Panjer, Denpasar Selatan',
    jenisCuti: 'Cuti Melahirkan',
    anakKe: 2,
    tanggalMulai: '2026-11-10',
    tanggalSelesai: '2027-02-09',
    lamaHari: 92,
    alasan: 'Persiapan dan masa nifas kelahiran anak ke-2.',
    lampiran: {
      requiredLabel: 'Surat Keterangan Dokter / Bidan + HPL',
      fileName: 'surat_hpl_ratna_sari.pdf',
      fileSizeText: '512 KB',
    },
    statusDokumen: 'Terbit',
    currentStep: 5,
    tanggalPengajuan: '2026-11-01',
    tanggalTerbit: '2026-11-05',
    pejabatPenyetuju: 'Dr. H. Saprillah, M.Si',
    catatanVerifikator: 'Cuti melahirkan anak ke-2 (3 bulan kalender) disetujui.',
  });

  // Generate historical issued records ECT-2026-0001..0147 so total issued = 150
  const leaveTypesHist = ['Cuti Tahunan', 'Cuti Sakit', 'Cuti Alasan Penting', 'Cuti Tahunan'] as const;
  for (let n = 147; n >= 1; n--) {
    const emp = employees[n % employees.length];
    const docNum = `ECT-2026-${String(n).padStart(4, '0')}`;
    const month = String(((n % 10) + 1)).padStart(2, '0');
    const day = String(((n % 20) + 1)).padStart(2, '0');
    const start = `2026-${month}-${day}`;
    const endDay = String(((n % 20) + 2)).padStart(2, '0');
    const end = `2026-${month}-${endDay}`;
    const jenis = leaveTypesHist[n % leaveTypesHist.length];

    requests.push({
      id: `req-${String(n).padStart(4, '0')}`,
      nomorDokumen: docNum,
      kodeVerifikasi: docNum,
      employeeId: emp.id,
      nama: emp.nama,
      nip: emp.nip,
      jabatan: emp.jabatan,
      unitKerja: emp.unitKerja,
      statusPegawai: emp.status,
      tmt: emp.tmt,
      noHp: emp.noHp,
      alamatCuti: 'Denpasar, Bali',
      jenisCuti: jenis,
      capReason: jenis === 'Cuti Alasan Penting' ? 'Keluarga Sakit Keras' : undefined,
      tanggalMulai: start,
      tanggalSelesai: end,
      lamaHari: 2,
      alasan:
        jenis === 'Cuti Tahunan'
          ? 'Keperluan keluarga terencana.'
          : jenis === 'Cuti Sakit'
          ? 'Istirahat sakit sesuai surat dokter.'
          : 'Mendampingi anggota keluarga yang menjalani perawatan.',
      statusDokumen: 'Terbit',
      currentStep: 5,
      tanggalPengajuan: start,
      tanggalTerbit: start,
      pejabatPenyetuju: 'Dr. H. Saprillah, M.Si',
    });
  }

  // 5 Pending Verification requests (Sedang Diverifikasi = 5)
  const pendingSamples: Array<{
    docNo: string;
    emp: Employee;
    jenis: LeaveRequest['jenisCuti'];
    capReason?: LeaveRequest['capReason'];
    mulai: string;
    selesai: string;
    lama: number;
    statusDok: LeaveRequest['statusDokumen'];
    step: 2 | 3 | 4;
    alasan: string;
    lampiran?: LeaveRequest['lampiran'];
  }> = [
    {
      docNo: 'ECT-2026-0151',
      emp: employees[7],
      jenis: 'Cuti Tahunan',
      mulai: '2026-12-14',
      selesai: '2026-12-16',
      lama: 3,
      statusDok: 'Menunggu Persetujuan Pejabat',
      step: 4,
      alasan: 'Keperluan keluarga di Kabupaten Gianyar.',
    },
    {
      docNo: 'ECT-2026-0152',
      emp: employees[11],
      jenis: 'Cuti Tahunan',
      mulai: '2026-12-17',
      selesai: '2026-12-18',
      lama: 2,
      statusDok: 'Menunggu Cek Kepegawaian',
      step: 3,
      alasan: 'Menghadiri wisuda keluarga di Yogyakarta.',
    },
    {
      docNo: 'ECT-2026-0153',
      emp: employees[14],
      jenis: 'Cuti Alasan Penting',
      capReason: 'Melangsungkan Perkawinan',
      mulai: '2026-12-10',
      selesai: '2026-12-14',
      lama: 3,
      statusDok: 'Menunggu Verifikasi Atasan',
      step: 2,
      alasan: 'Melangsungkan upacara perkawinan di Denpasar.',
      lampiran: {
        requiredLabel: 'Surat Pengantar KUA / Catatan Sipil',
        fileName: 'surat_perkawinan_sukmawati.pdf',
        fileSizeText: '380 KB',
      },
    },
    {
      docNo: 'ECT-2026-0154',
      emp: employees[8],
      jenis: 'Cuti Sakit',
      mulai: '2026-12-07',
      selesai: '2026-12-09',
      lama: 3,
      statusDok: 'Menunggu Cek Kepegawaian',
      step: 3,
      alasan: 'Pemulihan demam berdarah sesuai surat keterangan dokter.',
      lampiran: {
        requiredLabel: 'Surat Keterangan Dokter',
        fileName: 'skd_eka_wulandari.jpg',
        fileSizeText: '615 KB',
      },
    },
    {
      docNo: 'ECT-2026-0155',
      emp: employees[20],
      jenis: 'Cuti Besar',
      mulai: '2026-12-21',
      selesai: '2027-03-20',
      lama: 90,
      statusDok: 'Menunggu Persetujuan Pejabat',
      step: 4,
      alasan: 'Mengambil hak Cuti Besar setelah 11 tahun masa kerja PNS untuk pendampingan orang tua.',
    },
  ];

  pendingSamples.forEach((p, idx) => {
    requests.unshift({
      id: `req-pending-${idx + 1}`,
      nomorDokumen: p.docNo,
      kodeVerifikasi: p.docNo,
      employeeId: p.emp.id,
      nama: p.emp.nama,
      nip: p.emp.nip,
      jabatan: p.emp.jabatan,
      unitKerja: p.emp.unitKerja,
      statusPegawai: p.emp.status,
      tmt: p.emp.tmt,
      noHp: p.emp.noHp,
      alamatCuti: 'Denpasar, Bali',
      jenisCuti: p.jenis,
      capReason: p.capReason,
      tanggalMulai: p.mulai,
      tanggalSelesai: p.selesai,
      lamaHari: p.lama,
      alasan: p.alasan,
      lampiran: p.lampiran,
      statusDokumen: p.statusDok,
      currentStep: p.step,
      tanggalPengajuan: '2026-12-02',
    });
  });

  return requests;
}

export const SEED_LEAVE_REQUESTS: LeaveRequest[] = buildSeedLeaveRequests(SEED_EMPLOYEES);
