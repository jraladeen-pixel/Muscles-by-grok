// Muscle Map PWA - Interactive Anatomy
const frontHotspots = [
  { name: "Neck", desc: "Cervical region / Sternocleidomastoid", x: 38, y: 6, w: 24, h: 8 },
  { name: "Shoulders", desc: "Deltoids", x: 18, y: 12, w: 64, h: 9 },
  { name: "Chest", desc: "Pectoralis major", x: 28, y: 20, w: 44, h: 12 },
  { name: "Biceps", desc: "Biceps brachii", x: 12, y: 22, w: 14, h: 14 },
  { name: "Biceps", desc: "Biceps brachii", x: 74, y: 22, w: 14, h: 14 },
  { name: "Forearms", desc: "Forearm flexors / extensors", x: 8, y: 36, w: 12, h: 12 },
  { name: "Forearms", desc: "Forearm flexors / extensors", x: 80, y: 36, w: 12, h: 12 },
  { name: "Abs", desc: "Rectus abdominis", x: 36, y: 32, w: 28, h: 16 },
  { name: "Obliques", desc: "External & internal obliques", x: 20, y: 32, w: 14, h: 16 },
  { name: "Obliques", desc: "External & internal obliques", x: 66, y: 32, w: 14, h: 16 },
  { name: "Hip Flexors", desc: "Iliopsoas / Rectus femoris", x: 32, y: 48, w: 36, h: 8 },
  { name: "Quads", desc: "Quadriceps femoris", x: 28, y: 55, w: 18, h: 20 },
  { name: "Quads", desc: "Quadriceps femoris", x: 54, y: 55, w: 18, h: 20 },
  { name: "Adductors", desc: "Inner thigh adductors", x: 40, y: 58, w: 20, h: 14 },
  { name: "Abductors", desc: "Gluteus medius / outer hip", x: 18, y: 50, w: 12, h: 12 },
  { name: "Abductors", desc: "Gluteus medius / outer hip", x: 70, y: 50, w: 12, h: 12 },
  { name: "Palmar Fascia", desc: "Palm of the hand", x: 4, y: 48, w: 10, h: 8 },
  { name: "Palmar Fascia", desc: "Palm of the hand", x: 86, y: 48, w: 10, h: 8 }
];

const backHotspots = [
  { name: "Traps", desc: "Trapezius", x: 30, y: 8, w: 40, h: 12 },
  { name: "Upper Back", desc: "Rhomboids / Upper erectors", x: 25, y: 18, w: 50, h: 10 },
  { name: "Lats", desc: "Latissimus dorsi", x: 18, y: 26, w: 64, h: 14 },
  { name: "Lower Back", desc: "Erector spinae / Lumbar", x: 35, y: 38, w: 30, h: 10 },
  { name: "Triceps", desc: "Triceps brachii", x: 10, y: 22, w: 14, h: 14 },
  { name: "Triceps", desc: "Triceps brachii", x: 76, y: 22, w: 14, h: 14 },
  { name: "Glutes", desc: "Gluteus maximus", x: 28, y: 46, w: 44, h: 12 },
  { name: "Hamstrings", desc: "Hamstring group", x: 28, y: 58, w: 18, h: 16 },
  { name: "Hamstrings", desc: "Hamstring group", x: 54, y: 58, w: 18, h: 16 },
  { name: "IT Band", desc: "Iliotibial band", x: 18, y: 55, w: 10, h: 18 },
  { name: "IT Band", desc: "Iliotibial band", x: 72, y: 55, w: 10, h: 18 },
  { name: "Calves", desc: "Gastrocnemius / Soleus", x: 32, y: 76, w: 14, h: 12 },
  { name: "Calves", desc: "Gastrocnemius / Soleus", x: 54, y: 76, w: 14, h: 12 },
  { name: "Plantar Fascia", desc: "Sole of the foot", x: 30, y: 90, w: 16, h: 6 },
  { name: "Plantar Fascia", desc: "Sole of the foot", x: 54, y: 90, w: 16, h: 6 }
];

let currentView = 'front';
let toastTimer = null;

function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function showToast(name, desc) {
  const toast = $('#toast');
  toast.innerHTML = `${name}<span class="sub">${desc || ''}</span>`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

function createHotspots(container, spots) {
  // Clear existing
  container.querySelectorAll('.hotspot').forEach(el => el.remove());

  spots.forEach(spot => {
    const el = document.createElement('div');
    el.className = 'hotspot';
    el.style.left = spot.x + '%';
    el.style.top = spot.y + '%';
    el.style.width = spot.w + '%';
    el.style.height = spot.h + '%';
    el.dataset.name = spot.name;
    el.dataset.desc = spot.desc || '';

    el.addEventListener('click', (e) => {
      e.stopPropagation();
      el.classList.add('pressed');
      setTimeout(() => el.classList.remove('pressed'), 200);
      showToast(spot.name, spot.desc);
    });

    // Touch feedback
    el.addEventListener('touchstart', () => el.classList.add('pressed'), {passive: true});
    el.addEventListener('touchend', () => setTimeout(() => el.classList.remove('pressed'), 150), {passive: true});

    container.appendChild(el);
  });
}

function switchView(view) {
  currentView = view;
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.view === view));
  $$('.image-container').forEach(c => c.classList.toggle('active', c.dataset.view === view));

  const container = $(`.image-container[data-view="${view}"]`);
  const spots = view === 'front' ? frontHotspots : backHotspots;
  createHotspots(container, spots);
}

function init() {
  // Tabs
  $$('.tab').forEach(tab => {
    tab.addEventListener('click', () => switchView(tab.dataset.view));
  });

  // Initial view
  switchView('front');

  // Register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(console.error);
  }

  // Optional: install prompt
  let deferredPrompt;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const banner = $('#install-banner');
    if (banner) {
      banner.classList.add('show');
      $('#install-btn').onclick = async () => {
        banner.classList.remove('show');
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
      };
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
