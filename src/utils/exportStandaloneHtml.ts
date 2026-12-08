import { KKM_MINIMUM, REMEDIAL_SCHEDULE, REMEDIAL_STUDENTS, SUBJECT_NAME } from '../data/remedialData';
import { SMPN4_LOGO_PATH } from '../components/Smpn4Logo';

async function loadLogoDataUrl(): Promise<string> {
  try {
    const res = await fetch(SMPN4_LOGO_PATH);
    if (!res.ok) return SMPN4_LOGO_PATH;
    const blob = await res.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : SMPN4_LOGO_PATH);
      reader.onerror = () => resolve(SMPN4_LOGO_PATH);
      reader.readAsDataURL(blob);
    });
  } catch {
    return SMPN4_LOGO_PATH;
  }
}

export async function downloadStandaloneHtml() {
  const logoSrc = await loadLogoDataUrl();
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
        <img src="${logoSrc}" alt="Logo SMP Negeri 4 Jember" width="46" height="54" style="object-fit:contain;flex-shrink:0;" />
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
        <input id="studentName" type="text" placeholder="Ketik nama lengkap sesuai rapor..." autocomplete="off" />

        <button id="checkBtn" class="btn-primary" type="button">Cek Status Remedial</button>
      </section>

      <section class="card" id="resultPanel">
        <h2 style="margin:0 0 8px;font-size:18px;">Hasil Pengecekan Status</h2>
        <p style="margin:0;color:var(--muted);font-size:14px;">
          Pilih kelas dan ketik nama lengkap siswa pada formulir di samping untuk melihat status <strong>Remedial</strong> atau <strong>Tidak Remidi</strong>.
        </p>
      </section>
    </div>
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
        };
        container.appendChild(btn);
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
      if (raw.length < 3) return;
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
          matches.slice(0, 3).forEach((m) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'candidate-btn';
            b.textContent = m.nama;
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

    document.getElementById('studentName').addEventListener('keydown', (e) => { if (e.key === 'Enter') checkStatus(false); });
    document.getElementById('checkBtn').addEventListener('click', () => checkStatus(false));

    renderClassTabs();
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
