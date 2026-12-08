import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  HelpCircle,
  Printer,
  RotateCcw,
  Search,
  UserCheck,
} from 'lucide-react';
import { Smpn4Logo } from './components/Smpn4Logo';
import {
  CLASS_LIST,
  ClassCode,
  KKM_MINIMUM,
  LookupOutcome,
  REMEDIAL_SCHEDULE,
  RemedialStudent,
  SCHOOL_NAME,
  SUBJECT_NAME,
  checkStudentStatus,
  formatNilaiId,
} from './data/remedialData';
import { downloadStandaloneHtml } from './utils/exportStandaloneHtml';

export default function App() {
  const [selectedClass, setSelectedClass] = useState<ClassCode>('8A');
  const [studentQuery, setStudentQuery] = useState('');
  const [lookupResult, setLookupResult] = useState<LookupOutcome | null>(null);
  const [inputError, setInputError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleClassChange = (kelas: ClassCode) => {
    setSelectedClass(kelas);
    setLookupResult(null);
    setInputError(null);
  };

  const handleCheckSubmit = (e?: React.FormEvent, forceNonRemedial = false) => {
    if (e) e.preventDefault();
    const trimmed = studentQuery.trim();
    if (trimmed.length < 3) {
      setInputError('Masukkan minimal 3 huruf nama lengkap siswa terlebih dahulu.');
      inputRef.current?.focus();
      return;
    }
    setInputError(null);
    const outcome = checkStudentStatus(selectedClass, trimmed, forceNonRemedial);
    setLookupResult(outcome);
  };

  const handleSelectCandidate = (student: RemedialStudent) => {
    setSelectedClass(student.kelas);
    setStudentQuery(student.nama);
    setInputError(null);
    setLookupResult({ type: 'remedial', student });
  };

  const handleReset = () => {
    setStudentQuery('');
    setLookupResult(null);
    setInputError(null);
    inputRef.current?.focus();
  };

  const handlePrintSlip = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones (Brand wordmark — 3 nav links — 1 primary action) */}
      <header className="no-print bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#cek-status"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143A6E] rounded-md"
          >
            <Smpn4Logo className="w-9 h-10 shrink-0" />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#143A6E]">
              {SCHOOL_NAME}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#cek-status"
              className="hover:text-[#143A6E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cek Status
            </a>
            <a
              href="#ketentuan"
              className="hover:text-[#143A6E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ketentuan
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={downloadStandaloneHtml}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#143A6E] rounded-lg hover:bg-[#0F294D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#143A6E]"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Unduh HTML</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        {/* Institutional Hero Header */}
        <section className="no-print border-b border-slate-200 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <Smpn4Logo className="w-16 h-18 sm:w-20 sm:h-22 shrink-0" />
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
                <span>{SCHOOL_NAME}</span>
                <span aria-hidden="true">·</span>
                <span>Mata Pelajaran {SUBJECT_NAME}</span>
                <span aria-hidden="true">·</span>
                <span>Kriteria Remedial: Nilai &lt; {KKM_MINIMUM} (Jadwal: {REMEDIAL_SCHEDULE})</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Cek Status Remedial Siswa
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Jika nilai rapor kurang dari {KKM_MINIMUM}, murid tersebut harus mengikuti remedial pada{' '}
                <strong className="font-semibold text-slate-800">hari {REMEDIAL_SCHEDULE}</strong>. Pilih kelas dan masukkan nama lengkap siswa untuk cek status{' '}
                <strong className="font-semibold text-slate-800">Remedial</strong> atau{' '}
                <strong className="font-semibold text-slate-800">Tidak Remidi</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* Focal Section 1: Lookup Form & Status Result Panel */}
        <section id="cek-status" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column: Input Form */}
            <div className="no-print lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <form onSubmit={(e) => handleCheckSubmit(e, false)} className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Formulir Pemeriksaan</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Data mencakup Kelas 8A, 8B, 8C, 9A, dan 9B · Mata Pelajaran {SUBJECT_NAME}.
                  </p>
                </div>

                {/* Step 1: Class Selector */}
                <div>
                  <span className="block text-sm font-semibold text-slate-800 mb-2.5">
                    1. Pilih Kelas
                  </span>
                  <div className="grid grid-cols-5 gap-2" role="group" aria-label="Pilih Kelas">
                    {CLASS_LIST.map((kelas) => {
                      const active = selectedClass === kelas;
                      return (
                        <button
                          key={kelas}
                          type="button"
                          onClick={() => handleClassChange(kelas)}
                          aria-pressed={active}
                          className={`py-2.5 px-2 rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143A6E] ${
                            active
                              ? 'bg-[#143A6E] text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {kelas}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Student Name Input + Autocomplete */}
                <div className="relative">
                  <label
                    htmlFor="student-name-input"
                    className="block text-sm font-semibold text-slate-800 mb-2"
                  >
                    2. Nama Lengkap Siswa (Kelas {selectedClass})
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      ref={inputRef}
                      id="student-name-input"
                      type="text"
                      value={studentQuery}
                      onChange={(e) => {
                        setStudentQuery(e.target.value);
                        setInputError(null);
                      }}
                      placeholder="Ketik nama lengkap sesuai rapor..."
                      autoComplete="off"
                      className="w-full pl-10 pr-10 py-2.5 text-sm sm:text-base bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#143A6E] focus:ring-2 focus:ring-[#143A6E]/15"
                    />
                    {studentQuery && (
                      <button
                        type="button"
                        onClick={handleReset}
                        aria-label="Hapus nama"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {inputError && (
                    <p className="mt-2 text-xs font-medium text-red-700">{inputError}</p>
                  )}

                  <p className="mt-2 text-xs text-slate-500">
                    Ketik nama lengkap siswa sesuai daftar absensi atau rapor, lalu tekan Cek Status Remedial.
                  </p>
                </div>

                {/* Action Button */}
                <div className="pt-1 flex items-center gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 px-5 bg-[#143A6E] hover:bg-[#0F294D] text-white font-semibold text-sm sm:text-base rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#143A6E]"
                  >
                    Cek Status Remedial
                  </button>
                  {lookupResult && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Right Column: Result Display Card */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between print-only-card">
              <div className="hidden print:flex items-center gap-3 pb-4 mb-5 border-b border-slate-200">
                <Smpn4Logo className="w-10 h-11 shrink-0" />
                <div>
                  <div className="text-base font-bold text-[#143A6E]">{SCHOOL_NAME}</div>
                  <div className="text-xs text-slate-600">
                    Keterangan Status Remedial {SUBJECT_NAME} · Kriteria: Nilai &lt; {KKM_MINIMUM}
                  </div>
                </div>
              </div>
              {!lookupResult && (
                <div className="h-full flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#143A6E]">
                      <span>Ringkasan Kelas {selectedClass}</span>
                      <span aria-hidden="true">·</span>
                      <span>{SUBJECT_NAME}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                      Siap Memeriksa Status Siswa
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                      Masukkan nama siswa pada formulir di samping untuk menampilkan keterangan resmi apakah siswa yang bersangkutan harus mengikuti program remedial atau telah dinyatakan tuntas.
                    </p>
                  </div>

                  {/* Clean horizontal metrics without nested card borders */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200">
                    <div>
                      <div className="text-xs text-slate-500">Kelas Dipilih</div>
                      <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1">
                        {selectedClass}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Batas Ketuntasan</div>
                      <div className="text-2xl font-bold text-[#143A6E] font-mono tabular-nums mt-1">
                        {formatNilaiId(KKM_MINIMUM)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Jadwal Remedial</div>
                      <div className="text-base font-bold text-slate-900 mt-1.5">
                        {REMEDIAL_SCHEDULE}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Outcome 1: REMEDIAL */}
              {lookupResult?.type === 'remedial' && (
                <div className="space-y-6">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-5 flex items-start gap-4">
                    <AlertTriangle className="w-7 h-7 text-red-700 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="text-xs font-bold tracking-wider uppercase text-red-700">
                        Status Penilaian · {SUBJECT_NAME}
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-red-800">
                        REMEDIAL (WAJIB MENGIKUTI REMEDIAL)
                      </div>
                      <p className="text-sm text-red-800/90">
                        Nilai rapor kurang dari {KKM_MINIMUM}. Murid tersebut harus mengikuti remedial yang dilaksanakan pada hari <strong>{REMEDIAL_SCHEDULE}</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <div>
                      <div className="text-xs text-slate-500">Nama Lengkap Siswa</div>
                      <div className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                        {lookupResult.student.nama}
                      </div>
                      <div className="text-sm text-slate-600 mt-1">
                        Kelas {lookupResult.student.kelas} · No. Urut Daftar #{lookupResult.student.no} · {SCHOOL_NAME}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handlePrintSlip}
                      className="no-print inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Cetak Status</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200">
                    <div>
                      <div className="text-xs text-slate-500">Nilai Rapor</div>
                      <div className="text-2xl sm:text-3xl font-bold text-red-700 font-mono tabular-nums mt-1">
                        {formatNilaiId(lookupResult.student.nilaiRapor)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Kriteria Tuntas</div>
                      <div className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono tabular-nums mt-1">
                        {formatNilaiId(KKM_MINIMUM)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Selisih Nilai</div>
                      <div className="text-2xl sm:text-3xl font-bold text-red-700 font-mono tabular-nums mt-1">
                        -{formatNilaiId(KKM_MINIMUM - lookupResult.student.nilaiRapor)}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-1.5 text-xs sm:text-sm text-slate-600">
                    <div>
                      <strong className="text-slate-900">Jadwal Remedial:</strong> Hari <strong className="text-red-700">{REMEDIAL_SCHEDULE}</strong>
                    </div>
                    <div>
                      <strong className="text-slate-800">Tindak Lanjut:</strong> Murid wajib hadir/mengikuti pelaksanaan remedial pada hari {REMEDIAL_SCHEDULE} dan menghubungi guru mata pelajaran {SUBJECT_NAME} {SCHOOL_NAME}.
                    </div>
                  </div>
                </div>
              )}

              {/* Outcome 2: TIDAK REMIDI */}
              {lookupResult?.type === 'not-remedial' && (
                <div className="space-y-6">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-5 flex items-start gap-4">
                    <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="text-xs font-bold tracking-wider uppercase text-emerald-700">
                        Status Penilaian · {SUBJECT_NAME}
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-emerald-800">
                        TIDAK REMIDI (TUNTAS)
                      </div>
                      <p className="text-sm text-emerald-900/90">
                        Nama siswa tidak tercantum dalam daftar remedial Kelas {lookupResult.kelas}. Nilai rapor telah memenuhi kriteria ketuntasan (&ge; {KKM_MINIMUM}).
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <div>
                      <div className="text-xs text-slate-500">Nama Siswa Diperiksa</div>
                      <div className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                        {lookupResult.queryName}
                      </div>
                      <div className="text-sm text-slate-600 mt-1">
                        Kelas {lookupResult.kelas} · {SUBJECT_NAME} · {SCHOOL_NAME}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handlePrintSlip}
                      className="no-print inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Cetak Status</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-200">
                    <div>
                      <div className="text-xs text-slate-500">Keterangan Nilai</div>
                      <div className="text-lg sm:text-xl font-bold text-emerald-700 font-mono tabular-nums mt-1">
                        &ge; {formatNilaiId(KKM_MINIMUM)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Status Remedial</div>
                      <div className="text-lg sm:text-xl font-bold text-emerald-700 mt-1">
                        Bebas Remedial
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
                    <strong className="text-slate-800">Catatan Verifikasi:</strong> Pastikan ejaan nama lengkap dan kelas yang dipilih sudah sesuai dengan daftar absensi kelas.
                  </div>
                </div>
              )}

              {/* Outcome 3: CANDIDATE CONFIRMATION (Partial/Fuzzy Match Guard) */}
              {lookupResult?.type === 'candidates' && (
                <div className="space-y-5">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 flex items-start gap-4">
                    <HelpCircle className="w-7 h-7 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="text-xs font-bold tracking-wider uppercase text-amber-800">
                        Konfirmasi Nama Siswa · Kelas {lookupResult.kelas}
                      </div>
                      <div className="text-xl font-bold text-amber-950">
                        Ditemukan Nama Mendekati di Daftar Remedial
                      </div>
                      <p className="text-sm text-amber-900">
                        Pencarian <strong className="font-semibold">"{lookupResult.queryName}"</strong> mirip dengan nama berikut di Kelas {lookupResult.kelas}. Silakan pilih jika nama tersebut adalah siswa yang dicari:
                      </p>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                    {lookupResult.candidates.slice(0, 3).map((cand) => (
                      <button
                        key={`${cand.kelas}-${cand.no}`}
                        type="button"
                        onClick={() => handleSelectCandidate(cand)}
                        className="w-full text-left px-4 py-3 bg-white hover:bg-slate-50 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <UserCheck className="w-4 h-4 text-[#143A6E] shrink-0" />
                          <span className="text-sm font-semibold text-slate-900 truncate">
                            {cand.nama}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#143A6E] whitespace-nowrap shrink-0">
                          Periksa Nama Ini
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => handleCheckSubmit(undefined, true)}
                      className="text-sm font-semibold text-[#143A6E] hover:underline cursor-pointer"
                    >
                      Bukan nama di atas — Tampilkan "{lookupResult.queryName}" sebagai Tidak Remidi
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Section 2: Rules & Guide */}
        <section id="ketentuan" className="no-print scroll-mt-24 pt-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">01. Kriteria & Jadwal Remedial</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Jika nilai rapor kurang dari <strong className="text-slate-900">{KKM_MINIMUM}</strong>, artinya murid tersebut harus mengikuti remedial yang dilaksanakan pada hari <strong className="text-slate-900">{REMEDIAL_SCHEDULE}</strong>. Murid dengan nilai &ge; {KKM_MINIMUM} dinyatakan Tidak Remidi.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">02. Cakupan Data Kelas</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Pemeriksaan status mencakup seluruh siswa kelas 8A, 8B, 8C, 9A, dan 9B di SMPN 4 Jember untuk mata pelajaran Bahasa Inggris.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">03. Cara Pengecekan</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Pilih kelas terlebih dahulu, ketik nama lengkap sesuai rapor, lalu tekan Cek Status. Anda juga dapat mencetak bukti status atau mengunduh versi HTML offline.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>{SCHOOL_NAME} · Portal Status Remedial {SUBJECT_NAME}</span>
          <span>Berdasarkan Nilai Rapor · KKM {KKM_MINIMUM}</span>
        </div>
      </footer>
    </div>
  );
}
