/* ============================================
   StudyBuddy — Shared Core (theme, toast, data)
   ============================================ */

// ---------- Theme ----------
(function initTheme() {
  const saved = window.__sbTheme || 'light';
  document.documentElement.setAttribute('data-theme', saved);
})();

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  window.__sbTheme = next;
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.innerHTML = next === 'dark' ? ICONS.sun : ICONS.moon;
  });
}

const ICONS = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.innerHTML = document.documentElement.getAttribute('data-theme') === 'dark' ? ICONS.sun : ICONS.moon;
    btn.addEventListener('click', toggleTheme);
  });
});

// ---------- Toast ----------
let toastTimer;
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg> ${message}`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ---------- Demo Data Store (in-memory only, resets on reload) ----------
const SB = {
  currentUser: {
    name: 'سامر خالد',
    initials: 'سخ',
    major: 'هندسة برمجيات',
    year: 'سنة ثالثة',
    color: '#c4683f'
  },

  subjects: [
    { id: 'algo', name: 'خوارزميات وبنى بيانات', icon: '⌘', color: '#c4683f' },
    { id: 'db',   name: 'قواعد بيانات',         icon: '◫', color: '#5b8a6b' },
    { id: 'os',   name: 'نظم تشغيل',            icon: '◐', color: '#4a7ba6' },
    { id: 'calc', name: 'تفاضل وتكامل 2',        icon: '∫', color: '#a35bb0' },
    { id: 'net',  name: 'شبكات حاسوب',          icon: '◈', color: '#b5894a' },
    { id: 'ai',   name: 'ذكاء اصطناعي',          icon: '✦', color: '#5ba8a0' }
  ],

  peers: [
    { id: 1, name: 'لين عودة', initials: 'لع', subject: 'algo', status: 'online', note: 'تحضير لمتحان الخميس', color: '#c4683f' },
    { id: 2, name: 'يزن أبو حمدة', initials: 'يح', subject: 'db', status: 'online', note: 'مشروع SQL الأخير', color: '#5b8a6b' },
    { id: 3, name: 'رهف الشريف', initials: 'رش', subject: 'algo', status: 'studying', note: 'حل أسئلة Dynamic Programming', color: '#4a7ba6' },
    { id: 4, name: 'عمر دودين', initials: 'عد', subject: 'os', status: 'online', note: 'مراجعة Process Scheduling', color: '#a35bb0' },
    { id: 5, name: 'ميس قعدان', initials: 'مق', subject: 'calc', status: 'studying', note: 'تمارين التكامل الثلاثي', color: '#b5894a' },
    { id: 6, name: 'حمزة نصار', initials: 'حن', subject: 'net', status: 'online', note: 'مراجعة طبقات OSI', color: '#5ba8a0' },
    { id: 7, name: 'دانة فريحات', initials: 'دف', subject: 'ai', status: 'online', note: 'مشروع Neural Network بسيط', color: '#c4683f' },
    { id: 8, name: 'زيد مساعدة', initials: 'زم', subject: 'db', status: 'studying', note: 'تصميم ER Diagram', color: '#5b8a6b' }
  ],

  rooms: [
    { id: 'r1', name: 'غرفة خوارزميات — مراجعة شاملة', subject: 'algo', members: 4, capacity: 6 },
    { id: 'r2', name: 'مذاكرة قواعد بيانات هادئة', subject: 'db', members: 2, capacity: 4 },
    { id: 'r3', name: 'تحدي حل مسائل OS', subject: 'os', members: 5, capacity: 5 }
  ],

  // simple state for create-room flow / matching demo
  myTasks: [
    { id: 't1', text: 'حل تمارين الفصل 6 — Dynamic Programming', done: false },
    { id: 't2', text: 'مراجعة سلايدات المحاضرة 9', done: true },
    { id: 't3', text: 'تلخيص Hash Tables', done: false }
  ]
};

function subjectById(id) {
  return SB.subjects.find(s => s.id === id);
}

function initialsAvatar(initials, color, size = 38) {
  return `<div class="avatar" style="width:${size}px;height:${size}px;background:${color};font-size:${size * 0.38}px">${initials}</div>`;
}

// ---------- Mobile nav ----------
function setupMobileNav() {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.innerHTML = ICONS.menu;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('mobile-open');
    toggle.setAttribute('aria-expanded', open);
  });
}
document.addEventListener('DOMContentLoaded', setupMobileNav);
