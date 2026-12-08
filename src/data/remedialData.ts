export type ClassCode = '8A' | '8B' | '8C' | '9A' | '9B';

export interface RemedialStudent {
  no: number;
  kelas: ClassCode;
  nama: string;
  nilaiRapor: number;
  status: 'Remedial';
}

export const KKM_MINIMUM = 70;
export const SUBJECT_NAME = 'Bahasa Inggris';
export const SCHOOL_NAME = 'SMPN 4 Jember';
export const REMEDIAL_SCHEDULE = 'Kamis, 10 Desember 2026';

export const CLASS_LIST: ClassCode[] = ['8A', '8B', '8C', '9A', '9B'];

export const REMEDIAL_STUDENTS: RemedialStudent[] = [
  // KELAS 8A (11 siswa)
  { no: 1, kelas: '8A', nama: 'Agha Dafinah Pratama Novianto', nilaiRapor: 48.0, status: 'Remedial' },
  { no: 2, kelas: '8A', nama: 'Almira Wahyu Purwonegoro', nilaiRapor: 56.0, status: 'Remedial' },
  { no: 3, kelas: '8A', nama: 'Atm Adeva Aydan Prayasetya', nilaiRapor: 60.67, status: 'Remedial' },
  { no: 4, kelas: '8A', nama: 'Aulia Izzatunnisa', nilaiRapor: 38.67, status: 'Remedial' },
  { no: 5, kelas: '8A', nama: 'Janeeta Balqis Ramadhani Syah', nilaiRapor: 59.67, status: 'Remedial' },
  { no: 6, kelas: '8A', nama: 'Lutfan Muhammad Hafizh', nilaiRapor: 63.67, status: 'Remedial' },
  { no: 7, kelas: '8A', nama: 'Maulana Zaky Dwi Wimala', nilaiRapor: 63.33, status: 'Remedial' },
  { no: 8, kelas: '8A', nama: 'Muhammad Rizqyan Akbar', nilaiRapor: 67.0, status: 'Remedial' },
  { no: 9, kelas: '8A', nama: 'Putri Ayu Ramadani', nilaiRapor: 57.67, status: 'Remedial' },
  { no: 10, kelas: '8A', nama: 'Rafa Farizky Satriaji', nilaiRapor: 45.33, status: 'Remedial' },
  { no: 11, kelas: '8A', nama: 'Randi Aidhan Ciptadi', nilaiRapor: 54.0, status: 'Remedial' },

  // KELAS 8B (28 siswa)
  { no: 1, kelas: '8B', nama: 'Afrah Aufa Albara', nilaiRapor: 37.33, status: 'Remedial' },
  { no: 2, kelas: '8B', nama: 'Ainun Hayati', nilaiRapor: 62.0, status: 'Remedial' },
  { no: 3, kelas: '8B', nama: 'Aisyah Dwi Rafika Ramadhani', nilaiRapor: 40.0, status: 'Remedial' },
  { no: 4, kelas: '8B', nama: 'Albar Moreno Utomo', nilaiRapor: 45.67, status: 'Remedial' },
  { no: 5, kelas: '8B', nama: 'Alvian Nando Putra Ananta', nilaiRapor: 29.0, status: 'Remedial' },
  { no: 6, kelas: '8B', nama: 'Annisaa Zahra Aqeela', nilaiRapor: 69.5, status: 'Remedial' },
  { no: 7, kelas: '8B', nama: 'Ariella Ainun Mahya', nilaiRapor: 55.67, status: 'Remedial' },
  { no: 8, kelas: '8B', nama: 'Aryana Dewi Nasyira', nilaiRapor: 50.0, status: 'Remedial' },
  { no: 9, kelas: '8B', nama: 'Asril Ilham', nilaiRapor: 45.33, status: 'Remedial' },
  { no: 10, kelas: '8B', nama: "Asyifa'Ul Nurhayati", nilaiRapor: 41.67, status: 'Remedial' },
  { no: 11, kelas: '8B', nama: 'Asyifa Nur Aprilia', nilaiRapor: 50.67, status: 'Remedial' },
  { no: 12, kelas: '8B', nama: 'Bella Fayrusyiah Putri Setyawan', nilaiRapor: 47.33, status: 'Remedial' },
  { no: 13, kelas: '8B', nama: 'Bulan Anantasya Hereysa Permadani', nilaiRapor: 41.33, status: 'Remedial' },
  { no: 14, kelas: '8B', nama: 'Daffa Baharmi', nilaiRapor: 50.0, status: 'Remedial' },
  { no: 15, kelas: '8B', nama: 'Dio Maulana Syahputra', nilaiRapor: 48.0, status: 'Remedial' },
  { no: 16, kelas: '8B', nama: 'Fajar Bhakti', nilaiRapor: 43.0, status: 'Remedial' },
  { no: 17, kelas: '8B', nama: 'Farah Fathinah Akhyar', nilaiRapor: 48.67, status: 'Remedial' },
  { no: 18, kelas: '8B', nama: 'Faris Bisma Dwiardianto', nilaiRapor: 59.67, status: 'Remedial' },
  { no: 19, kelas: '8B', nama: 'Guntur Pratama Dwi Cahyono', nilaiRapor: 43.67, status: 'Remedial' },
  { no: 20, kelas: '8B', nama: 'Kalira Asyifa Dzakiyatuz Zahra', nilaiRapor: 68.0, status: 'Remedial' },
  { no: 21, kelas: '8B', nama: 'Muhammad Iqbal Reydiansyah', nilaiRapor: 46.33, status: 'Remedial' },
  { no: 22, kelas: '8B', nama: 'Muhammad Irsyad Ayyub Maulana', nilaiRapor: 65.0, status: 'Remedial' },
  { no: 23, kelas: '8B', nama: 'Muhammad Thoriq', nilaiRapor: 37.5, status: 'Remedial' },
  { no: 24, kelas: '8B', nama: 'Pricilia Salsabila', nilaiRapor: 34.0, status: 'Remedial' },
  { no: 25, kelas: '8B', nama: 'Quenna Claretta Alamsyah', nilaiRapor: 65.33, status: 'Remedial' },
  { no: 26, kelas: '8B', nama: 'Riefky Khoirurriza Hidayatulloh', nilaiRapor: 39.0, status: 'Remedial' },
  { no: 27, kelas: '8B', nama: 'Rochmah Ayudhiyah', nilaiRapor: 54.0, status: 'Remedial' },
  { no: 28, kelas: '8B', nama: 'Zainnita Rizayudia Faiqoh', nilaiRapor: 40.0, status: 'Remedial' },

  // KELAS 8C (25 siswa)
  { no: 1, kelas: '8C', nama: 'Adela Faranisa Salsabila', nilaiRapor: 50.0, status: 'Remedial' },
  { no: 2, kelas: '8C', nama: 'Adelio Candra Wibowo', nilaiRapor: 56.0, status: 'Remedial' },
  { no: 3, kelas: '8C', nama: 'Alensa Syafira Jessenia', nilaiRapor: 30.0, status: 'Remedial' },
  { no: 4, kelas: '8C', nama: 'Ardiyanta Cakra Adiwarna', nilaiRapor: 52.0, status: 'Remedial' },
  { no: 5, kelas: '8C', nama: 'Arya Dzaky Sandy Pradana', nilaiRapor: 63.33, status: 'Remedial' },
  { no: 6, kelas: '8C', nama: 'Azalina Syafa Azzahra', nilaiRapor: 29.0, status: 'Remedial' },
  { no: 7, kelas: '8C', nama: 'Basmallah Toth Putri Kurniawan', nilaiRapor: 54.67, status: 'Remedial' },
  { no: 8, kelas: '8C', nama: 'Chairunnisa Ananda Putri Ramadani', nilaiRapor: 61.33, status: 'Remedial' },
  { no: 9, kelas: '8C', nama: 'Dyah Sheza Harianto Putri', nilaiRapor: 53.33, status: 'Remedial' },
  { no: 10, kelas: '8C', nama: 'Gerald Yoshek Putra Banu', nilaiRapor: 40.0, status: 'Remedial' },
  { no: 11, kelas: '8C', nama: 'Hardin Fahri Sakareksa Atha', nilaiRapor: 53.0, status: 'Remedial' },
  { no: 12, kelas: '8C', nama: 'Humayrah Khoyrunnizah Yusmita', nilaiRapor: 62.67, status: 'Remedial' },
  { no: 13, kelas: '8C', nama: 'Johanes Nikolas Kemanto', nilaiRapor: 51.0, status: 'Remedial' },
  { no: 14, kelas: '8C', nama: 'Kenzo Wahyu Allia Zahra', nilaiRapor: 62.5, status: 'Remedial' },
  { no: 15, kelas: '8C', nama: 'Moch. Setiady Eko Ferdiansyah', nilaiRapor: 48.0, status: 'Remedial' },
  { no: 16, kelas: '8C', nama: 'Mohamad Arifin Rizki', nilaiRapor: 48.33, status: 'Remedial' },
  { no: 17, kelas: '8C', nama: 'Muhammad Maulana Akbar', nilaiRapor: 54.0, status: 'Remedial' },
  { no: 18, kelas: '8C', nama: 'Muhammad Ramadhan Dani', nilaiRapor: 55.5, status: 'Remedial' },
  { no: 19, kelas: '8C', nama: 'Nia Ramadan Subiyakto', nilaiRapor: 62.0, status: 'Remedial' },
  { no: 20, kelas: '8C', nama: 'Olivia Zahra Hermawan', nilaiRapor: 68.33, status: 'Remedial' },
  { no: 21, kelas: '8C', nama: 'Raeesa Asahy Nawa Setyaningtyas', nilaiRapor: 64.0, status: 'Remedial' },
  { no: 22, kelas: '8C', nama: 'Rizaldi Putra Pawae', nilaiRapor: 50.67, status: 'Remedial' },
  { no: 23, kelas: '8C', nama: "Sabrina Dwi Fadhiniyya 'Abidah", nilaiRapor: 51.67, status: 'Remedial' },
  { no: 24, kelas: '8C', nama: 'Shafa Aisyah Putri', nilaiRapor: 65.67, status: 'Remedial' },
  { no: 25, kelas: '8C', nama: 'Tantri Octavia Adela P.', nilaiRapor: 45.0, status: 'Remedial' },

  // KELAS 9A (8 siswa)
  { no: 1, kelas: '9A', nama: 'Adhyastha Kenzie Kayana Zaelani', nilaiRapor: 54.67, status: 'Remedial' },
  { no: 2, kelas: '9A', nama: 'Aufa Fitrah Anas Darmawan', nilaiRapor: 63.33, status: 'Remedial' },
  { no: 3, kelas: '9A', nama: 'Avisa Azalia Mardati', nilaiRapor: 61.33, status: 'Remedial' },
  { no: 4, kelas: '9A', nama: 'Daanish Prestyanta Nugraha', nilaiRapor: 62.0, status: 'Remedial' },
  { no: 5, kelas: '9A', nama: 'Meryl Gladys Putri Dwika', nilaiRapor: 42.67, status: 'Remedial' },
  { no: 6, kelas: '9A', nama: 'Mochamad Panggih Setiawan', nilaiRapor: 54.0, status: 'Remedial' },
  { no: 7, kelas: '9A', nama: 'Muhammad Osya Rizqi Tumanggor', nilaiRapor: 58.67, status: 'Remedial' },
  { no: 8, kelas: '9A', nama: 'Nanda Raistanico', nilaiRapor: 64.0, status: 'Remedial' },

  // KELAS 9B (15 siswa)
  { no: 1, kelas: '9B', nama: 'Aisa Putri Dwi Rahmawati', nilaiRapor: 60.33, status: 'Remedial' },
  { no: 2, kelas: '9B', nama: 'Andin Putri Aprilia', nilaiRapor: 69.0, status: 'Remedial' },
  { no: 3, kelas: '9B', nama: 'Balqis Al Humairoh', nilaiRapor: 40.67, status: 'Remedial' },
  { no: 4, kelas: '9B', nama: 'Dyah Putri Turbani Hartanty', nilaiRapor: 65.33, status: 'Remedial' },
  { no: 5, kelas: '9B', nama: 'Dzakwan Kastara Putra Setyawan', nilaiRapor: 35.33, status: 'Remedial' },
  { no: 6, kelas: '9B', nama: 'Filzah Betrysia', nilaiRapor: 51.0, status: 'Remedial' },
  { no: 7, kelas: '9B', nama: 'Gilang Juni Artha Pradhana', nilaiRapor: 68.5, status: 'Remedial' },
  { no: 8, kelas: '9B', nama: 'Muhammad Fani Khairullah', nilaiRapor: 53.33, status: 'Remedial' },
  { no: 9, kelas: '9B', nama: 'Muhammad Arthur Rafly', nilaiRapor: 62.0, status: 'Remedial' },
  { no: 10, kelas: '9B', nama: 'Nini Septi Wulandari', nilaiRapor: 68.67, status: 'Remedial' },
  { no: 11, kelas: '9B', nama: 'Novita Aurellia Darayekti', nilaiRapor: 51.67, status: 'Remedial' },
  { no: 12, kelas: '9B', nama: 'Raisha Alma Dhabitah', nilaiRapor: 48.33, status: 'Remedial' },
  { no: 13, kelas: '9B', nama: 'Rizqi Adam Dirnata', nilaiRapor: 47.67, status: 'Remedial' },
  { no: 14, kelas: '9B', nama: 'Salsabila Barokatis Sholehah', nilaiRapor: 68.0, status: 'Remedial' },
  { no: 15, kelas: '9B', nama: 'Syafira Rizky Khamila Putri', nilaiRapor: 61.33, status: 'Remedial' },
];

export function formatNilaiId(nilai: number): string {
  return nilai.toFixed(2).replace('.', ',');
}

export function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/['’`.]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export type LookupOutcome =
  | { type: 'remedial'; student: RemedialStudent }
  | { type: 'candidates'; queryName: string; kelas: ClassCode; candidates: RemedialStudent[] }
  | { type: 'not-remedial'; queryName: string; kelas: ClassCode };

export function checkStudentStatus(
  kelas: ClassCode,
  rawName: string,
  forceDirectNonRemedial = false
): LookupOutcome {
  const queryNorm = normalizeName(rawName);
  const classStudents = REMEDIAL_STUDENTS.filter((s) => s.kelas === kelas);

  // 1. Exact normalized match
  const exact = classStudents.find((s) => normalizeName(s.nama) === queryNorm);
  if (exact) {
    return { type: 'remedial', student: exact };
  }

  if (forceDirectNonRemedial) {
    return { type: 'not-remedial', queryName: rawName.trim(), kelas };
  }

  // 2. Partial substring or fuzzy token similarity guard so partial/misspelled names
  //    do not accidentally report "Tidak Remidi".
  const queryTokens = queryNorm.split(' ').filter((t) => t.length >= 2);
  const candidates = classStudents.filter((s) => {
    const sNorm = normalizeName(s.nama);
    if (sNorm.includes(queryNorm) || queryNorm.includes(sNorm)) {
      return true;
    }
    const sTokens = sNorm.split(' ');
    // Check if query shares significant token or close spelling with full name / tokens
    const distFull = levenshtein(queryNorm, sNorm);
    if (distFull <= 3) return true;

    const matchingTokens = queryTokens.filter((qt) =>
      sTokens.some((st) => st.startsWith(qt) || (qt.length >= 4 && levenshtein(qt, st) <= 1))
    );
    return matchingTokens.length > 0 && matchingTokens.length >= Math.min(queryTokens.length, 2);
  });

  if (candidates.length > 0) {
    return {
      type: 'candidates',
      queryName: rawName.trim(),
      kelas,
      candidates: candidates.slice(0, 6),
    };
  }

  return { type: 'not-remedial', queryName: rawName.trim(), kelas };
}

export function getClassSummary(kelas: ClassCode) {
  const list = REMEDIAL_STUDENTS.filter((s) => s.kelas === kelas);
  const total = list.length;
  const avg = total > 0 ? list.reduce((sum, s) => sum + s.nilaiRapor, 0) / total : 0;
  const lowest = total > 0 ? Math.min(...list.map((s) => s.nilaiRapor)) : 0;
  const highest = total > 0 ? Math.max(...list.map((s) => s.nilaiRapor)) : 0;
  return { total, avg, lowest, highest };
}
