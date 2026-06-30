/* ============================================================
   CWA SCIENCE CLASSES — Main JS
   3D background, navbar, marquee, batches, modal, result, reveals
   ============================================================ */

/* ---------- PRELOADER ---------- */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('preloader')?.classList.add('hide'), 700);
});

/* ---------- YEAR ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- NAVBAR ---------- */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  // active link by section
  const sections = ['home','about','batches','result','contact'];
  let cur = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) cur = id;
  });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
});

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navMenu.classList.toggle('open');
});
navLinks.forEach(l => l.addEventListener('click', () => {
  navToggle.classList.remove('open');
  navMenu.classList.remove('open');
}));

/* ---------- NOTICE MARQUEE ---------- */
(() => {
  const c = document.getElementById('noticeContent');
  if (!c) return;
  const html = NOTICES.map(n => `<span><i class="fas fa-star"></i> ${n}</span>`).join('');
  c.innerHTML = html + html; // duplicate for smooth loop
})();

/* ---------- BATCHES ---------- */
(() => {
  const grid = document.getElementById('batchGrid');
  if (!grid) return;
  grid.innerHTML = BATCHES.map(b => `
    <div class="batch-card reveal" data-id="${b.id}">
      <div class="batch-icon"><i class="fas ${b.icon}"></i></div>
      <h3>${b.title}</h3>
      <div class="batch-sub">${b.sub}</div>
      <p>${b.desc}</p>
      <div class="batch-meta">
        <span><i class="fas fa-video"></i> ${b.videos.length} Videos</span>
        <span><i class="fas fa-file-pdf"></i> ${b.pdfs.length} PDFs</span>
      </div>
      <span class="batch-open">Open Batch <i class="fas fa-arrow-right"></i></span>
    </div>
  `).join('');

  grid.querySelectorAll('.batch-card').forEach(card => {
    card.addEventListener('click', () => openBatch(card.dataset.id));
  });
})();

/* ---------- BATCH MODAL ---------- */
const modal = document.getElementById('batchModal');
const modalTitle = document.getElementById('modalTitle');
const tabVideo = document.getElementById('tab-video');
const tabPdf = document.getElementById('tab-pdf');

function openBatch(id) {
  const b = BATCHES.find(x => x.id === id);
  if (!b) return;
  modalTitle.textContent = b.title;

  tabVideo.innerHTML = b.videos.map(v => `
    <a class="res-item v" href="${v.url}" target="_blank">
      <div class="ri-icon"><i class="fas fa-play"></i></div>
      <div class="ri-info"><h4>${v.title}</h4><small><i class="far fa-clock"></i> ${v.dur}</small></div>
      <div class="ri-go"><i class="fas fa-chevron-right"></i></div>
    </a>`).join('');

  tabPdf.innerHTML = b.pdfs.map(p => `
    <a class="res-item p" href="${p.url}" target="_blank">
      <div class="ri-icon"><i class="fas fa-file-pdf"></i></div>
      <div class="ri-info"><h4>${p.title}</h4><small><i class="fas fa-download"></i> ${p.size}</small></div>
      <div class="ri-go"><i class="fas fa-download"></i></div>
    </a>`).join('');

  // reset tabs to video
  setTab('video');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

function setTab(name) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p.id === 'tab-' + name));
}
document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));

/* ---------- RESULT FORM ---------- */
const resultForm = document.getElementById('resultForm');
const resultOutput = document.getElementById('resultOutput');

resultForm.addEventListener('submit', e => {
  e.preventDefault();
  const cls = document.getElementById('rClass').value;
  const mob = document.getElementById('rMobile').value.trim();

  if (!/^\d{10}$/.test(mob)) {
    resultOutput.innerHTML = `<div class="result-msg err"><i class="fas fa-exclamation-circle"></i> Kripya sahi 10-digit mobile number daalein.</div>`;
    return;
  }

  const key = `${cls}-${mob}`;
  const r = RESULTS[key];

  if (!r) {
    resultOutput.innerHTML = `<div class="result-msg err">
      <i class="fas fa-circle-info"></i> Is Class + Mobile number ka koi result nahi mila.<br/>
      <small style="font-weight:500">Demo: Class 10, Mobile 0000000000 try karein.</small>
    </div>`;
    return;
  }

  const subs = Object.keys(r.marks);
  const total = subs.reduce((s, k) => s + r.marks[k], 0);
  const maxTotal = r.max * subs.length;
  const pct = Math.round((total / maxTotal) * 100);
  const grade = pct >= 90 ? 'A+' : pct >= 75 ? 'A' : pct >= 60 ? 'B' : pct >= 40 ? 'C' : 'D';
  const gradeColor = pct >= 75 ? '#1bbf6a' : pct >= 40 ? '#ff8a00' : '#e0245e';

  resultOutput.innerHTML = `
    <div class="result-sheet">
      <div class="rs-head">
        <h3>${r.name}</h3>
        <small>Roll: ${r.roll} • Class ${cls} • ${r.testName}</small>
      </div>
      <div class="rs-body">
        ${subs.map(k => `<div class="rs-row"><span>${k}</span><span>${r.marks[k]} / ${r.max}</span></div>`).join('')}
        <div class="rs-row"><span>Total</span><span>${total} / ${maxTotal}</span></div>
        <div class="rs-total">
          <div class="big">${pct}%</div>
          <span class="rs-grade" style="background:${gradeColor}">Grade ${grade}</span>
        </div>
      </div>
    </div>`;
});

/* ---------- COUNTER ANIMATION ---------- */
function animateCounters() {
  document.querySelectorAll('.num').forEach(el => {
    const target = +el.dataset.target;
    let cur = 0;
    const step = Math.max(1, target / 60);
    const tick = () => {
      cur += step;
      if (cur < target) { el.textContent = Math.floor(cur); requestAnimationFrame(tick); }
      else el.textContent = target + (target >= 100 ? '' : '+');
    };
    tick();
  });
}

/* ---------- REVEAL ON SCROLL ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.15 });

window.addEventListener('load', () => {
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  let counted = false;
  const heroIO = new IntersectionObserver(en => {
    if (en[0].isIntersecting && !counted) { counted = true; animateCounters(); }
  });
  heroIO.observe(document.querySelector('.hero-stats'));
});

/* ============================================================
   THREE.JS — 3D ANIMATED BACKGROUND (white theme)
   Floating science particles + molecule-like network
   ============================================================ */
(function init3D() {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('bg3d');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 1000);
  camera.position.z = 60;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  // colorful spheres (molecules)
  const palette = [0x5b2bff, 0x9d4dff, 0x00d4ff, 0xff3d81, 0xff8a00];
  const group = new THREE.Group();
  const COUNT = innerWidth < 600 ? 22 : 42;
  const nodes = [];

  for (let i = 0; i < COUNT; i++) {
    const geo = new THREE.SphereGeometry(Math.random() * 1.2 + 0.6, 16, 16);
    const mat = new THREE.MeshBasicMaterial({
      color: palette[i % palette.length],
      transparent: true, opacity: 0.85
    });
    const m = new THREE.Mesh(geo, mat);
    m.position.set((Math.random() - 0.5) * 110, (Math.random() - 0.5) * 80, (Math.random() - 0.5) * 60);
    m.userData.v = new THREE.Vector3((Math.random() - 0.5) * 0.05, (Math.random() - 0.5) * 0.05, (Math.random() - 0.5) * 0.05);
    group.add(m);
    nodes.push(m);
  }
  scene.add(group);

  // connecting lines (network)
  const lineMat = new THREE.LineBasicMaterial({ color: 0x9d4dff, transparent: true, opacity: 0.12 });
  let lineMesh = null;

  function buildLines() {
    if (lineMesh) group.remove(lineMesh);
    const pts = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].position.distanceTo(nodes[j].position) < 26) {
          pts.push(nodes[i].position.clone(), nodes[j].position.clone());
        }
      }
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    lineMesh = new THREE.LineSegments(geo, lineMat);
    group.add(lineMesh);
  }

  // mouse parallax
  let mx = 0, my = 0;
  window.addEventListener('mousemove', e => {
    mx = (e.clientX / innerWidth - 0.5);
    my = (e.clientY / innerHeight - 0.5);
  });

  let frame = 0;
  function animate() {
    requestAnimationFrame(animate);
    frame++;
    nodes.forEach(n => {
      n.position.add(n.userData.v);
      ['x', 'y', 'z'].forEach((ax, i) => {
        const lim = [55, 40, 30][i];
        if (n.position[ax] > lim || n.position[ax] < -lim) n.userData.v[ax] *= -1;
      });
    });
    if (frame % 12 === 0) buildLines();

    group.rotation.y += 0.0008;
    group.rotation.x += 0.0004;
    camera.position.x += (mx * 14 - camera.position.x) * 0.04;
    camera.position.y += (-my * 10 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });
})();
