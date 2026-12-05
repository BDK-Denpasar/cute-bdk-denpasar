import { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import {
  Download,
  Edit3,
  FileSpreadsheet,
  Lock,
  Plus,
  Search,
  Trash2,
  Upload,
  UserPlus,
  X,
} from 'lucide-react';
import * as XLSX from 'xlsx';
import {
  BDK_UNITS,
  calculateTenure,
  formatTanggalIndonesia,
  getPegawaiEligibilitySummary,
} from '../data/bknRules';
import { Employee, EmployeeStatus, UserRole } from '../types/cute';
import { BDK_HEADER_BG_IMAGE, PageBanner } from './PageBanner';

interface DataPegawaiPageProps {
  employees: Employee[];
  currentRole: UserRole | null;
  currentEmployee: Employee | null;
  onAddEmployee: (emp: Employee) => void;
  onUpdateEmployee: (emp: Employee) => void;
  onDeleteEmployee: (id: string) => void;
  onBulkImportEmployees: (emps: Employee[], mode: 'append' | 'replace') => void;
  onOpenAuth: () => void;
}

const PAGE_SIZE = 20;

const AVATAR_COLORS = [
  'bg-blue-600 text-white',
  'bg-teal-600 text-white',
  'bg-violet-600 text-white',
  'bg-amber-600 text-white',
  'bg-rose-600 text-white',
  'bg-indigo-600 text-white',
];

export function DataPegawaiPage({
  employees,
  currentRole,
  currentEmployee,
  onAddEmployee,
  onUpdateEmployee,
  onDeleteEmployee,
  onBulkImportEmployees,
  onOpenAuth,
}: DataPegawaiPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'Semua' | EmployeeStatus>('Semua');
  const [filterUnit, setFilterUnit] = useState<string>('Semua');
  const [page, setPage] = useState(1);

  // Add / Edit Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmp, setEditingEmp] = useState<Employee | null>(null);

  const [formNama, setFormNama] = useState('');
  const [formNip, setFormNip] = useState('');
  const [formNik, setFormNik] = useState('');
  const [formJabatan, setFormJabatan] = useState('');
  const [formUnit, setFormUnit] = useState(BDK_UNITS[0]);
  const [formStatus, setFormStatus] = useState<EmployeeStatus>('PNS');
  const [formTmt, setFormTmt] = useState('2020-03-01');
  const [formHp, setFormHp] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formFoto, setFormFoto] = useState<string | undefined>(undefined);
  const [formSisaCuti, setFormSisaCuti] = useState<number>(12);
  const [formCutiBesar, setFormCutiBesar] = useState<boolean>(false);

  // Excel Import Modal
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importTab, setImportTab] = useState<'file' | 'paste'>('file');
  const [importMode, setImportMode] = useState<'append' | 'replace'>('append');
  const [pasteText, setPasteText] = useState('');
  const [parsedImportRows, setParsedImportRows] = useState<Employee[]>([]);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccessMsg, setImportSuccessMsg] = useState<string | null>(null);

  // Confirm delete state (no window.confirm)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [selectedDetailEmp, setSelectedDetailEmp] = useState<Employee | null>(null);

  const isAdmin = currentRole === 'admin';
  const isPegawai = currentRole === 'pegawai';

  const workforceStats = useMemo(() => {
    return {
      total: employees.length,
      pns: employees.filter((e) => e.status === 'PNS').length,
      pppk: employees.filter((e) => e.status === 'PPPK').length,
      cpns: employees.filter((e) => e.status === 'CPNS').length,
      cutiBesar: employees.filter((e) => e.cutiBesarTahunIni).length,
    };
  }, [employees]);

  // Pegawai role only sees their own record per prompt requirement
  const visibleEmployees = useMemo(() => {
    if (isPegawai && currentEmployee) {
      return employees.filter((e) => e.id === currentEmployee.id);
    }
    return employees.filter((emp) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        emp.nama.toLowerCase().includes(q) ||
        emp.nip.toLowerCase().includes(q) ||
        emp.jabatan.toLowerCase().includes(q);
      const matchesStatus = filterStatus === 'Semua' || emp.status === filterStatus;
      const matchesUnit = filterUnit === 'Semua' || emp.unitKerja === filterUnit;
      return matchesSearch && matchesStatus && matchesUnit;
    });
  }, [employees, isPegawai, currentEmployee, searchQuery, filterStatus, filterUnit]);

  const totalPages = Math.max(1, Math.ceil(visibleEmployees.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedEmployees = visibleEmployees.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const openAddModal = () => {
    setEditingEmp(null);
    setFormNama('');
    setFormNip('');
    setFormNik('');
    setFormJabatan('');
    setFormUnit(BDK_UNITS[0]);
    setFormStatus('PNS');
    setFormTmt('2020-03-01');
    setFormHp('');
    setFormEmail('');
    setFormFoto(undefined);
    setFormSisaCuti(12);
    setFormCutiBesar(false);
    setModalOpen(true);
  };

  const openEditModal = (emp: Employee) => {
    setEditingEmp(emp);
    setFormNama(emp.nama);
    setFormNip(emp.nip);
    setFormNik(emp.nik);
    setFormJabatan(emp.jabatan);
    setFormUnit(emp.unitKerja);
    setFormStatus(emp.status);
    setFormTmt(emp.tmt);
    setFormHp(emp.noHp);
    setFormEmail(emp.email);
    setFormFoto(emp.foto);
    setFormSisaCuti(emp.sisaCutiTahunan);
    setFormCutiBesar(emp.cutiBesarTahunIni);
    setModalOpen(true);
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormFoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveEmployee = (e: FormEvent) => {
    e.preventDefault();
    if (!formNama.trim() || !formNip.trim()) return;

    const tenure = calculateTenure(formTmt);
    const computedSisa =
      formStatus === 'CPNS' || tenure.years < 1 || formCutiBesar
        ? 0
        : Math.max(0, Math.min(12, formSisaCuti));

    if (editingEmp) {
      onUpdateEmployee({
        ...editingEmp,
        nama: formNama.trim(),
        nip: formNip.trim(),
        nik: formNik.trim() || editingEmp.nik,
        jabatan: formJabatan.trim() || editingEmp.jabatan,
        unitKerja: formUnit,
        status: formStatus,
        tmt: formTmt,
        noHp: formHp.trim(),
        email: formEmail.trim(),
        foto: formFoto,
        sisaCutiTahunan: computedSisa,
        cutiBesarTahunIni: formCutiBesar,
      });
    } else {
      const newEmp: Employee = {
        id: `emp-${Date.now()}`,
        nama: formNama.trim(),
        nip: formNip.trim(),
        nik: formNik.trim() || '5171020000000001',
        jabatan: formJabatan.trim() || 'Pelaksana',
        unitKerja: formUnit,
        status: formStatus,
        tmt: formTmt,
        noHp: formHp.trim() || '081200000000',
        email: formEmail.trim() || 'pegawai@kemenag.go.id',
        foto: formFoto,
        sisaCutiTahunan: computedSisa,
        cutiBesarTahunIni: formCutiBesar,
      };
      onAddEmployee(newEmp);
    }
    setModalOpen(false);
  };

  const normalizeTmtDate = (rawVal: unknown): string => {
    const str = String(rawVal ?? '').trim();
    if (!str) return '2020-01-01';
    if (/^\d{5}$/.test(str)) {
      const d = XLSX.SSF.parse_date_code(Number(str));
      if (d) {
        return `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
      }
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
    const dmySlash = str.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    if (dmySlash) {
      const [, dd, mm, yyyy] = dmySlash;
      return `${yyyy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`;
    }
    return '2020-01-01';
  };

  const mapRawRowsToEmployees = (rows: Array<Record<string, unknown>>): Employee[] => {
    return rows
      .map((rawRow, idx): Employee | null => {
        const lowerRow: Record<string, unknown> = {};
        Object.entries(rawRow).forEach(([k, v]) => {
          lowerRow[k.trim().toLowerCase()] = v;
        });

        const nama = String(
          lowerRow['nama'] || lowerRow['nama lengkap'] || lowerRow['nama pegawai'] || ''
        ).trim();
        const nip = String(lowerRow['nip'] || '').trim();
        if (!nama || !nip) return null;

        const rawStatus = String(
          lowerRow['status'] || lowerRow['status pegawai'] || lowerRow['status kepegawaian'] || 'PNS'
        )
          .trim()
          .toUpperCase();
        const status: EmployeeStatus =
          rawStatus === 'PPPK' ? 'PPPK' : rawStatus === 'CPNS' ? 'CPNS' : 'PNS';

        const tmt = normalizeTmtDate(
          lowerRow['tmt'] || lowerRow['tmt kerja'] || lowerRow['tmt cpns']
        );
        const tenure = calculateTenure(tmt);
        const rawSisa = Number(lowerRow['sisa cuti'] || lowerRow['sisa cuti tahunan']);
        const sisaCuti =
          status === 'CPNS' || tenure.years < 1
            ? 0
            : Number.isFinite(rawSisa) && lowerRow['sisa cuti'] !== undefined && lowerRow['sisa cuti'] !== ''
            ? Math.max(0, Math.min(12, rawSisa))
            : 12;

        return {
          id: `emp-imp-${Date.now()}-${idx}`,
          nama,
          nip,
          nik: String(
            lowerRow['nik'] || `517102000000${String(idx + 10).padStart(4, '0')}`
          ).trim(),
          jabatan: String(lowerRow['jabatan'] || 'Pelaksana').trim(),
          unitKerja: String(
            lowerRow['unit kerja'] ||
              lowerRow['unit kerja / bidang'] ||
              lowerRow['unit'] ||
              lowerRow['bidang'] ||
              BDK_UNITS[0]
          ).trim(),
          status,
          tmt,
          noHp: String(
            lowerRow['no hp'] || lowerRow['hp'] || lowerRow['no wa'] || lowerRow['wa'] || '081200000000'
          ).trim(),
          email: String(lowerRow['email'] || 'pegawai@kemenag.go.id').trim(),
          sisaCutiTahunan: sisaCuti,
          cutiBesarTahunIni: false,
        };
      })
      .filter((x): x is Employee => x !== null);
  };

  const handleDownloadTemplate = () => {
    const templateRows = [
      {
        Nama: 'I Gusti Ngurah Made Surya, S.Pd.',
        NIP: '199205142020121004',
        Jabatan: 'Widyaiswara Ahli Pertama',
        'Unit Kerja': 'Kelompok Jabatan Fungsional Widyaiswara',
        Status: 'PNS',
        TMT: '2020-12-01',
        NIK: '5171021405920004',
        'No HP': '081238900112',
        Email: 'surya.bdk@kemenag.go.id',
      },
      {
        Nama: 'Ni Kadek Sri Rahayu, S.Kom.',
        NIP: '199608202024212009',
        Jabatan: 'Pranata Komputer Ahli Pertama',
        'Unit Kerja': 'Subbagian Tata Usaha',
        Status: 'PPPK',
        TMT: '2024-03-01',
        NIK: '5171026008960009',
        'No HP': '081337811220',
        Email: 'srirahayu.bdk@kemenag.go.id',
      },
    ];
    const ws = XLSX.utils.json_to_sheet(templateRows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template Pegawai BDK');
    XLSX.writeFile(wb, 'Template_Import_Pegawai_BDK_Denpasar.xlsx');
  };

  const handleExportCurrentEmployees = () => {
    const rows = employees.map((emp) => ({
      Nama: emp.nama,
      NIP: emp.nip,
      Jabatan: emp.jabatan,
      'Unit Kerja': emp.unitKerja,
      Status: emp.status,
      TMT: emp.tmt,
      NIK: emp.nik,
      'No HP': emp.noHp,
      Email: emp.email,
      'Sisa Cuti': emp.sisaCutiTahunan,
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Data Pegawai BDK Denpasar');
    XLSX.writeFile(wb, 'Data_Pegawai_BDK_Denpasar.xlsx');
  };

  const handleExcelFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    setImportSuccessMsg(null);

    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: 'array' });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(firstSheet, {
        defval: '',
      });

      if (!rows.length) {
        setImportError('File Excel kosong. Gunakan template resmi yang disediakan.');
        setParsedImportRows([]);
        return;
      }

      const mapped = mapRawRowsToEmployees(rows);
      if (!mapped.length) {
        setImportError('Tidak ada baris valid dengan kolom Nama dan NIP.');
        setParsedImportRows([]);
        return;
      }

      setParsedImportRows(mapped);
    } catch {
      setImportError('Gagal membaca file Excel. Pastikan format .xlsx, .xls, atau .csv valid.');
      setParsedImportRows([]);
    }
  };

  const handleParsePastedExcel = (raw: string) => {
    setPasteText(raw);
    setImportError(null);
    setImportSuccessMsg(null);
    const lines = raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) {
      setParsedImportRows([]);
      return;
    }

    const splitLines = lines.map((line) =>
      line.includes('\t') ? line.split('\t') : line.split(/[;,]/)
    );

    const firstRowLower = splitLines[0].map((c) => c.trim().toLowerCase());
    const hasHeader =
      firstRowLower.some((c) => c.includes('nama')) &&
      firstRowLower.some((c) => c.includes('nip'));

    const headers = hasHeader
      ? firstRowLower
      : ['nama', 'nip', 'jabatan', 'unit kerja', 'status', 'tmt', 'no hp', 'email'];
    const dataRows = hasHeader ? splitLines.slice(1) : splitLines;

    const objects = dataRows.map((cols) => {
      const obj: Record<string, unknown> = {};
      headers.forEach((h, i) => {
        obj[h] = (cols[i] || '').trim();
      });
      return obj;
    });

    const mapped = mapRawRowsToEmployees(objects);
    if (!mapped.length && lines.length > 0) {
      setImportError(
        'Format tempelan belum terbaca. Pastikan minimal ada kolom Nama dan NIP yang dipisah Tab (salin langsung dari Excel/Google Sheets).'
      );
    }
    setParsedImportRows(mapped);
  };

  const confirmBulkImport = () => {
    if (!parsedImportRows.length) return;
    onBulkImportEmployees(parsedImportRows, importMode);
    setImportSuccessMsg(
      importMode === 'replace'
        ? `Daftar pegawai berhasil diganti dengan ${parsedImportRows.length} data pegawai dari Excel.`
        : `${parsedImportRows.length} pegawai berhasil ditambahkan/diperbarui ke basis data BDK Denpasar.`
    );
    setParsedImportRows([]);
    setPasteText('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Top Heading & Role Bar */}
      <PageBanner
        kicker="Direktori Kepegawaian BDK Denpasar"
        title="Data Pegawai BDK Denpasar"
        description={
          isPegawai
            ? 'Mode Pegawai: Menampilkan data profil kepegawaian dan hak cuti pribadi Anda.'
            : `Total ${employees.length} pegawai terdaftar · Hak cuti dihitung otomatis sesuai masa kerja & status BKN.`
        }
        gradientClass="bg-gradient-to-br from-[#083344] via-[#0F766E] to-[#0891B2]"
        scrimClass="bg-gradient-to-r from-[#072642]/84 via-[#0E5F73]/54 to-[#0284C7]/60"
        kickerClass="text-cyan-200"
        stripeClass="bg-gradient-to-r from-cyan-200 via-teal-300 to-emerald-300"
        actions={
          <>
            {!isPegawai && (
              <>
                <button
                  type="button"
                  onClick={handleDownloadTemplate}
                  className="btn-timbul inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold text-[#0A2E5C] bg-white hover:bg-blue-50 border border-blue-200 border-b-[3px] border-b-blue-400 rounded-xl whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-blue-700" />
                  Template Excel
                </button>
                <button
                  type="button"
                  onClick={handleExportCurrentEmployees}
                  className="btn-timbul inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold text-white bg-gradient-to-b from-violet-600 to-purple-700 hover:from-violet-500 hover:to-purple-600 border border-violet-400 border-b-[3px] border-b-purple-950 rounded-xl whitespace-nowrap"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Ekspor Data (.xlsx)
                </button>
              </>
            )}

            {isAdmin ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setImportError(null);
                    setImportSuccessMsg(null);
                    setParsedImportRows([]);
                    setPasteText('');
                    setImportModalOpen(true);
                  }}
                  className="btn-timbul inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-950 bg-gradient-to-b from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 border border-amber-200 border-b-[3px] border-b-amber-600 rounded-xl whitespace-nowrap"
                >
                  <Upload className="w-4 h-4" />
                  Import Excel / Tempel Data
                </button>
                <button
                  type="button"
                  onClick={openAddModal}
                  className="btn-timbul inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-b from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 border border-emerald-400 border-b-[3px] border-b-emerald-800 rounded-xl whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  Tambah Pegawai Baru
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="btn-timbul inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-950 bg-gradient-to-b from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 border border-amber-200 border-b-[3px] border-b-amber-600 rounded-xl whitespace-nowrap"
              >
                <Lock className="w-3.5 h-3.5" />
                {currentRole === 'pimpinan'
                  ? 'Masuk Admin untuk Import / Tambah Pegawai'
                  : currentRole === 'pegawai'
                  ? 'Mode Pegawai (Data Pribadi) · Ganti Peran'
                  : 'Masuk Admin untuk Import Excel / Tambah Pegawai'}
              </button>
            )}
          </>
        }
      />

      {/* Workforce Composition Strip */}
      {!isPegawai && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="bg-white border border-slate-200 border-t-4 border-t-blue-600 rounded-xl p-4 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">Total Pegawai</p>
            <p className="mt-1 text-2xl font-extrabold text-blue-900 tabular-nums font-display">
              {workforceStats.total}
            </p>
          </div>
          <div className="bg-white border border-slate-200 border-t-4 border-t-indigo-600 rounded-xl p-4 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">PNS</p>
            <p className="mt-1 text-2xl font-extrabold text-indigo-700 tabular-nums font-display">
              {workforceStats.pns}
            </p>
          </div>
          <div className="bg-white border border-slate-200 border-t-4 border-t-teal-600 rounded-xl p-4 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">PPPK</p>
            <p className="mt-1 text-2xl font-extrabold text-teal-700 tabular-nums font-display">
              {workforceStats.pppk}
            </p>
          </div>
          <div className="bg-white border border-slate-200 border-t-4 border-t-amber-500 rounded-xl p-4 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">CPNS (&lt; 1 Thn)</p>
            <p className="mt-1 text-2xl font-extrabold text-amber-600 tabular-nums font-display">
              {workforceStats.cpns}
            </p>
          </div>
          <div className="bg-white border border-slate-200 border-t-4 border-t-violet-600 rounded-xl p-4 shadow-xs col-span-2 sm:col-span-1">
            <p className="text-xs font-semibold text-slate-500">Cuti Besar Aktif</p>
            <p className="mt-1 text-2xl font-extrabold text-violet-700 tabular-nums font-display">
              {workforceStats.cutiBesar}
            </p>
          </div>
        </div>
      )}

      {/* Search & Filters (shown for Admin, Pimpinan, and Directory view) */}
      {!isPegawai && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Cari berdasarkan Nama Pegawai, NIP, atau Jabatan..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => {
              setFilterStatus(e.target.value as 'Semua' | EmployeeStatus);
              setPage(1);
            }}
            className="px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="Semua">Semua Status (PNS/PPPK/CPNS)</option>
            <option value="PNS">PNS</option>
            <option value="PPPK">PPPK</option>
            <option value="CPNS">CPNS</option>
          </select>

          <select
            value={filterUnit}
            onChange={(e) => {
              setFilterUnit(e.target.value);
              setPage(1);
            }}
            className="px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 md:max-w-xs"
          >
            <option value="Semua">Semua Unit Kerja</option>
            {BDK_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Employee Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4">Nama & Aturan BKN</th>
                <th className="py-3.5 px-4">NIP</th>
                <th className="py-3.5 px-4">Jabatan</th>
                <th className="py-3.5 px-4">Unit Kerja</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">TMT Kerja</th>
                <th className="py-3.5 px-4 text-right">Sisa Cuti Tahunan</th>
                {isAdmin && <th className="py-3.5 px-4 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {pagedEmployees.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 8 : 7} className="py-12 text-center text-slate-500">
                    Tidak ada pegawai yang sesuai dengan kata kunci pencarian.
                  </td>
                </tr>
              ) : (
                pagedEmployees.map((emp, rowIndex) => {
                  const tenure = calculateTenure(emp.tmt);
                  const isLockedLess1Yr = emp.status === 'CPNS' || tenure.years < 1;
                  const initials = emp.nama
                    .split(' ')
                    .filter((w) => w.length > 2)
                    .slice(0, 2)
                    .map((w) => w[0]?.toUpperCase() || '')
                    .join('');
                  const avatarColor = AVATAR_COLORS[rowIndex % AVATAR_COLORS.length];

                  return (
                    <tr key={emp.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          {emp.foto ? (
                            <img
                              src={emp.foto}
                              alt={emp.nama}
                              className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
                            />
                          ) : (
                            <div
                              className={`w-9 h-9 rounded-full text-xs font-bold flex items-center justify-center shrink-0 shadow-xs ${avatarColor}`}
                            >
                              {initials || 'PG'}
                            </div>
                          )}
                          <div>
                            <button
                              type="button"
                              onClick={() => setSelectedDetailEmp(emp)}
                              className="font-semibold text-[#0F4C81] hover:underline text-left"
                            >
                              {emp.nama}
                            </button>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {getPegawaiEligibilitySummary(emp)}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-slate-700 whitespace-nowrap">
                        {emp.nip}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 max-w-[200px]">{emp.jabatan}</td>
                      <td className="py-3.5 px-4 text-slate-600 text-xs max-w-[200px]">
                        {emp.unitKerja}
                      </td>
                      <td
                        className={`py-3.5 px-4 whitespace-nowrap text-xs font-bold ${
                          emp.status === 'PNS'
                            ? 'text-indigo-700'
                            : emp.status === 'PPPK'
                            ? 'text-teal-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {emp.status}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-slate-700 whitespace-nowrap">
                        <div>{formatTanggalIndonesia(emp.tmt)}</div>
                        <div className="text-[11px] text-slate-500 font-sans">
                          ({tenure.label})
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        {isLockedLess1Yr ? (
                          <span className="text-xs font-semibold text-amber-700">
                            Belum Berhak
                          </span>
                        ) : emp.cutiBesarTahunIni ? (
                          <span className="text-xs font-semibold text-violet-700">
                            Terkunci (Cuti Besar)
                          </span>
                        ) : (
                          <span className="font-mono font-bold tabular-nums text-emerald-700">
                            {emp.sisaCutiTahunan} hari
                          </span>
                        )}
                      </td>
                      {isAdmin && (
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          {pendingDeleteId === emp.id ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteEmployee(emp.id);
                                  setPendingDeleteId(null);
                                }}
                                className="px-2.5 py-1 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded"
                              >
                                Hapus
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(null)}
                                className="px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditModal(emp)}
                                className="p-2 text-slate-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                                title="Edit Pegawai"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(emp.id)}
                                className="p-2 text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors"
                                title="Hapus Pegawai"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {visibleEmployees.length > PAGE_SIZE && (
          <div className="px-4 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
            <span className="tabular-nums">
              Menampilkan {(safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, visibleEmployees.length)} dari{' '}
              {visibleEmployees.length} pegawai
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-medium disabled:opacity-50 hover:bg-slate-100"
              >
                Sebelumnya
              </button>
              <span className="font-mono tabular-nums px-2">
                Halaman {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-medium disabled:opacity-50 hover:bg-slate-100"
              >
                Berikutnya
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Employee Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-xl shadow-xl w-full max-w-2xl my-6 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-700" />
                <h2 className="text-lg font-bold text-slate-900">
                  {editingEmp ? 'Edit Data Pegawai' : 'Tambah Pegawai Baru'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEmployee} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Lengkap (dengan Gelar) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formNama}
                    onChange={(e) => setFormNama(e.target.value)}
                    placeholder="Contoh: Ni Wayan Ayu Lestari, S.Pd."
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">NIP *</label>
                  <input
                    type="text"
                    required
                    value={formNip}
                    onChange={(e) => setFormNip(e.target.value)}
                    placeholder="18 digit NIP"
                    className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">NIK *</label>
                  <input
                    type="text"
                    required
                    value={formNik}
                    onChange={(e) => setFormNik(e.target.value)}
                    placeholder="16 digit NIK"
                    className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Jabatan *
                  </label>
                  <input
                    type="text"
                    required
                    value={formJabatan}
                    onChange={(e) => setFormJabatan(e.target.value)}
                    placeholder="Contoh: Analis SDM Aparatur"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Unit Kerja / Bidang *
                  </label>
                  <select
                    value={formUnit}
                    onChange={(e) => setFormUnit(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    {BDK_UNITS.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Status Kepegawaian *
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as EmployeeStatus)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="PNS">PNS</option>
                    <option value="PPPK">PPPK</option>
                    <option value="CPNS">CPNS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    TMT Kerja *
                  </label>
                  <input
                    type="date"
                    required
                    value={formTmt}
                    onChange={(e) => setFormTmt(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    No. HP / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formHp}
                    onChange={(e) => setFormHp(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Dinas *
                  </label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="nama@kemenag.go.id"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sisa Cuti Tahunan (Hari)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={12}
                    value={formSisaCuti}
                    onChange={(e) => setFormSisaCuti(Number(e.target.value))}
                    className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Foto Pegawai (Opsional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-slate-300 file:bg-slate-50 file:text-xs file:font-semibold"
                  />
                </div>
              </div>

              {formStatus === 'PNS' && (
                <label className="flex items-center gap-2.5 text-xs text-slate-700 pt-1">
                  <input
                    type="checkbox"
                    checked={formCutiBesar}
                    onChange={(e) => setFormCutiBesar(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-blue-700"
                  />
                  <span>
                    Pegawai telah mengambil Cuti Besar tahun ini (otomatis mengunci Cuti Tahunan)
                  </span>
                </label>
              )}

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
                >
                  {editingEmp ? 'Simpan Perubahan' : 'Simpan Pegawai'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Excel Bulk Import Modal */}
      {importModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-xl shadow-xl w-full max-w-2xl my-6 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-blue-700" />
                <h2 className="text-lg font-bold text-slate-900">
                  Import Massal Data Pegawai (Excel / Tempel Tabel)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setImportModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Template + Export bar */}
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-blue-900 space-y-1">
                  <p className="font-bold">Kolom Template Excel Resmi:</p>
                  <p className="font-mono">Nama · NIP · Jabatan · Unit Kerja · Status · TMT</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleDownloadTemplate}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Template .xlsx
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCurrentEmployees}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-800 bg-white border border-blue-200 hover:bg-blue-100 rounded-lg whitespace-nowrap"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    Ekspor Data Saat Ini
                  </button>
                </div>
              </div>

              {/* Input Method Tabs */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    setImportTab('file');
                    setImportError(null);
                  }}
                  className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors ${
                    importTab === 'file'
                      ? 'bg-white text-blue-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Upload File Excel (.xlsx / .csv)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setImportTab('paste');
                    setImportError(null);
                  }}
                  className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors ${
                    importTab === 'paste'
                      ? 'bg-white text-blue-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tempel Langsung dari Excel / Sheets
                </button>
              </div>

              {importTab === 'file' ? (
                <label className="block border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-6 text-center cursor-pointer transition-colors">
                  <Upload className="w-8 h-8 text-blue-700 mx-auto mb-2" />
                  <span className="block text-sm font-semibold text-slate-900">
                    Pilih file Excel (.xlsx / .xls / .csv) untuk diunggah
                  </span>
                  <span className="block text-xs text-slate-500 mt-1">
                    Mendukung format tanggal YYYY-MM-DD maupun DD/MM/YYYY serta validasi PNS/PPPK/CPNS otomatis.
                  </span>
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={handleExcelFileSelect}
                    className="sr-only"
                  />
                </label>
              ) : (
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">
                    Blok &amp; salin baris dari Microsoft Excel atau Google Sheets lalu tempel di sini:
                  </label>
                  <textarea
                    rows={5}
                    value={pasteText}
                    onChange={(e) => handleParsePastedExcel(e.target.value)}
                    placeholder={`Nama\tNIP\tJabatan\tUnit Kerja\tStatus\tTMT\nI Wayan Contoh, S.Pd.\t199001012019031001\tWidyaiswara\tSubbagian Tata Usaha\tPNS\t2019-03-01`}
                    className="w-full p-3 text-xs font-mono border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              )}

              {/* Import Mode Choice */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <button
                  type="button"
                  onClick={() => setImportMode('append')}
                  className={`p-3 rounded-lg border text-left transition-colors ${
                    importMode === 'append'
                      ? 'border-blue-700 bg-blue-50 text-blue-950'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <div className="font-bold">Tambahkan / Perbarui NIP</div>
                  <div className="text-[11px] opacity-80 mt-0.5">
                    Menambah pegawai baru dan memperbarui NIP yang sama.
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setImportMode('replace')}
                  className={`p-3 rounded-lg border text-left transition-colors ${
                    importMode === 'replace'
                      ? 'border-blue-700 bg-blue-50 text-blue-950'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <div className="font-bold">Ganti Seluruh Data Pegawai</div>
                  <div className="text-[11px] opacity-80 mt-0.5">
                    Mengganti seluruh daftar saat ini dengan data Excel Anda.
                  </div>
                </button>
              </div>

              {importError && (
                <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-900">
                  {importError}
                </div>
              )}

              {importSuccessMsg && (
                <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900">
                  {importSuccessMsg}
                </div>
              )}

              {parsedImportRows.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-800">
                    Pratinjau Data Siap Impor ({parsedImportRows.length} pegawai):
                  </p>
                  <div className="max-h-48 overflow-y-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="p-2">Nama</th>
                          <th className="p-2">NIP</th>
                          <th className="p-2">Status</th>
                          <th className="p-2">TMT</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {parsedImportRows.map((r) => (
                          <tr key={r.id}>
                            <td className="p-2 font-medium">{r.nama}</td>
                            <td className="p-2 font-mono">{r.nip}</td>
                            <td className="p-2">{r.status}</td>
                            <td className="p-2 font-mono">{r.tmt}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setImportModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 rounded-lg"
              >
                Tutup
              </button>
              <button
                type="button"
                disabled={parsedImportRows.length === 0}
                onClick={confirmBulkImport}
                className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 rounded-lg"
              >
                {importMode === 'replace' ? 'Ganti dengan' : 'Impor'}{' '}
                {parsedImportRows.length > 0 ? `(${parsedImportRows.length})` : ''} Pegawai
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Employee Detail Modal */}
      {selectedDetailEmp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
            <div className="relative overflow-hidden px-6 py-5 bg-gradient-to-r from-[#082447] to-[#0F4C81] text-white flex items-center justify-between">
              <img
                src={BDK_HEADER_BG_IMAGE}
                alt="Gedung Balai Diklat Keagamaan Denpasar"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[center_42%] scale-[1.14]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061C3B]/86 via-[#0E4478]/62 to-[#0284C7]/64"
                aria-hidden="true"
              />
              <div className="relative">
                <h2 className="text-base font-bold text-white drop-shadow-xs">
                  {selectedDetailEmp.nama}
                </h2>
                <p className="text-xs text-sky-200 mt-0.5 drop-shadow-xs">
                  {selectedDetailEmp.jabatan}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDetailEmp(null)}
                className="relative p-1.5 text-blue-100 hover:text-white hover:bg-white/15 rounded-lg transition-colors"
                aria-label="Tutup profil pegawai"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block">NIP</span>
                  <span className="font-mono font-semibold text-slate-900">
                    {selectedDetailEmp.nip}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block">NIK</span>
                  <span className="font-mono font-semibold text-slate-900">
                    {selectedDetailEmp.nik}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block">Status &amp; TMT</span>
                  <span className="font-semibold text-slate-900">
                    {selectedDetailEmp.status} · {formatTanggalIndonesia(selectedDetailEmp.tmt)}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block">Sisa Cuti Tahunan</span>
                  <span className="font-bold text-[#0F4C81]">
                    {selectedDetailEmp.cutiBesarTahunIni
                      ? 'Terkunci (Cuti Besar)'
                      : calculateTenure(selectedDetailEmp.tmt).years < 1 ||
                        selectedDetailEmp.status === 'CPNS'
                      ? 'Belum Berhak (<1 Thn)'
                      : `${selectedDetailEmp.sisaCutiTahunan} hari kerja`}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 col-span-2">
                  <span className="text-slate-500 block">Unit Kerja</span>
                  <span className="font-semibold text-slate-900">
                    {selectedDetailEmp.unitKerja}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block">No. HP / WA</span>
                  <span className="font-mono text-slate-900">{selectedDetailEmp.noHp}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block">Email Dinas</span>
                  <span className="text-slate-900 break-all">{selectedDetailEmp.email}</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-950">
                <span className="font-bold block">Status Hak Cuti BKN:</span>
                {getPegawaiEligibilitySummary(selectedDetailEmp)}
              </div>
            </div>
            <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    const emp = selectedDetailEmp;
                    setSelectedDetailEmp(null);
                    openEditModal(emp);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#0F4C81] hover:bg-[#0A3A63] rounded-lg"
                >
                  Edit Data
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedDetailEmp(null)}
                className="px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-200 rounded-lg"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
