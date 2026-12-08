import { KKM_MINIMUM, REMEDIAL_SCHEDULE, REMEDIAL_STUDENTS, SUBJECT_NAME } from '../data/remedialData';

export function downloadStandaloneHtml() {
  const dataJson = JSON.stringify(REMEDIAL_STUDENTS);
  const htmlContent = `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cek Status Remedial Bahasa Inggris — SMPN 4 Jember</title>
  <style>
    :root {
      --navy: #143A6E;
      --navy-dark: #0F294D;
      --gold: #D4A017;
      --bg: #F8FAFC;
      --surface: #FFFFFF;
      --border: #E2E8F0;
      --text: #0F172A;
      --muted: #475569;
      --red: #B91C1C;
      --red-bg: #FEF2F2;
      --red-border: #FECACA;
      --green: #047857;
      --green-bg: #ECFDF5;
      --green-border: #A7F3D0;
      --amber: #B45309;
      --amber-bg: #FFFBEB;
      --amber-border: #FDE68A;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    .container { max-width: 1080px; margin: 0 auto; padding: 24px 16px 48px; }
    .header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 16px 24px;
    }
    .header-inner {
      max-width: 1080px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .brand { display: flex; align-items: center; gap: 14px; }
    .brand h1 { margin: 0; font-size: 18px; color: var(--navy); font-weight: 800; }
    .brand p { margin: 2px 0 0; font-size: 13px; color: var(--muted); }
    .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      margin-top: 24px;
    }
    @media (min-width: 840px) {
      .grid { grid-template-columns: 5fr 7fr; }
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px;
    }
    .label {
      display: block;
      font-size: 13px;
      font-weight: 600;
      color: var(--text);
      margin-bottom: 8px;
    }
    .class-tabs {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
      margin-bottom: 20px;
    }
    .class-btn {
      padding: 10px 6px;
      border: 1px solid var(--border);
      background: #F1F5F9;
      color: var(--text);
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
      font-size: 14px;
    }
    .class-btn.active {
      background: var(--navy);
      color: #FFFFFF;
      border-color: var(--navy);
    }
    input[type="text"] {
      width: 100%;
      padding: 11px 14px;
      border: 1px solid #CBD5E1;
      border-radius: 8px;
      font-size: 15px;
      outline: none;
    }
    input[type="text"]:focus {
      border-color: var(--navy);
      box-shadow: 0 0 0 3px rgba(20, 58, 110, 0.12);
    }
    .suggestions {
      margin-top: 6px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: #FFFFFF;
      max-height: 210px;
      overflow-y: auto;
      display: none;
    }
    .suggestion-item {
      width: 100%;
      text-align: left;
      padding: 10px 12px;
      border: 0;
      border-bottom: 1px solid #F1F5F9;
      background: transparent;
      cursor: pointer;
      font-size: 14px;
      display: flex;
      justify-content: space-between;
    }
    .suggestion-item:hover { background: #F8FAFC; }
    .btn-primary {
      width: 100%;
      margin-top: 18px;
      padding: 12px 18px;
      background: var(--navy);
      color: #FFFFFF;
      border: 0;
      border-radius: 8px;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
    }
    .btn-primary:hover { background: var(--navy-dark); }
    .status-box {
      border-radius: 10px;
      padding: 20px;
      border: 1px solid var(--border);
    }
    .status-remedial { background: var(--red-bg); border-color: var(--red-border); color: var(--red); }
    .status-tuntas { background: var(--green-bg); border-color: var(--green-border); color: var(--green); }
    .status-warn { background: var(--amber-bg); border-color: var(--amber-border); color: var(--amber); }
    .metrics {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid var(--border);
    }
    .metric-label { font-size: 12px; color: var(--muted); }
    .metric-val { font-size: 20px; font-weight: 800; font-variant-numeric: tabular-nums; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; margin-top: 14px; font-size: 14px; }
    th { text-align: left; padding: 10px 12px; background: var(--navy); color: #fff; font-weight: 600; }
    td { padding: 9px 12px; border-bottom: 1px solid var(--border); }
    tr:nth-child(even) td { background: #F8FAFC; }
    .num { font-variant-numeric: tabular-nums; text-align: right; }
    .candidate-btn {
      display: block;
      width: 100%;
      text-align: left;
      padding: 9px 12px;
      margin-top: 8px;
      border-radius: 8px;
      border: 1px solid var(--amber-border);
      background: #FFFFFF;
      cursor: pointer;
      font-weight: 600;
      color: var(--text);
    }
  </style>
</head>
<body>
  <header class="header">
    <div class="header-inner">
      <div class="brand">
        <svg width="46" height="50" viewBox="0 0 120 132" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Logo SMPN 4 Jember">
          <path d="M60 6L110 20V64C110 95.5 88.5 117.5 60 126C31.5 117.5 10 95.5 10 64V20L60 6Z" fill="#143A6E" stroke="#D4A017" stroke-width="5" stroke-linejoin="round"/>
          <path d="M23 28.5C35 24 85 24 97 28.5V42.5C85 38.5 35 38.5 23 42.5V28.5Z" fill="#FFFFFF"/>
          <text x="60" y="37" text-anchor="middle" fill="#143A6E" font-size="11.5" font-weight="800" font-family="sans-serif">SMPN 4</text>
          <path d="M60 44L62.6 50.8L69.8 51.1L64.1 55.6L66.1 62.6L60 58.6L53.9 62.6L55.9 55.6L50.2 51.1L57.4 50.8L60 44Z" fill="#FACC15"/>
          <rect x="57.5" y="70" width="5" height="16" rx="1.5" fill="#FACC15"/>
          <path d="M32 76C42 74 52 76.5 60 82C68 76.5 78 74 88 76V93C78 91 68 93.5 60 99C52 93.5 42 91 32 93V76Z" fill="#FFFFFF"/>
          <path d="M29 101H91L85 112.5C77 115.5 68 117 60 117C52 117 43 115.5 35 112.5L29 101Z" fill="#D4A017"/>
          <text x="60" y="112.2" text-anchor="middle" fill="#0F294D" font-size="10.2" font-weight="800" font-family="sans-serif">JEMBER</text>
        </svg>
        <div>
          <h1>SMPN 4 JEMBER — Cek Status Remedial</h1>
          <p>Mata Pelajaran ${SUBJECT_NAME} · Kriteria: Nilai &lt; ${KKM_MINIMUM} wajib remedial pada hari ${REMEDIAL_SCHEDULE}</p>
        </div>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="grid">
      <section class="card">
        <span class="label">1. Pilih Kelas</span>
        <div class="class-tabs" id="classTabs"></div>

        <label class="label" for="studentName">2. Masukkan Nama Lengkap Siswa</label>
        <input id="studentName" type="text" placeholder="Contoh: Agha Dafinah Pratama Novianto" autocomplete="off" />
        <div id="suggestions" class="suggestions"></div>

        <button id="checkBtn" class="btn-primary" type="button">Cek Status Remedial</button>
      </section>

      <section class="card" id="resultPanel">
        <h2 style="margin:0 0 8px;font-size:18px;">Hasil Pengecekan Status</h2>
        <p style="margin:0;color:var(--muted);font-size:14px;">
          Pilih kelas dan ketik nama siswa pada formulir di samping untuk melihat status <strong>Remedial</strong> atau <strong>Tidak Remidi</strong>.
        </p>
      </section>
    </div>

    <section class="card" style="margin-top:24px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h2 id="tableTitle" style="margin:0;font-size:18px;">Daftar Murid Remedial — Kelas 8A</h2>
          <p style="margin:2px 0 0;font-size:13px;color:var(--muted);">Klik baris siswa untuk langsung menampilkan detail statusnya.</p>
        </div>
        <div id="tableCount" style="font-weight:700;color:var(--navy);font-size:14px;"></div>
      </div>
      <div style="overflow-x:auto;">
        <table>
          <thead>
            <tr>
              <th style="width:56px;">No.</th>
              <th>Nama Murid</th>
              <th style="width:120px;text-align:right;">Nilai Rapor</th>
              <th style="width:120px;">Status</th>
            </tr>
          </thead>
          <tbody id="tableBody"></tbody>
        </table>
      </div>
    </section>
  </main>

  <script>
    const DATA = ${dataJson};
    const CLASSES = ['8A', '8B', '8C', '9A', '9B'];
    const KKM = ${KKM_MINIMUM};
    let selectedClass = '8A';

    const norm = (s) => s.toLowerCase().replace(/['\`\u2019.]/g, '').replace(/\\s+/g, ' ').trim();
    const fmt = (n) => Number(n).toFixed(2).replace('.', ',');

    function renderClassTabs() {
      const container = document.getElementById('classTabs');
      container.innerHTML = '';
      CLASSES.forEach((cls) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'class-btn' + (cls === selectedClass ? ' active' : '');
        btn.textContent = cls;
        btn.onclick = () => {
          selectedClass = cls;
          renderClassTabs();
          renderTable();
          updateSuggestions();
        };
        container.appendChild(btn);
      });
    }

    function renderTable() {
      const rows = DATA.filter((d) => d.kelas === selectedClass);
      document.getElementById('tableTitle').textContent = 'Daftar Murid Remedial Bahasa Inggris — Kelas ' + selectedClass;
      document.getElementById('tableCount').textContent = 'Jumlah murid remedial: ' + rows.length;
      const tbody = document.getElementById('tableBody');
      tbody.innerHTML = '';
      rows.forEach((row) => {
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        tr.onclick = () => {
          document.getElementById('studentName').value = row.nama;
          showRemedial(row);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };
        tr.innerHTML =
          '<td class="num">' + row.no + '</td>' +
          '<td>' + row.nama + '</td>' +
          '<td class="num">' + fmt(row.nilaiRapor) + '</td>' +
          '<td style="color:#B91C1C;font-weight:700;">Remedial</td>';
        tbody.appendChild(tr);
      });
    }

    function showRemedial(student) {
      const panel = document.getElementById('resultPanel');
      const selisih = KKM - student.nilaiRapor;
      panel.innerHTML =
        '<div class="status-box status-remedial">' +
          '<div style="font-size:12px;font-weight:700;letter-spacing:.04em;">STATUS AKADEMIK</div>' +
          '<div style="font-size:24px;font-weight:800;margin-top:4px;">REMEDIAL (WAJIB MENGIKUTI REMEDIAL)</div>' +
          '<p style="margin:6px 0 0;color:#7F1D1D;font-size:14px;">Nilai rapor kurang dari ' + KKM + '. Murid tersebut harus mengikuti remedial pada hari <strong>${REMEDIAL_SCHEDULE}</strong>.</p>' +
        '</div>' +
        '<div style="margin-top:16px;">' +
          '<div style="font-size:13px;color:var(--muted);">Nama Siswa</div>' +
          '<div style="font-size:20px;font-weight:800;margin-top:2px;">' + student.nama + '</div>' +
          '<div style="font-size:13px;color:var(--muted);margin-top:4px;">Kelas ' + student.kelas + ' · Mata Pelajaran Bahasa Inggris</div>' +
        '</div>' +
        '<div class="metrics">' +
          '<div><div class="metric-label">Nilai Rapor</div><div class="metric-val" style="color:var(--red);">' + fmt(student.nilaiRapor) + '</div></div>' +
          '<div><div class="metric-label">Batas Tuntas</div><div class="metric-val">' + fmt(KKM) + '</div></div>' +
          '<div><div class="metric-label">Selisih KKM</div><div class="metric-val" style="color:var(--red);">-' + fmt(selisih) + '</div></div>' +
        '</div>' +
        '<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);font-size:13px;color:var(--muted);">' +
          '<strong style="color:var(--text);">Jadwal Pelaksanaan Remedial:</strong> Hari <strong style="color:var(--red);">${REMEDIAL_SCHEDULE}</strong>' +
        '</div>';
    }

    function showNotRemedial(name, kelas) {
      const panel = document.getElementById('resultPanel');
      panel.innerHTML =
        '<div class="status-box status-tuntas">' +
          '<div style="font-size:12px;font-weight:700;letter-spacing:.04em;">STATUS AKADEMIK</div>' +
          '<div style="font-size:24px;font-weight:800;margin-top:4px;">TIDAK REMIDI (TUNTAS)</div>' +
          '<p style="margin:6px 0 0;color:#065F46;font-size:14px;">Nama tidak tercantum dalam daftar murid remedial Bahasa Inggris Kelas ' + kelas + ' (Nilai Rapor &ge; 70).</p>' +
        '</div>' +
        '<div style="margin-top:16px;">' +
          '<div style="font-size:13px;color:var(--muted);">Nama Siswa</div>' +
          '<div style="font-size:20px;font-weight:800;margin-top:2px;">' + name + '</div>' +
          '<div style="font-size:13px;color:var(--muted);margin-top:4px;">Kelas ' + kelas + ' · Mata Pelajaran Bahasa Inggris</div>' +
        '</div>';
    }

    function checkStatus(forceDirect) {
      const raw = document.getElementById('studentName').value.trim();
      if (raw.length < 2) return;
      const q = norm(raw);
      const classRows = DATA.filter((d) => d.kelas === selectedClass);
      const exact = classRows.find((d) => norm(d.nama) === q);
      if (exact) {
        showRemedial(exact);
        return;
      }
      if (!forceDirect) {
        const matches = classRows.filter((d) => norm(d.nama).includes(q));
        if (matches.length > 0) {
          const panel = document.getElementById('resultPanel');
          panel.innerHTML =
            '<div class="status-box status-warn">' +
              '<div style="font-size:16px;font-weight:800;">Ditemukan Kemiripan Nama di Kelas ' + selectedClass + '</div>' +
              '<p style="margin:4px 0 0;font-size:14px;">Pilih nama siswa yang dimaksud untuk memastikan hasil yang akurat:</p>' +
            '</div>' +
            '<div id="candList" style="margin-top:12px;"></div>' +
            '<button id="forceBtn" type="button" style="margin-top:12px;background:transparent;border:0;color:var(--navy);font-weight:600;cursor:pointer;text-decoration:underline;">Bukan nama di atas, tampilkan sebagai Tidak Remidi</button>';
          const list = document.getElementById('candList');
          matches.slice(0, 6).forEach((m) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'candidate-btn';
            b.textContent = m.nama + ' (Nilai: ' + fmt(m.nilaiRapor) + ')';
            b.onclick = () => {
              document.getElementById('studentName').value = m.nama;
              showRemedial(m);
            };
            list.appendChild(b);
          });
          document.getElementById('forceBtn').onclick = () => checkStatus(true);
          return;
        }
      }
      showNotRemedial(raw, selectedClass);
    }

    function updateSuggestions() {
      const box = document.getElementById('suggestions');
      const raw = document.getElementById('studentName').value.trim();
      if (raw.length < 2) { box.style.display = 'none'; return; }
      const q = norm(raw);
      const hits = DATA.filter((d) => d.kelas === selectedClass && norm(d.nama).includes(q)).slice(0, 6);
      if (hits.length === 0) { box.style.display = 'none'; return; }
      box.innerHTML = '';
      hits.forEach((h) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'suggestion-item';
        b.innerHTML = '<span>' + h.nama + '</span><span style="color:#64748B;font-size:12px;">Kelas ' + h.kelas + '</span>';
        b.onclick = () => {
          document.getElementById('studentName').value = h.nama;
          box.style.display = 'none';
          showRemedial(h);
        };
        box.appendChild(b);
      });
      box.style.display = 'block';
    }

    document.getElementById('studentName').addEventListener('input', updateSuggestions);
    document.getElementById('studentName').addEventListener('keydown', (e) => { if (e.key === 'Enter') checkStatus(false); });
    document.getElementById('checkBtn').addEventListener('click', () => checkStatus(false));

    renderClassTabs();
    renderTable();
  </script>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'cek-status-remedial-smpn4-jember.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
