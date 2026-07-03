// ============================================================
// SHARDS OF ADONALSIUM — Homepage interactivity
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initToastActions();
  initQuestCountdown();
});

// ---------- sidebar navigation ----------
function initNav() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const section = item.dataset.nav;
      if (section !== 'home') {
        showToast(`${capitalize(section)} is coming soon!`);
      }
    });
  });
}

// ---------- buttons that lead to unbuilt sub-pages ----------
function initToastActions() {
  const playNow = document.getElementById('playNowBtn');
  if (playNow) {
    playNow.addEventListener('click', () => {
      document.querySelector('.mode-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  document.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
      const mode = card.dataset.mode;
      showToast(`${labelForMode(mode)} is coming soon!`);
    });
  });

  document.querySelectorAll('.copy-deck-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const deckName = btn.closest('.deck-card')?.querySelector('h4')?.textContent;
      showToast(`"${titleCase(deckName)}" copied to your decks!`);
    });
  });

  document.querySelectorAll('.footer-link, .panel-link, .view-shard-btn').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Coming soon!');
    });
  });
}

function labelForMode(mode) {
  const map = {
    'vs-player': 'VS Player',
    'vs-ai': 'VS AI',
    'custom': 'Custom Game',
    'tutorial': 'Tutorial',
  };
  return map[mode] || 'This mode';
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

function titleCase(str) {
  return (str || '').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
}

// ---------- toast ----------
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ---------- quest refresh countdown ----------
function initQuestCountdown() {
  const el = document.getElementById('questTimer');
  if (!el) return;

  let totalSeconds = 14 * 3600 + 32 * 60;

  setInterval(() => {
    totalSeconds = Math.max(0, totalSeconds - 60);
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    el.textContent = `${h}h ${m}m`;
  }, 60000);
}
