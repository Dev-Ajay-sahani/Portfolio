/* ══════════════════════════════════════════════════════════════
   Math∞Suite — Core Utilities, Shell, Drawers & Shortcuts
══════════════════════════════════════════════════════════════ */

// ── Math & Formatting Helpers ──
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffleArr(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randNDigit(n) {
  if (n === 1) return rand(1, 9);
  const min = Math.pow(10, n - 1);
  const max = Math.pow(10, n) - 1;
  return rand(min, max);
}

function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function fmtNum(n, maxDec = 2) {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(maxDec));
  return rounded.toLocaleString('en-IN', { maximumFractionDigits: maxDec });
}

function fmtSignedPct(n, maxDec = 2) {
  const r = Number(n.toFixed(maxDec));
  if (Math.abs(r) < 1e-9) return '0%';
  const sign = r > 0 ? '+' : '−';
  return `${sign}${Math.abs(r).toFixed(maxDec).replace(/\.?0+$/, '')}%`;
}

function toMixedPctString(num, den) {
  const wholePct = Math.floor((num * 100) / den);
  const rem = (num * 100) % den;
  if (rem === 0) return `${wholePct}%`;
  const g = gcd(rem, den);
  const rn = rem / g;
  const rd = den / g;
  const sups = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹' };
  const subs = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉' };
  const supStr = String(rn).split('').map(c => sups[c] || c).join('');
  const subStr = String(rd).split('').map(c => subs[c] || c).join('');
  return `${wholePct}${supStr}⁄${subStr}%`;
}

function toDecPctString(num, den) {
  const val = (num * 100) / den;
  return `${Number(val.toFixed(2))}%`;
}

function fracKey(num, den) {
  const g = gcd(num, den);
  return `${num / g}/${den / g}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Storage & Session Stats ──
const STORAGE_KEY = 'math_suite_v2_state';
const appState = {
  theme: 'dark',
  sound: true,
  lastOp: 'add',
  stats: { solved: 0, correct: 0, answered: 0, streak: 0, bestStreak: 0 },
  scratchText: '',
  weakMcqKeys: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.theme) appState.theme = saved.theme;
    if (typeof saved.sound === 'boolean') appState.sound = saved.sound;
    if (saved.lastOp) appState.lastOp = saved.lastOp;
    if (saved.stats) appState.stats = { ...appState.stats, ...saved.stats };
    if (typeof saved.scratchText === 'string') appState.scratchText = saved.scratchText;
    if (Array.isArray(saved.weakMcqKeys)) appState.weakMcqKeys = saved.weakMcqKeys;
  } catch (_) {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (_) {}
}

function recordAttempt(isCorrect) {
  appState.stats.solved++;
  appState.stats.answered++;
  if (isCorrect) {
    appState.stats.correct++;
    appState.stats.streak++;
    if (appState.stats.streak > appState.stats.bestStreak) {
      appState.stats.bestStreak = appState.stats.streak;
    }
    playTone('ok');
  } else {
    appState.stats.streak = 0;
    playTone('bad');
  }
  updateStatsUI();
  saveState();
}

function updateStatsUI() {
  const s = appState.stats;
  const elSolved = document.getElementById('statSolved');
  const elStreak = document.getElementById('statStreak');
  const elAcc = document.getElementById('statAcc');
  if (elSolved) elSolved.textContent = s.solved;
  if (elStreak) elStreak.textContent = s.streak;
  if (elAcc) {
    elAcc.textContent = s.answered > 0
      ? Math.round((s.correct / s.answered) * 100) + '%'
      : '—';
  }
}

function resetSessionStats() {
  appState.stats = { solved: 0, correct: 0, answered: 0, streak: 0, bestStreak: 0 };
  updateStatsUI();
  saveState();
  showToast('Session stats reset');
}

// ── Optional Sound Feedback (Web Audio API) ──
let audioCtx = null;
function playTone(type) {
  if (!appState.sound) return;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (type === 'ok') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.08);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.17);
    } else if (type === 'bad') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.linearRampToValueAtTime(170, now + 0.14);
      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.19);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.08);
    }
  } catch (_) {}
}

function toggleSound() {
  appState.sound = !appState.sound;
  updateUtilityBtns();
  saveState();
  showToast(appState.sound ? 'Sound effects ON' : 'Sound effects OFF');
}

// ── Theme Toggle ──
function applyTheme() {
  document.documentElement.setAttribute('data-theme', appState.theme);
  updateUtilityBtns();
}

function toggleTheme() {
  document.documentElement.classList.add('theme-switching');
  appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
  // Flush style recalculation before re-enabling hover transitions
  void document.documentElement.offsetHeight;
  requestAnimationFrame(() => {
    document.documentElement.classList.remove('theme-switching');
  });
  showToast(appState.theme === 'light' ? 'Light theme active' : 'Dark theme active');
}

function updateUtilityBtns() {
  const thBtn = document.getElementById('themeBtn');
  if (thBtn) thBtn.textContent = appState.theme === 'light' ? '🌙' : '☀️';
  const sndBtn = document.getElementById('soundBtn');
  if (sndBtn) sndBtn.textContent = appState.sound ? '🔊' : '🔇';
}

// ── Toast ──
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

// ── Print Sheet ──
function printWorksheet() {
  window.print();
}

// ── Stopwatch ──
let swMs = 0, swRunning = false, swTimer = null;

function swFmt(ms) {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const t = Math.floor((ms % 1000) / 100);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${t}`;
}

function swToggle() {
  const btn = document.getElementById('swStartBtn');
  const disp = document.getElementById('swDisplay');
  if (!swRunning) {
    swRunning = true;
    swTimer = setInterval(() => {
      swMs += 100;
      disp.textContent = swFmt(swMs);
    }, 100);
    btn.textContent = '⏸ Pause';
    btn.classList.add('active');
    disp.classList.add('run');
  } else {
    swRunning = false;
    clearInterval(swTimer);
    btn.textContent = '▶ Resume';
    btn.classList.remove('active');
    disp.classList.remove('run');
  }
}

function swReset() {
  swRunning = false;
  clearInterval(swTimer);
  swMs = 0;
  document.getElementById('swDisplay').textContent = '00:00.0';
  document.getElementById('swDisplay').classList.remove('run');
  document.getElementById('swStartBtn').textContent = '▶ Start';
  document.getElementById('swStartBtn').classList.remove('active');
}

// ── Operation / Tab Switching ──
let currentOp = 'add';

function switchOp(op) {
  const panel = document.getElementById('op-' + op);
  if (!panel) op = 'add';
  currentOp = op;
  appState.lastOp = op;
  saveState();

  closeMobileSidebars();
  document.querySelectorAll('.op-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.op-panel').forEach(p => p.classList.remove('active'));
  const tab = document.querySelector(`.op-tab.${op}`);
  if (tab) {
    tab.classList.add('active');
    tab.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
  }
  document.getElementById('op-' + op).classList.add('active');

  if (op === 'sq' && typeof sqRenderGrid === 'function') sqRenderGrid();
  if (op === 'ved' && typeof vedicEnsureRendered === 'function') vedicEnsureRendered();
  if (op === 'simp' && typeof simpEnsureRendered === 'function') simpEnsureRendered();
  if (op === 'pct' && typeof pctEnsureRendered === 'function') pctEnsureRendered();
  if (op === 'mcq' && typeof mcqEnsureRendered === 'function') mcqEnsureRendered();
}

// ── Mobile Sidebar Toggle ──
function toggleMobileSidebar(panelId) {
  const panel = document.getElementById(panelId);
  if (!panel) return;
  const sb = panel.querySelector('.sidebar');
  if (sb) sb.classList.toggle('mobile-open');
}

function closeMobileSidebars() {
  document.querySelectorAll('.sidebar.mobile-open').forEach(el => el.classList.remove('mobile-open'));
}

// ── Slide-Over Drawers & Modals ──
function openDrawer(id) {
  closeAllOverlays();
  document.getElementById('drawerBackdrop').classList.add('open');
  document.getElementById(id).classList.add('open');
  if (id === 'refDrawer') renderRefDrawerTab(currentRefTab);
  if (id === 'scratchDrawer') initScratchCanvasSize();
}

function openModal(id) {
  closeAllOverlays();
  document.getElementById('drawerBackdrop').classList.add('open');
  document.getElementById(id).classList.add('open');
}

function closeAllOverlays() {
  document.getElementById('drawerBackdrop').classList.remove('open');
  document.querySelectorAll('.drawer.open').forEach(d => d.classList.remove('open'));
  document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open'));
}

// ── Reference Cheat Sheet Drawer ──
let currentRefTab = 'frac';

function buildFracRefHtml() {
  const rows1 = [], rows2 = [], rows3 = [];
  const multNotes = {
    2:'50%', 3:'2/3=66⅔%', 4:'3/4=75%', 5:'2/5=40%, 3/5=60%', 6:'5/6=83⅓%',
    7:'2/7=28.57%, 3/7=42.86%', 8:'3/8=37.5%, 5/8=62.5%, 7/8=87.5%',
    9:'2/9=22.22%, 4/9=44.44%', 11:'2/11=18.18%, 3/11=27.27%',
    12:'5/12=41.67%, 7/12=58.33%', 15:'2/15=13.33%, 4/15=26.67%',
    16:'3/16=18.75%, 5/16=31.25%',
  };
  for (let d = 1; d <= 9; d++) rows1.push(`<tr><td style="color:var(--pct);font-weight:700">1/${d}</td><td>${toDecPctString(1,d)}</td><td>${toMixedPctString(1,d)}</td></tr>`);
  for (let d = 10; d <= 18; d++) rows2.push(`<tr><td style="color:var(--pct);font-weight:700">1/${d}</td><td>${toDecPctString(1,d)}</td><td>${toMixedPctString(1,d)}</td></tr>`);
  for (let d = 19; d <= 25; d++) rows3.push(`<tr><td style="color:var(--pct);font-weight:700">1/${d}</td><td>${toDecPctString(1,d)}</td><td>${toMixedPctString(1,d)}</td></tr>`);
  const keyMults = [['3/8','37.5%','37½%'],['5/8','62.5%','62½%'],['7/8','87.5%','87½%'],['5/6','83.33%','83⅓%'],['4/7','57.14%','57¹⁄₇%'],['7/12','58.33%','58⅓%']];
  keyMults.forEach(([f, dec, mix]) => rows3.push(`<tr><td style="color:var(--mcq);font-weight:700">${f}</td><td>${dec}</td><td>${mix}</td></tr>`));
  void multNotes;
  return `<div class="ref-matrix-3">
    <div class="ref-col-card"><table class="ref-table"><thead><tr><th>1/1–1/9</th><th>Dec %</th><th>Mixed %</th></tr></thead><tbody>${rows1.join('')}</tbody></table></div>
    <div class="ref-col-card"><table class="ref-table"><thead><tr><th>1/10–1/18</th><th>Dec %</th><th>Mixed %</th></tr></thead><tbody>${rows2.join('')}</tbody></table></div>
    <div class="ref-col-card"><table class="ref-table"><thead><tr><th>1/19–1/25 &amp; Key</th><th>Dec %</th><th>Mixed %</th></tr></thead><tbody>${rows3.join('')}</tbody></table></div>
  </div>`;
}

function renderRefDrawerTab(tab) {
  currentRefTab = tab;
  document.querySelectorAll('#refDrawerTabs .pill-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.rtab === tab);
  });
  const body = document.getElementById('refDrawerBody');
  if (!body) return;

  if (tab === 'frac') {
    body.innerHTML = buildFracRefHtml();
  } else if (tab === 'succ') {
    body.innerHTML = `
      <div class="ref-formula-box">
        <strong>1. Ratio Method (Fastest for 3–7 Changes!)</strong><br>
        Convert each % change to a fraction <code>a/b</code>.<br>
        • Increase <code>+a/b</code> → ratio <code>b : (b + a)</code><br>
        • Decrease <code>−a/b</code> → ratio <code>b : (b − a)</code><br>
        Multiply all left sides (Initial) and all right sides (Final), <strong>cross-cancel</strong> common factors, then compute <code>(Final − Initial) / Initial × 100%</code>.
      </div>
      <div class="ref-formula-box" style="border-left-color:var(--mul)">
        <strong>2. Two-Step Formula (Quick Check)</strong><br>
        Net % = <code>a + b + (a × b) / 100</code><br>
        • Example: <code>+20%</code> then <code>−10%</code> → <code>20 − 10 − 2 = +8%</code><br>
        • Equal ±x%: Always a loss of <code>x² / 100 %</code>!
      </div>
      <div class="ref-formula-box" style="border-left-color:var(--div)">
        <strong>3. Multiplier Check</strong><br>
        Final = <code>Base × (1 + r₁/100) × (1 + r₂/100) × … × (1 + rₙ/100)</code><br>
        Example: <code>+25%, −20%, +10%</code> → <code>(5/4)×(4/5)×(11/10) = 11/10 = +10%</code>!
      </div>
      <div class="ref-formula-box" style="border-left-color:var(--add)">
        <strong>4. Base Splitting (% Inc/Dec)</strong><br>
        To find <code>18%</code> of <code>850</code>: <code>10% = 85</code>, <code>5% = 42.5</code>, <code>3% = 25.5</code> → <code>153</code>.<br>
        <code>+18%</code> = <code>850 + 153 = 1003</code>.
      </div>`;
  } else if (tab === 'sq') {
    let html = `<div class="ref-grid">`;
    for (let i = 1; i <= 30; i++) {
      html += `<div class="ref-tile"><span class="ref-frac">${i}²</span><span class="ref-pct">${i * i}</span></div>`;
    }
    html += `</div>`;
    body.innerHTML = html;
  } else if (tab === 'cb') {
    let html = `<div class="ref-grid">`;
    for (let i = 1; i <= 20; i++) {
      html += `<div class="ref-tile"><span class="ref-frac" style="color:var(--mul)">${i}³</span><span class="ref-pct">${(i * i * i).toLocaleString('en-IN')}</span></div>`;
    }
    html += `</div>`;
    body.innerHTML = html;
  }
}

// ── Scratchpad (Text + Freehand Canvas) ──
let scratchMode = 'text';
let drawing = false;
let lastPt = null;

function setScratchMode(mode) {
  scratchMode = mode;
  document.querySelectorAll('#scratchModeTabs .pill-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.smode === mode);
  });
  document.getElementById('scratchTextWrap').classList.toggle('hidden', mode !== 'text');
  document.getElementById('scratchDrawWrap').classList.toggle('hidden', mode !== 'draw');
  if (mode === 'draw') initScratchCanvasSize();
}

function initScratchText() {
  const ta = document.getElementById('scratchTextarea');
  if (!ta) return;
  ta.value = appState.scratchText || '';
  ta.addEventListener('input', () => {
    appState.scratchText = ta.value;
    saveState();
  });
}

function clearScratch() {
  if (scratchMode === 'text') {
    const ta = document.getElementById('scratchTextarea');
    ta.value = '';
    appState.scratchText = '';
    saveState();
  } else {
    const canvas = document.getElementById('scratchCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  showToast('Scratchpad cleared');
}

function initScratchCanvasSize() {
  const canvas = document.getElementById('scratchCanvas');
  if (!canvas || canvas.dataset.init === '1') return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 10) return;
  canvas.width = Math.floor(rect.width * (window.devicePixelRatio || 1));
  canvas.height = Math.floor(Math.max(320, rect.height) * (window.devicePixelRatio || 1));
  const ctx = canvas.getContext('2d');
  ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  canvas.dataset.init = '1';

  const getPos = (e) => {
    const r = canvas.getBoundingClientRect();
    const src = e.touches ? e.touches[0] : e;
    return { x: src.clientX - r.left, y: src.clientY - r.top };
  };
  const start = (e) => {
    e.preventDefault();
    drawing = true;
    lastPt = getPos(e);
    ctx.strokeStyle = appState.theme === 'light' ? '#0f172a' : '#2dd4bf';
  };
  const move = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const pt = getPos(e);
    ctx.beginPath();
    ctx.moveTo(lastPt.x, lastPt.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPt = pt;
  };
  const end = () => { drawing = false; lastPt = null; };

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', end);
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  window.addEventListener('touchend', end);
}

// ── Global Keyboard Shortcuts ──
let lastSpacePress = 0;
const DOUBLE_SPACE_MS = 320;

function handleSpaceShortcut() {
  const now = Date.now();
  const isDouble = lastSpacePress > 0 && (now - lastSpacePress) <= DOUBLE_SPACE_MS;
  if (isDouble) {
    lastSpacePress = 0;
    if (currentOp === 'tbl' && typeof tblReset === 'function') {
      tblReset();
      showToast('Tables reset');
    } else if (currentOp === 'pp' && typeof ppReset === 'function') {
      ppReset();
      showToast('BODMAS reset');
    } else {
      swReset();
      showToast('Stopwatch reset');
    }
    return;
  }
  lastSpacePress = now;
  if (currentOp === 'tbl' && typeof tblToggle === 'function') {
    tblToggle();
  } else if (currentOp === 'pp' && typeof ppToggle === 'function') {
    ppToggle();
  } else {
    swToggle();
  }
}

function setupShortcuts() {
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select';

    if (e.key === 'Escape') {
      closeAllOverlays();
      closeMobileSidebars();
      return;
    }

    if (typing) return;

    if (e.key === '?' || (e.shiftKey && e.key === '/')) {
      openModal('kbdModal');
      return;
    }

    const k = e.key.toLowerCase();

    if (currentOp === 'mcq' && typeof mcqHandleKey === 'function') {
      if (mcqHandleKey(e)) return;
    }
    if (currentOp === 'simp' && typeof simpHandleKey === 'function') {
      if (simpHandleKey(e)) return;
    }
    if (currentOp === 'ved' && typeof vedicHandleKey === 'function') {
      if (vedicHandleKey(e)) return;
    }
    if (currentOp === 'chal' && typeof chalHandleKey === 'function') {
      if (chalHandleKey(e)) return;
    }
    if (currentOp === 'pct' && typeof pctHandleKey === 'function') {
      if (pctHandleKey(e)) return;
    }

    if (k === 'r') {
      if (currentOp === 'add') addRefresh();
      else if (['sub', 'mul', 'div'].includes(currentOp)) opRefresh(currentOp);
      else if (currentOp === 'sq') sqRefresh();
      else if (currentOp === 'pct') pctRefresh();
      else if (currentOp === 'simp') simpRefresh();
      else if (currentOp === 'ved') vedicNextDrill(true);
      else if (currentOp === 'tbl') tblReset();
      else if (currentOp === 'pp') ppReset();
      showToast('Refreshed');
    } else if (k === 'a') {
      if (currentOp === 'add') addToggleAns();
      else if (['sub', 'mul', 'div'].includes(currentOp)) opToggleAns(currentOp);
      else if (currentOp === 'sq') sqToggleAns();
      else if (currentOp === 'pct') pctToggleAns();
      else if (currentOp === 'simp') simpToggleAns();
      else if (currentOp === 'ved') vedicReveal();
    } else if (e.code === 'Space') {
      e.preventDefault();
      if (e.repeat) return;
      handleSpaceShortcut();
    } else if (k === 'f') {
      openDrawer('refDrawer');
    } else if (k === 'n') {
      openDrawer('scratchDrawer');
    }
  });
}

// ── Global Boot ──
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  applyTheme();
  updateStatsUI();
  initScratchText();
  setupShortcuts();

  if (typeof addInit === 'function') addInit();
  if (typeof initOpSidebar === 'function') {
    initOpSidebar('sub');
    initOpSidebar('mul');
    initOpSidebar('div');
  }
  if (typeof sqInit === 'function') sqInit();
  if (typeof vedicInit === 'function') vedicInit();
  if (typeof simpInit === 'function') simpInit();
  if (typeof pctInit === 'function') pctInit();
  if (typeof mcqInit === 'function') mcqInit();
  if (typeof chalInit === 'function') chalInit();

  // Restore last visited tab if valid
  if (appState.lastOp && document.getElementById('op-' + appState.lastOp)) {
    switchOp(appState.lastOp);
  }
});
