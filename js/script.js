/**
 * M HAIDIR SEPTIAN — MULTI-PAGE CREATIVE & INTERACTIVE PORTFOLIO ENGINE
 * Pages:
 * 1. index.html      -> Beranda & Natalie Almosa Interactive Playground
 * 2. about.html      -> Profil, Pendidikan, Terminal CLI & Skill Matrix
 * 3. projects.html   -> Laboratorium Proyek & 4 Simulator Interaktif Live
 * 4. experience.html -> Kepemimpinan Nasional, Teater, Penghargaan & Sertifikasi
 * 5. contact.html    -> HRD Role-Fit Calculator, Generator Surat Lamaran & Kontak
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. COMPLETE CV & PROJECT DATA (Updated with New PDF CV Data)
     ======================================================================== */
  const PROJECTS_DATA = {
    webapp: {
      category: 'Web Development & Back-End System',
      title: 'Website & Sistem Administrasi Terintegrasi (PHP, Python, JS, MySQL)',
      subtitle: 'Perancangan Arsitektur Web, Integrasi Database Terstruktur & Pemeliharaan Sistem',
      tags: ['PHP', 'Python', 'JavaScript', 'MySQL', 'Web Development', 'Back-End System'],
      overview:
        'Merancang dan mengembangkan website serta sistem administrasi berbasis web menggunakan PHP, Python, JavaScript, dan MySQL. Fokus utama pada keamanan aliran data, integrasi database relasional yang terstruktur, serta pengujian fungsional secara berkala.',
      highlights: [
        'Merancang dan mengembangkan website serta sistem administrasi berbasis web menggunakan PHP, Python, JavaScript, dan MySQL.',
        'Mengelola integrasi database agar aliran data sistem berjalan aman dan terstruktur.',
        'Melakukan pemeliharaan dan pengujian fungsi sistem secara berkala untuk memastikan reliabilitas operasional.',
        'Antarmuka modern, cepat, dan responsif di berbagai ukuran layar.'
      ],
      metrics: [
        { label: 'Bahasa Utama', value: 'PHP, Python, JS' },
        { label: 'Basis Data', value: 'MySQL Relational' },
        { label: 'Standar', value: 'Aman & Terstruktur' }
      ],
      simTitle: 'Simulasi Query & Integrasi Database MySQL',
      simActionLabel: 'Jalankan Uji Integritas Sistem',
      simResultText: '✅ [SYSTEM OK] MySQL Connection Pool Active (9ms) • PHP/Python Controller Validated • 0 SQL Injection Vulnerabilities!'
    },

    smartfeeder: {
      category: 'AI & IoT Innovation • Juara Harapan 2 Krenova Bang Radin',
      title: 'Smart Feeder Berbasis AI (IoT)',
      subtitle: 'Penghargaan Krenova Bang Radin — Pemerintah Kabupaten Lampung Selatan',
      tags: ['Artificial Intelligence', 'Internet of Things', 'Python', 'Embedded System', 'Smart Feeder'],
      overview:
        'Mengembangkan karya pemberi pakan pintar berbasis Artificial Intelligence (AI) dan Internet of Things (IoT) yang meraih penghargaan Juara Harapan 2 Krenova Bang Radin dari Pemerintah Kabupaten Lampung Selatan.',
      highlights: [
        'Mengembangkan karya pemberi pakan pintar berbasis AI dan Internet of Things (IoT).',
        'Meraih Juara Harapan 2 Krenova Bang Radin — Pemerintah Kabupaten Lampung Selatan.',
        'Optimasi penjadwalan dan takaran pakan secara otomatis guna menekan pemborosan pakan.',
        'Terintegrasi dengan sensor IoT dan pemrosesan cerdas untuk akurasi distribusi pakan.'
      ],
      metrics: [
        { label: 'Penghargaan', value: 'Juara Harapan 2' },
        { label: 'Ajang', value: 'Krenova Bang Radin' },
        { label: 'Instansi', value: 'Pemkab Lampung Selatan' }
      ],
      simTitle: 'Simulasi Smart Feeder AI & IoT',
      simActionLabel: 'Trigger Pemberian Pakan AI',
      simResultText: '🤖 [SMART FEEDER AI] Takaran optimal: 180 gram • Katup aktuator terbuka 3.0 detik • Telemetry IoT terkirim ke server!'
    },

    iot: {
      category: 'International & National Winner • Embedded System & IoT',
      title: 'Purwarupa Embedded System & IoT Juara Internasional & Nasional',
      subtitle: 'Juara 2 TeknoCom 2026 International Competition (UTI) & Juara 3 Lomba IoT ITechnoCup 2026 (PNJ)',
      tags: ['Embedded System', 'Internet of Things', 'Microcontroller', 'Sensor Telemetry', 'Python/C++'],
      overview:
        'Pengembangan sistem tertanam (Embedded System) dan perangkat Internet of Things (IoT) berkinerja tinggi yang berhasil memenangkan penghargaan di tingkat internasional dan nasional pada tahun 2026.',
      highlights: [
        'Juara 2 Embedded System Competition — TeknoCom 2026 International Competition (Universitas Teknokrat Indonesia).',
        'Juara 3 Lomba IoT ITechnoCup 2026 — HMP TIK Politeknik Negeri Jakarta (PNJ).',
        'Perancangan perangkat keras mikrokontroler dengan integrasi sensor presisi dan pengiriman data real-time.',
        'Penerapan arsitektur back-end yang andal untuk memantau telemetri perangkat.'
      ],
      metrics: [
        { label: 'TeknoCom 2026 Int\'l', value: 'Juara 2 🏆' },
        { label: 'ITechnoCup 2026 PNJ', value: 'Juara 3 🥉' },
        { label: 'Bidang', value: 'Embedded & IoT' }
      ],
      simTitle: 'Simulasi Telemetry Node Embedded System',
      simActionLabel: 'Ping Mikrokontroler & Sensor',
      simResultText: '📡 [EMBEDDED-NODE] Ping: 7ms • Sensor Calibration: 99.8% • Status Aktuator: OPTIMAL • Siap Kompetisi!'
    },

    leadership: {
      category: 'Executive Leadership • 2026 – 2027',
      title: 'Ketua Umum UKM English Club Politeknik Negeri Lampung',
      subtitle: 'Manajemen Organisasi, Koordinasi Program Kerja & Komunikasi Eksternal/Internal',
      tags: ['Ketua Umum', 'Kepemimpinan', 'Manajemen Tim', 'Komunikasi Publik', 'Polinela'],
      overview:
        'Dipercaya sebagai Ketua Umum UKM English Club Politeknik Negeri Lampung periode 2026–2027. Memimpin transformasi organisasi, koordinasi lintas divisi, serta penyelenggaraan acara berskala kampus hingga nasional.',
      highlights: [
        'Memimpin dan mengkoordinasikan seluruh program kerja organisasi serta manajemen anggota.',
        'Mengelola komunikasi internal dan eksternal guna meningkatkan peran serta mahasiswa.',
        'Mengarahkan pelaksanaan kegiatan dari tahap perencanaan hingga evaluasi secara terukur.'
      ],
      metrics: [
        { label: 'Jabatan', value: 'Ketua Umum' },
        { label: 'Periode', value: '2026 – 2027' },
        { label: 'Kampus', value: 'Politeknik Negeri Lampung' }
      ],
      simTitle: 'Ringkasan Kinerja Organisasi UKM English Club',
      simActionLabel: 'Lihat Indeks Kinerja Organisasi',
      simResultText: '🌟 [UKM ENGLISH CLUB] Seluruh program kerja 2026–2027 berjalan aktif, kolaborasi lintas UKM sukses, dan partisipasi anggota meningkat!'
    },

    epa2026: {
      category: 'National Competition Director • Oktober 2026',
      title: 'Penanggung Jawab — English Proficiency Awards National 2026',
      subtitle: 'Terlaksana 17–18 dan 24–25 Oktober 2026 • Target 120 Peserta Nasional Tercapai (100%)',
      tags: ['Penanggung Jawab', 'Manajemen Acara', 'Skala Nasional', 'Kemitraan Strategis', '120 Peserta'],
      overview:
        'Memimpin dan mengawasi seluruh rangkaian ajang kompetisi tingkat nasional English Proficiency Awards (EPA) 2026 yang diselenggarakan pada 17–18 dan 24–25 Oktober 2026 hingga mencapai target penuh 120 peserta nasional.',
      highlights: [
        'Memimpin dan mengawasi seluruh rangkaian ajang kompetisi tingkat nasional English Proficiency Awards 2026.',
        'Mengoordinasikan panitia lintas divisi, mengelola lini masa program, dan memastikan target acara tercapai.',
        'Menjalin kemitraan strategis dengan pihak eksternal, juri, serta instansi terkait.',
        'Terlaksana dengan sukses pada 17–18 dan 24–25 Oktober 2026 dengan target 120 peserta tercapai.'
      ],
      metrics: [
        { label: 'Tanggal Pelaksanaan', value: '17-18 & 24-25 Okt 2026' },
        { label: 'Capaian Peserta', value: '120 Peserta (100%)' },
        { label: 'Skala', value: 'Kompetisi Nasional' }
      ],
      simTitle: 'Laporan Capaian KPI EPA National 2026',
      simActionLabel: 'Verifikasi Metrik Acara Nasional',
      simResultText: '🏆 [EPA NATIONAL 2026] 120/120 Peserta Terdaftar (100% Target) • 4 Hari Pelaksanaan Sukses (17-18 & 24-25 Okt 2026)!'
    },

    theatre2026: {
      category: 'Performing Arts & Event Director • 25 Juli 2026',
      title: 'Penanggung Jawab — Theatre in Motion Vol II: Aladdin Musical Drama',
      subtitle: 'Gedung Serba Guna (GSG) Polinela • 132 Kehadiran dari Target 75 Peserta (176% Capaian!)',
      tags: ['Theatre in Motion Vol II', 'Aladdin Musical Drama', 'Manajemen Acara', '176% Target', 'Kolaborasi Seni'],
      overview:
        'Memimpin penyelenggaraan pementasan teater musikal berbahasa Inggris “Theatre in Motion Vol II: Aladdin Musical Drama” di Gedung Serba Guna (GSG) Polinela pada 25 Juli 2026, berkolaborasi dengan UKM Bidang Seni dan Komunitas Polinela Creative.',
      highlights: [
        'Memimpin penyelenggaraan pementasan teater “Theatre in Motion Vol II: Aladdin Musical Drama” di Gedung Serba Guna (GSG) Polinela pada 25 Juli 2026.',
        'Berkolaborasi secara sinergis dengan UKM Bidang Seni dan Komunitas Polinela Creative.',
        'Mencatat kehadiran 132 orang dari target awal 75 peserta — melampaui target hingga 176%!'
      ],
      metrics: [
        { label: 'Tanggal & Lokasi', value: '25 Juli 2026 • GSG Polinela' },
        { label: 'Realisasi Kehadiran', value: '132 / 75 Orang' },
        { label: 'Persentase Capaian', value: '176% dari Target 🔥' }
      ],
      simTitle: ' Statistik Penonton Theatre in Motion Vol II',
      simActionLabel: 'Hitung Persentase Melampaui Target',
      simResultText: '🎭 [THEATRE IN MOTION VOL II] Target: 75 orang → Realisasi: 132 orang (176% Achievement) di GSG Polinela!'
    }
  };

  /* ========================================================================
     2. PERSISTENT THEME (LIGHT / DARK MODE)
     ======================================================================== */
  const savedTheme = localStorage.getItem('haidir_portfolio_theme') || 'light';
  document.documentElement.setAttribute('data-bs-theme', savedTheme);

  const btnThemeToggle = document.getElementById('btnThemeToggle');
  const themeIcon = document.getElementById('themeIcon');

  function syncThemeIcon(theme) {
    if (!themeIcon) return;
    themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill text-warning' : 'bi bi-moon-stars-fill';
  }
  syncThemeIcon(savedTheme);

  btnThemeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-bs-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-bs-theme', next);
    localStorage.setItem('haidir_portfolio_theme', next);
    syncThemeIcon(next);
  });

  /* ========================================================================
     3. SMOOTH MULTI-PAGE CURTAIN TRANSITION
     ======================================================================== */
  const curtain = document.querySelector('.page-transition-curtain');
  const curtainLabel = document.getElementById('curtainLabel');

  document.querySelectorAll('a[data-page-transition]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('http') || e.ctrlKey || e.metaKey) {
        return;
      }
      e.preventDefault();
      const targetName = link.getAttribute('data-page-title') || 'Memuat Halaman...';
      if (curtainLabel) curtainLabel.textContent = targetName;
      if (curtain) {
        curtain.classList.add('is-active');
        setTimeout(() => {
          window.location.href = href;
        }, 310);
      } else {
        window.location.href = href;
      }
    });
  });

  /* ========================================================================
     4. CONFETTI BURST & REACTION TOAST HELPER
     ======================================================================== */
  const reactionToast = document.getElementById('reactionToast');

  function showReactionToast(message) {
    if (!reactionToast) return;
    reactionToast.textContent = message;
    reactionToast.classList.add('fw-bold');
    setTimeout(() => {
      reactionToast.classList.remove('fw-bold');
    }, 2000);
  }

  window.spawnConfettiBurst = function (x, y, count = 16) {
    const colors = ['#FF6B8B', '#FFC82C', '#63B3ED', '#A855F7', '#65D654', '#FF7A1A', '#2563EB'];
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('span');
      particle.style.position = 'fixed';
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.width = `${6 + (i % 4)}px`;
      particle.style.height = `${6 + (i % 4)}px`;
      particle.style.borderRadius = i % 2 === 0 ? '50%' : '2px';
      particle.style.backgroundColor = colors[i % colors.length];
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '9999';
      document.body.appendChild(particle);

      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.3 - 0.15);
      const velocity = 40 + Math.random() * 55;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;

      particle.animate(
        [
          { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
          { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0) rotate(220deg)`, opacity: 0 }
        ],
        { duration: 650, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      ).onfinish = () => particle.remove();
    }
  };

  /* ========================================================================
     5. 3D PERSPECTIVE TILT & RADIAL SPOTLIGHT ON CARDS (.tilt-card)
     ======================================================================== */
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 992) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ========================================================================
     6. NATALIE ALMOSA DRAGGABLE & THROWABLE PLAYGROUND (INDEX.HTML)
     ======================================================================== */
  const canvasArea = document.getElementById('canvasArea');
  const draggableItems = document.querySelectorAll('.draggable-item');
  const btnResetCanvas = document.getElementById('btnResetCanvas');
  const btnShuffleCanvas = document.getElementById('btnShuffleCanvas');
  const btnFloatMode = document.getElementById('btnFloatMode');

  let highestZ = 40;
  let floatEnabled = true;

  if (canvasArea) {
    canvasArea.classList.add('float-enabled');
  }

  draggableItems.forEach((item) => {
    let startX = 0;
    let startY = 0;
    let currentDx = 0;
    let currentDy = 0;
    let initialDx = 0;
    let initialDy = 0;
    let isDragging = false;
    let movedDistance = 0;

    item._resetPosition = () => {
      currentDx = 0;
      currentDy = 0;
      item.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
      item.style.setProperty('--dx', '0px');
      item.style.setProperty('--dy', '0px');
      setTimeout(() => {
        item.style.transition = '';
      }, 620);
    };

    item._shufflePosition = () => {
      const randX = Math.floor(Math.random() * 110 - 55);
      const randY = Math.floor(Math.random() * 70 - 35);
      currentDx = randX;
      currentDy = randY;
      item.style.transition = 'transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)';
      item.style.setProperty('--dx', `${currentDx}px`);
      item.style.setProperty('--dy', `${currentDy}px`);
      setTimeout(() => {
        item.style.transition = '';
      }, 580);
    };

    item.addEventListener('pointerdown', (e) => {
      if (window.innerWidth < 992) return;
      if (e.button !== 0) return;

      isDragging = true;
      movedDistance = 0;
      startX = e.clientX;
      startY = e.clientY;
      initialDx = currentDx;
      initialDy = currentDy;

      highestZ += 1;
      item.style.zIndex = highestZ;
      item.classList.add('is-dragging');
      item.setPointerCapture(e.pointerId);
    });

    item.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      movedDistance = Math.hypot(deltaX, deltaY);

      currentDx = initialDx + deltaX;
      currentDy = initialDy + deltaY;

      item.style.setProperty('--dx', `${currentDx}px`);
      item.style.setProperty('--dy', `${currentDy}px`);
    });

    item.addEventListener('pointerup', (e) => {
      if (!isDragging && window.innerWidth >= 992) return;
      isDragging = false;
      item.classList.remove('is-dragging');

      try {
        if (item.hasPointerCapture(e.pointerId)) {
          item.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}

      if (movedDistance < 7) {
        const projectId = item.getAttribute('data-project-id');
        const reaction = item.getAttribute('data-reaction');

        if (projectId) {
          openProjectModal(projectId);
        } else if (reaction) {
          showReactionToast(reaction);
          window.spawnConfettiBurst(e.clientX, e.clientY, 16);
        }
      } else {
        showReactionToast('✨ Elemen digeser! Klik "Reset" atau "Acak" untuk mengatur kanvas.');
      }
    });

    item.addEventListener('click', () => {
      if (window.innerWidth < 992) {
        const projectId = item.getAttribute('data-project-id');
        if (projectId) openProjectModal(projectId);
      }
    });
  });

  btnResetCanvas?.addEventListener('click', (e) => {
    draggableItems.forEach((item) => item._resetPosition && item._resetPosition());
    showReactionToast('✨ Kanvas ditata ulang ke formasi awal!');
    window.spawnConfettiBurst(e.clientX, e.clientY, 14);
  });

  btnShuffleCanvas?.addEventListener('click', (e) => {
    draggableItems.forEach((item) => item._shufflePosition && item._shufflePosition());
    showReactionToast('🎲 Formasi elemen diacak secara kreatif!');
    window.spawnConfettiBurst(e.clientX, e.clientY, 14);
  });

  btnFloatMode?.addEventListener('click', () => {
    if (!canvasArea) return;
    floatEnabled = !floatEnabled;
    canvasArea.classList.toggle('float-enabled', floatEnabled);
    btnFloatMode.innerHTML = `<i class="bi bi-magic me-1"></i>Float: ${floatEnabled ? 'ON' : 'OFF'}`;
    showReactionToast(floatEnabled ? 'Efek melayang (Zero-Gravity) aktif ✨' : 'Efek melayang dimatikan.');
  });

  /* ========================================================================
     7. DYNAMIC PROJECT DETAIL MODAL (Works across all pages)
     ======================================================================== */
  const projectModalEl = document.getElementById('projectDetailModal');
  const projectModalInstance = projectModalEl ? new bootstrap.Modal(projectModalEl) : null;

  function openProjectModal(projectId) {
    const data = PROJECTS_DATA[projectId];
    if (!data || !projectModalInstance) return;

    document.getElementById('projectModalCategory').textContent = data.category;
    document.getElementById('projectModalTitle').textContent = data.title;

    const tagsHtml = data.tags
      .map((t) => `<span class="badge rounded-pill bg-secondary-subtle text-secondary-emphasis px-3 py-2">${t}</span>`)
      .join(' ');

    const metricsHtml = data.metrics
      .map(
        (m) => `
        <div class="col-12 col-sm-4">
          <div class="p-3 rounded-4 bg-body-tertiary text-center h-100 border">
            <div class="extra-small text-muted text-uppercase fw-bold">${m.label}</div>
            <div class="fw-extrabold text-primary mt-1">${m.value}</div>
          </div>
        </div>`
      )
      .join('');

    const highlightsHtml = data.highlights
      .map((h) => `<li class="mb-2"><i class="bi bi-check-circle-fill text-success me-2"></i>${h}</li>`)
      .join('');

    const bodyEl = document.getElementById('projectModalBody');
    bodyEl.innerHTML = `
      <p class="text-muted fw-semibold small mb-3">${data.subtitle}</p>
      <div class="d-flex flex-wrap gap-2 mb-4">${tagsHtml}</div>
      <div class="row g-3 mb-4">${metricsHtml}</div>

      <div class="mb-4">
        <h6 class="fw-bold text-uppercase extra-small tracking-wide text-muted mb-2">Ringkasan Eksekutif</h6>
        <p class="small lh-lg mb-0">${data.overview}</p>
      </div>

      <div class="mb-4">
        <h6 class="fw-bold text-uppercase extra-small tracking-wide text-muted mb-2">Detail Kontribusi &amp; Pencapaian</h6>
        <ul class="list-unstyled small mb-0">${highlightsHtml}</ul>
      </div>

      <div class="p-3 rounded-4 border bg-body-tertiary">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            <div class="extra-small fw-bold text-uppercase text-primary"><i class="bi bi-cpu me-1"></i>Live Interactive Verification</div>
            <div class="small fw-bold">${data.simTitle}</div>
          </div>
          <button type="button" class="btn btn-sm btn-primary rounded-pill px-3 fw-semibold" id="btnRunModalSim">
            <i class="bi bi-play-fill me-1"></i>${data.simActionLabel}
          </button>
        </div>
        <div class="mt-2 pt-2 border-top small font-monospace text-success d-none" id="modalSimOutput"></div>
      </div>
    `;

    const btnRunSim = document.getElementById('btnRunModalSim');
    const simOut = document.getElementById('modalSimOutput');
    if (btnRunSim && simOut) {
      btnRunSim.addEventListener('click', (e) => {
        simOut.classList.remove('d-none');
        simOut.textContent = '⏳ Mengeksekusi simulasi...';
        window.spawnConfettiBurst(e.clientX, e.clientY, 16);
        setTimeout(() => {
          simOut.textContent = data.simResultText;
        }, 350);
      });
    }

    projectModalInstance.show();
  }

  document.querySelectorAll('[data-project-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const pid = trigger.getAttribute('data-project-open');
      openProjectModal(pid);
    });
  });

  /* ========================================================================
     8. TOP-RIGHT CONTACT POPOVER & COPY EMAIL
     ======================================================================== */
  const contactPopoverBtn = document.getElementById('contactPopoverBtn');
  const contactDropdown = document.getElementById('contactDropdown');
  const btnCopyEmail = document.getElementById('btnCopyEmail');
  const copyEmailLabel = document.getElementById('copyEmailLabel');

  if (contactPopoverBtn && contactDropdown) {
    contactPopoverBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = contactDropdown.classList.toggle('show');
      contactPopoverBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!contactDropdown.contains(e.target) && e.target !== contactPopoverBtn) {
        contactDropdown.classList.remove('show');
        contactPopoverBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (btnCopyEmail && copyEmailLabel) {
    btnCopyEmail.addEventListener('click', (e) => {
      navigator.clipboard.writeText('haidirseptian5@gmail.com').then(() => {
        copyEmailLabel.textContent = 'Tersalin: haidirseptian5@gmail.com!';
        window.spawnConfettiBurst(e.clientX, e.clientY, 12);
        setTimeout(() => {
          copyEmailLabel.textContent = 'Salin Alamat Email';
        }, 2500);
      });
    });
  }

  /* ========================================================================
     9. INTERACTIVE TERMINAL SIMULATOR (ABOUT.HTML)
     ======================================================================== */
  const terminalOutput = document.getElementById('terminalOutput');
  const terminalCmdButtons = document.querySelectorAll('.terminal-cmd-btn');

  const TERMINAL_RESPONSES = {
    summary: `<div class="text-info mb-1">$ haidir --profile-summary</div>
<div class="text-white">Nama        : <span class="text-warning fw-bold">M Haidir Septian</span></div>
<div class="text-white">Pendidikan  : D3 Manajemen Informatika — Politeknik Negeri Lampung (2024 - 2027)</div>
<div class="text-white">Konsentrasi : Pengembangan Perangkat Lunak, Sistem Informasi &amp; Internet of Things</div>
<div class="text-white">IPK         : <span class="text-success fw-bold">3.66 / 4.00</span></div>
<div class="text-white">Jabatan     : Ketua Umum UKM English Club Polinela (2026 - 2027)</div>
<div class="text-white">Kontak      : haidirseptian5@gmail.com | +62 896 9945 6795 | IG: @hdrst24</div>`,

    skills: `<div class="text-info mb-1">$ haidir --list-skills --verified</div>
<div class="text-warning">[Pemrograman]  : PHP, Python, JavaScript</div>
<div class="text-success">[Basis Data]   : MySQL (Relational Schema, Security &amp; Query Optimization)</div>
<div class="text-primary-emphasis">[Pengembangan] : Web Development, Back-End System, Internet of Things (IoT), Embedded System, Prompt Engineering</div>
<div class="text-danger-emphasis">[Non-Teknis]   : Kepemimpinan, Manajemen Tim, Komunikasi Publik, Manajemen Acara</div>
<div class="text-white-50 mt-1">Status: Ready for Full-Stack / Back-End / IoT &amp; Leadership Roles.</div>`,

    awards: `<div class="text-info mb-1">$ haidir --fetch-awards --year=2025..2026</div>
<div>🏆 <span class="text-warning fw-bold">JUARA 2</span> — Embedded System Competition | TeknoCom 2026 International Competition (Universitas Teknokrat Indonesia)</div>
<div>🥉 <span class="text-info fw-bold">JUARA 3</span> — Lomba IoT ITechnoCup 2026 | HMP TIK Politeknik Negeri Jakarta</div>
<div>🏅 <span class="text-success fw-bold">JUARA HARAPAN 2</span> — Krenova Bang Radin | Pemerintah Kab. Lampung Selatan (Karya: Smart Feeder Berbasis AI)</div>
<div class="mt-1">📜 <span class="text-white">Sertifikasi Dicoding/IDCamp 2025:</span> Prompt Engineering for Software Developer • Belajar Dasar AI • AI Back-End Developer Learning Path</div>`,

    events: `<div class="text-info mb-1">$ haidir --event-track-record</div>
<div>1. <span class="text-warning fw-bold">English Proficiency Awards National 2026</span> (Penanggung Jawab)</div>
<div class="ms-3 text-white-50">• Pelaksanaan: 17-18 dan 24-25 Oktober 2026 | Target 120 Peserta Nasional TERCAPAI (100%).</div>
<div>2. <span class="text-warning fw-bold">Theatre in Motion Vol II: Aladdin Musical Drama</span> (Penanggung Jawab)</div>
<div class="ms-3 text-white-50">• Pelaksanaan: 25 Juli 2026 di GSG Polinela | Kolaborasi UKM Bidang Seni &amp; Polinela Creative.</div>
<div class="ms-3 text-success fw-bold">• Mencatat kehadiran 132 orang dari target 75 peserta (176% Melampaui Target!).</div>`
  };

  terminalCmdButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      terminalCmdButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cmd = btn.getAttribute('data-cmd');
      if (terminalOutput && TERMINAL_RESPONSES[cmd]) {
        terminalOutput.style.opacity = '0.3';
        setTimeout(() => {
          terminalOutput.innerHTML = TERMINAL_RESPONSES[cmd];
          terminalOutput.style.opacity = '1';
        }, 140);
        window.spawnConfettiBurst(e.clientX, e.clientY, 10);
      }
    });
  });

  /* ========================================================================
     10. LIVE PROJECT SIMULATORS (PROJECTS.HTML)
     ======================================================================== */
  // Simulator A: Web & MySQL CRUD Simulator
  const simSqlOutput = document.getElementById('simSqlOutput');
  const simTableBody = document.getElementById('simTableBody');
  const btnSimAddRow = document.getElementById('btnSimAddRow');
  const btnSimFilter = document.getElementById('btnSimFilter');
  const btnSimSecurity = document.getElementById('btnSimSecurity');

  let rowCounter = 104;
  btnSimAddRow?.addEventListener('click', (e) => {
    rowCounter += 1;
    if (simSqlOutput) {
      simSqlOutput.textContent = `INSERT INTO sistem_administrasi (id, modul, stack, status) VALUES (${rowCounter}, 'Auto-Report Engine', 'PHP + Python + MySQL', 'VERIFIED'); -- 4.2ms`;
    }
    if (simTableBody) {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>#${rowCounter}</td><td>Auto-Report Engine v${rowCounter - 100}</td><td><span class="badge bg-primary-subtle text-primary">PHP • Python • MySQL</span></td><td><span class="badge bg-success-subtle text-success">VERIFIED</span></td>`;
      simTableBody.prepend(tr);
    }
    window.spawnConfettiBurst(e.clientX, e.clientY, 12);
  });

  btnSimFilter?.addEventListener('click', () => {
    if (simSqlOutput) {
      simSqlOutput.textContent = `SELECT id, modul, stack, status FROM sistem_administrasi WHERE integrity_check = 'PASS' ORDER BY id DESC LIMIT 5; -- 1.8ms (Indexed)`;
    }
  });

  btnSimSecurity?.addEventListener('click', (e) => {
    if (simSqlOutput) {
      simSqlOutput.textContent = `[SECURITY AUDIT] Prepared Statements PDO Active • XSS Sanitization ON • Database Flow: 100% Structured & Secure!`;
    }
    window.spawnConfettiBurst(e.clientX, e.clientY, 12);
  });

  // Simulator B: Smart Feeder AI Simulator
  const feederDensity = document.getElementById('feederDensity');
  const feederDensityVal = document.getElementById('feederDensityVal');
  const btnRunFeederAi = document.getElementById('btnRunFeederAi');
  const feederAiResult = document.getElementById('feederAiResult');

  feederDensity?.addEventListener('input', () => {
    if (feederDensityVal) feederDensityVal.textContent = `${feederDensity.value} ekor`;
  });

  btnRunFeederAi?.addEventListener('click', (e) => {
    const count = Number(feederDensity?.value || 150);
    const grams = Math.round(count * 1.45);
    const duration = (grams / 55).toFixed(1);
    if (feederAiResult) {
      feederAiResult.classList.remove('d-none');
      feederAiResult.innerHTML = `🤖 <strong>Hasil Inferensi AI:</strong> Untuk populasi <strong>${count} ekor</strong>, takaran optimal adalah <strong>${grams} gram</strong> (Durasi katup servo IoT: <strong>${duration} detik</strong>). Data berhasil dicatat ke MySQL!`;
    }
    window.spawnConfettiBurst(e.clientX, e.clientY, 16);
  });

  // Simulator C: Embedded System & IoT Live Telemetry Canvas Wave
  const iotCanvas = document.getElementById('iotWaveCanvas');
  const btnIotBoost = document.getElementById('btnIotBoost');
  const iotTelemetryLabel = document.getElementById('iotTelemetryLabel');

  if (iotCanvas) {
    const ctx = iotCanvas.getContext('2d');
    let phase = 0;
    let freqMultiplier = 1;

    function drawWave() {
      const w = iotCanvas.width;
      const h = iotCanvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = h / 2 + Math.sin((x * 0.035 * freqMultiplier) + phase) * 26 + Math.cos((x * 0.02) - phase) * 10;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += 0.07 * freqMultiplier;
      requestAnimationFrame(drawWave);
    }
    drawWave();

    btnIotBoost?.addEventListener('click', (e) => {
      freqMultiplier = freqMultiplier === 1 ? 2.2 : 1;
      if (iotTelemetryLabel) {
        iotTelemetryLabel.textContent =
          freqMultiplier > 1
            ? '⚡ Mode High-Frequency Sampling Aktif (250Hz • Latency 4ms)'
            : '📡 Mode Normal Telemetry Aktif (100Hz • Latency 8ms)';
      }
      window.spawnConfettiBurst(e.clientX, e.clientY, 12);
    });
  }

  /* ========================================================================
     11. HRD ROLE-FIT CALCULATOR & COVER LETTER GENERATOR (CONTACT.HTML)
     ======================================================================== */
  const roleFitBtns = document.querySelectorAll('.role-fit-btn');
  const roleFitOutput = document.getElementById('roleFitOutput');
  const clCompanyInput = document.getElementById('clCompany');
  const clRoleInput = document.getElementById('clRole');
  const clCompanyPreview = document.getElementById('clCompanyPreview');
  const clCompanyPreview2 = document.getElementById('clCompanyPreview2');
  const clRolePreview = document.getElementById('clRolePreview');
  const btnCopyCoverLetter = document.getElementById('btnCopyCoverLetter');
  const coverLetterOutput = document.getElementById('coverLetterOutput');

  const ROLE_MATCH_DATA = {
    webdev: {
      score: '98%',
      roleTitle: 'Web Developer / Back-End Engineer (PHP, Python, JS, MySQL)',
      summary: 'Sangat cocok untuk tim engineering yang membutuhkan pengembang web & back-end dengan fondasi database MySQL yang kuat serta pemahaman AI modern.',
      reasons: [
        'Berpengalaman merancang & mengembangkan website serta sistem administrasi menggunakan PHP, Python, JavaScript, dan MySQL.',
        'Tersertifikasi AI Back-End Developer Learning Path & Prompt Engineering for Software Developer (Dicoding / IDCamp 2025).',
        'IPK 3.66 / 4.00 di D3 Manajemen Informatika Politeknik Negeri Lampung.'
      ]
    },
    iot: {
      score: '97%',
      roleTitle: 'IoT & Embedded System / AI Engineer',
      summary: 'Terbukti secara kompetitif melalui 3 penghargaan tingkat kabupaten, nasional, dan internasional di bidang IoT, AI, dan Embedded System.',
      reasons: [
        'Juara 2 Embedded System Competition — TeknoCom 2026 International Competition (Universitas Teknokrat Indonesia).',
        'Juara 3 Lomba IoT ITechnoCup 2026 — HMP TIK Politeknik Negeri Jakarta.',
        'Juara Harapan 2 Krenova Bang Radin — Pemkab Lampung Selatan (Karya: Smart Feeder Berbasis AI).'
      ]
    },
    leader: {
      score: '99%',
      roleTitle: 'Project Manager / Management Trainee / Event & Team Leader',
      summary: 'Kombinasi langka antara latar belakang teknis IT dan kepemimpinan organisasi puncak yang terbukti melampaui target KPI acara.',
      reasons: [
        'Ketua Umum UKM English Club Politeknik Negeri Lampung (2026–2027).',
        'Penanggung Jawab English Proficiency Awards National 2026 (17–18 & 24–25 Okt 2026) — Target 120 peserta nasional tercapai 100%.',
        'Penanggung Jawab Theatre in Motion Vol II: Aladdin Musical Drama (25 Juli 2026 di GSG Polinela) — Kehadiran 132 orang dari target 75 peserta (176% capaian!).'
      ]
    }
  };

  function updateCoverLetter() {
    const comp = clCompanyInput?.value.trim() || 'Perusahaan Bapak/Ibu';
    const role = clRoleInput?.value.trim() || 'Web Developer / Back-End Engineer';
    if (clCompanyPreview) clCompanyPreview.textContent = comp;
    if (clCompanyPreview2) clCompanyPreview2.textContent = comp;
    if (clRolePreview) clRolePreview.textContent = role;
  }

  roleFitBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      roleFitBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.getAttribute('data-role-key');
      const info = ROLE_MATCH_DATA[key];
      if (!info || !roleFitOutput) return;

      if (clRoleInput) {
        clRoleInput.value = info.roleTitle;
        updateCoverLetter();
      }

      const reasonsList = info.reasons
        .map((r) => `<li class="mb-2"><i class="bi bi-patch-check-fill text-success me-2"></i>${r}</li>`)
        .join('');

      roleFitOutput.innerHTML = `
        <div class="d-flex flex-column flex-sm-row align-items-sm-center gap-3 mb-3 pb-3 border-bottom">
          <div class="match-ring-badge flex-shrink-0">
            <span class="fs-4 lh-1">${info.score}</span>
            <span class="extra-small">MATCH</span>
          </div>
          <div>
            <span class="badge bg-success-subtle text-success-emphasis rounded-pill mb-1">Rekomendasi HRD</span>
            <h4 class="h5 fw-extrabold mb-1">${info.roleTitle}</h4>
            <p class="small text-muted mb-0">${info.summary}</p>
          </div>
        </div>
        <h6 class="extra-small fw-bold text-uppercase tracking-wide text-muted mb-2">Bukti Kompetensi &amp; Rekam Jejak Nyata:</h6>
        <ul class="list-unstyled small mb-0">${reasonsList}</ul>
      `;

      window.spawnConfettiBurst(e.clientX, e.clientY, 16);
    });
  });

  clCompanyInput?.addEventListener('input', updateCoverLetter);
  clRoleInput?.addEventListener('input', updateCoverLetter);

  btnCopyCoverLetter?.addEventListener('click', (e) => {
    if (!coverLetterOutput) return;
    navigator.clipboard.writeText(coverLetterOutput.innerText).then(() => {
      const originalHtml = btnCopyCoverLetter.innerHTML;
      btnCopyCoverLetter.innerHTML = '<i class="bi bi-check2-all me-1"></i>Teks Surat Lamaran Disalin!';
      window.spawnConfettiBurst(e.clientX, e.clientY, 14);
      setTimeout(() => {
        btnCopyCoverLetter.innerHTML = originalHtml;
      }, 2400);
    });
  });

  /* ========================================================================
     12. DIRECT WHATSAPP & EMAIL CONTACT FORM
     ======================================================================== */
  const contactForm = document.getElementById('interactiveContactForm');
  const btnSendEmail = document.getElementById('btnSendEmail');

  function getContactFormPayload() {
    const name = document.getElementById('senderName')?.value.trim() || 'Tim HRD / Rekruter';
    const org = document.getElementById('senderOrg')?.value.trim() || 'Perusahaan';
    const topic = document.getElementById('messageTopic')?.value || 'Rekrutmen / Kolaborasi';
    const msg =
      document.getElementById('senderMessage')?.value.trim() ||
      'Halo M Haidir Septian, kami tertarik mengundang Anda untuk diskusi/wawancara lebih lanjut.';
    return { name, org, topic, msg };
  }

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const { name, org, topic, msg } = getContactFormPayload();
    const text = `Halo M Haidir Septian,%0A%0ASaya *${encodeURIComponent(name)}* dari *${encodeURIComponent(org)}*.%0A*Keperluan:* ${encodeURIComponent(topic)}%0A%0A${encodeURIComponent(msg)}`;
    window.open(`https://wa.me/6289699456795?text=${text}`, '_blank', 'noopener');
  });

  btnSendEmail?.addEventListener('click', () => {
    const { name, org, topic, msg } = getContactFormPayload();
    const subject = encodeURIComponent(`[Undangan HRD / Portofolio] ${topic} - ${org}`);
    const body = encodeURIComponent(`Halo M Haidir Septian,\n\nNama: ${name}\nPerusahaan/Instansi: ${org}\nKeperluan: ${topic}\n\nPesan:\n${msg}`);
    window.location.href = `mailto:haidirseptian5@gmail.com?subject=${subject}&body=${body}`;
  });

  /* ========================================================================
     13. KEYBOARD SHORTCUT (CTRL + K) FOR HRD QUICK COMMAND PALETTE
     ======================================================================== */
  const hrdModalEl = document.getElementById('hrdQuickModal');
  const hrdModalInstance = hrdModalEl ? new bootstrap.Modal(hrdModalEl) : null;

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      if (hrdModalInstance) {
        e.preventDefault();
        hrdModalInstance.show();
      }
    }
  });

  /* ========================================================================
     14. SCROLL REVEAL & CUSTOM CURSOR
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });

    function animateCursorRing() {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursorRing);
    }
    requestAnimationFrame(animateCursorRing);

    document.querySelectorAll('a, button, .draggable-item, .tilt-card, .role-fit-btn').forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }
});
