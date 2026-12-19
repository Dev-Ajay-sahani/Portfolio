/* ══════════════════════════════════════════════════════════════
   Math∞Suite — Banking Exam Simplification & Approximation
   IBPS PO / SBI PO / Clerk / RRB / RBI Prelims Format
   • 5-Option Exam MCQ Mode (A–E) + 20s Speed Benchmark
   • No-Scroll 6-Card Practice Sheet Mode
   • Digital Sum & Unit Digit Hints (auto-warns on Approximation!)
══════════════════════════════════════════════════════════════ */

const SIMP_PCT_PAIRS = [
  { n: 1, d: 2,  lbl: '50%' },
  { n: 1, d: 3,  lbl: '33⅓%' },
  { n: 2, d: 3,  lbl: '66⅔%' },
  { n: 1, d: 4,  lbl: '25%' },
  { n: 3, d: 4,  lbl: '75%' },
  { n: 1, d: 5,  lbl: '20%' },
  { n: 2, d: 5,  lbl: '40%' },
  { n: 3, d: 5,  lbl: '60%' },
  { n: 4, d: 5,  lbl: '80%' },
  { n: 1, d: 6,  lbl: '16⅔%' },
  { n: 5, d: 6,  lbl: '83⅓%' },
  { n: 1, d: 7,  lbl: '14²⁄₇%' },
  { n: 1, d: 8,  lbl: '12.5%' },
  { n: 3, d: 8,  lbl: '37.5%' },
  { n: 5, d: 8,  lbl: '62.5%' },
  { n: 7, d: 8,  lbl: '87.5%' },
  { n: 1, d: 9,  lbl: '11¹⁄₉%' },
  { n: 1, d: 10, lbl: '10%' },
  { n: 3, d: 10, lbl: '30%' },
  { n: 1, d: 12, lbl: '8⅓%' },
];

function jitter(val, maxOff = 0.08) {
  const off = (Math.random() * 2 - 1) * maxOff;
  const r = val + off;
  return r > 0 ? r.toFixed(2) : val.toFixed(2);
}

// ── Banking Exam Question Templates (ALL exact whole-number answers!) ──
const SIMP_TEMPLATES = {
  bodmas: [
    // a% of X + b% of Y − c = ?
    () => {
      const p1 = randChoice(SIMP_PCT_PAIRS), p2 = randChoice(SIMP_PCT_PAIRS);
      const x = p1.d * rand(8, 30) * 4;
      const y = p2.d * rand(8, 25) * 4;
      const v1 = (x / p1.d) * p1.n;
      const v2 = (y / p2.d) * p2.n;
      const c = rand(25, Math.min(v1 + v2 - 10, 320));
      const ans = v1 + v2 - c;
      return {
        cat: 'BODMAS + %', approx: false, ans,
        q: `${p1.lbl} of ${x} + ${p2.lbl} of ${y} − ${c} = ?`,
        steps: [
          `${p1.lbl} = ${p1.n}/${p1.d} → ${p1.n}/${p1.d} × ${x} = ${v1}`,
          `${p2.lbl} = ${p2.n}/${p2.d} → ${p2.n}/${p2.d} × ${y} = ${v2}`,
          `${v1} + ${v2} − ${c} = ${ans}`,
        ],
      };
    },
    // (a × b + c × d) ÷ k = ?
    () => {
      const k = randChoice([2, 3, 4, 5, 6, 8]);
      const a = rand(12, 36), b = rand(6, 18);
      const p1 = a * b;
      const rem = p1 % k;
      const c = rand(4, 15) * k + (k - rem) % k;
      const total = p1 + c;
      const ans = total / k;
      return {
        cat: 'BODMAS + %', approx: false, ans,
        q: `(${a} × ${b} + ${c}) ÷ ${k} = ?`,
        steps: [
          `${a} × ${b} = ${p1}`,
          `${p1} + ${c} = ${total}`,
          `${total} ÷ ${k} = ${ans}`,
        ],
      };
    },
    // p% of X − m × n = ?
    () => {
      const p = randChoice([15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 75, 80]);
      const x = rand(12, 48) * 20;
      const v1 = (x * p) / 100;
      const m = rand(6, 18), n = rand(4, Math.max(5, Math.min(18, Math.floor((v1 - 10) / m))));
      const ans = v1 - m * n;
      return {
        cat: 'BODMAS + %', approx: false, ans,
        q: `${p}% of ${x} − ${m} × ${n} = ?`,
        steps: [
          `${p}% of ${x} = ${v1}`,
          `${m} × ${n} = ${m * n}`,
          `${v1} − ${m * n} = ${ans}`,
        ],
      };
    },
    // k% of p% of X + c = ?
    () => {
      const p1 = randChoice([10, 20, 25, 40, 50]);
      const p2 = randChoice([20, 25, 30, 40, 50, 60, 75, 80]);
      const x = rand(4, 16) * 200;
      const v1 = (p1 * p2 * x) / 10000;
      const c = rand(18, 220);
      const ans = v1 + c;
      return {
        cat: 'BODMAS + %', approx: false, ans,
        q: `${p1}% of ${p2}% of ${x} + ${c} = ?`,
        steps: [
          `Combine: (${p1}×${p2}/100)% = ${(p1*p2)/100}%`,
          `${(p1*p2)/100}% of ${x} = ${v1}`,
          `${v1} + ${c} = ${ans}`,
        ],
      };
    },
  ],

  missing: [
    // p% of X + ? = n²
    () => {
      const p = randChoice([20, 25, 30, 35, 40, 45, 50, 60, 75]);
      const x = rand(6, 22) * 20;
      const v = (x * p) / 100;
      const nMin = Math.ceil(Math.sqrt(v + 20));
      const n = rand(nMin, nMin + 10);
      const ans = n * n - v;
      return {
        cat: 'Missing Value (?)', approx: false, ans,
        q: `${p}% of ${x} + ? = ${n}²`,
        steps: [
          `${p}% of ${x} = ${v}`,
          `${n}² = ${n * n}`,
          `? = ${n * n} − ${v} = ${ans}`,
        ],
      };
    },
    // (?² + a) ÷ b = c
    () => {
      const ans = rand(7, 25);
      const b = randChoice([2, 3, 4, 5, 6]);
      const sq = ans * ans;
      const r = sq % b;
      const a = rand(2, 18) * b + (b - r) % b;
      const c = (sq + a) / b;
      return {
        cat: 'Missing Value (?)', approx: false, ans,
        q: `(?² + ${a}) ÷ ${b} = ${c}`,
        steps: [
          `?² + ${a} = ${c} × ${b} = ${c * b}`,
          `?² = ${c * b} − ${a} = ${sq}`,
          `? = √${sq} = ${ans}`,
        ],
      };
    },
    // a × b − ? = c × d
    () => {
      const a = rand(14, 34), b = rand(11, 24);
      const c = rand(6, 16), d = rand(6, Math.max(7, Math.min(18, Math.floor((a * b - 15) / c))));
      const ans = a * b - c * d;
      return {
        cat: 'Missing Value (?)', approx: false, ans,
        q: `${a} × ${b} − ? = ${c} × ${d}`,
        steps: [
          `${a} × ${b} = ${a * b}`,
          `${c} × ${d} = ${c * d}`,
          `? = ${a * b} − ${c * d} = ${ans}`,
        ],
      };
    },
    // √(a + ?) = b
    () => {
      const b = rand(15, 36);
      const a = rand(40, Math.floor(b * b * 0.72));
      const ans = b * b - a;
      return {
        cat: 'Missing Value (?)', approx: false, ans,
        q: `√(${a} + ?) = ${b}`,
        steps: [
          `Square both sides: ${a} + ? = ${b}² = ${b * b}`,
          `? = ${b * b} − ${a} = ${ans}`,
        ],
      };
    },
  ],

  roots: [
    // √A + ∛B − √C = ?
    () => {
      const r1 = rand(14, 35), r2 = rand(6, 16), r3 = rand(6, Math.min(20, r1 + r2 - 4));
      const ans = r1 + r2 - r3;
      return {
        cat: 'Roots & Powers', approx: false, ans,
        q: `√${r1*r1} + ∛${r2*r2*r2} − √${r3*r3} = ?`,
        steps: [
          `√${r1*r1} = ${r1}  |  ∛${r2*r2*r2} = ${r2}  |  √${r3*r3} = ${r3}`,
          `${r1} + ${r2} − ${r3} = ${ans}`,
        ],
      };
    },
    // Powers with same base: 2^a × 4^b ÷ 8^c = 2^? (or base 3 / 5)
    () => {
      const base = randChoice([2, 3]);
      const p1 = rand(2, 6), p2 = rand(2, 4), p3 = rand(1, 2);
      const ans = p1 + 2 * p2 - 3 * p3;
      if (ans < 1) {
        return {
          cat: 'Roots & Powers', approx: false, ans: p1 + 2 * p2,
          q: `${base}^${p1} × ${base*base}^${p2} = ${base}^?`,
          steps: [`Convert ${base*base} = ${base}²`, `Exponents: ${p1} + 2×${p2} = ${p1 + 2*p2}`],
        };
      }
      return {
        cat: 'Roots & Powers', approx: false, ans,
        q: `${base}^${p1} × ${base*base}^${p2} ÷ ${base*base*base}^${p3} = ${base}^?`,
        steps: [
          `Convert to base ${base}: ${base}^${p1} × ${base}^${2*p2} ÷ ${base}^${3*p3}`,
          `Exponents: ${p1} + ${2*p2} − ${3*p3} = ${ans}`,
        ],
      };
    },
    // a² − b² + c = ?
    () => {
      const a = rand(16, 42), b = rand(9, a - 4), c = rand(15, 160);
      const ans = a * a - b * b + c;
      return {
        cat: 'Roots & Powers', approx: false, ans,
        q: `${a}² − ${b}² + ${c} = ?`,
        steps: [
          `Use (a−b)(a+b): (${a-b}) × (${a+b}) = ${a*a - b*b}`,
          `${a*a - b*b} + ${c} = ${ans}`,
        ],
      };
    },
  ],

  frac: [
    // (a/b) of X + (c/d) of Y = ?
    () => {
      const f1 = randChoice([[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7],[4,7],[3,8],[5,8],[7,8],[5,9],[7,12]]);
      const f2 = randChoice([[1,3],[3,4],[2,5],[5,6],[2,7],[3,8],[5,8],[4,9],[5,12]]);
      const x = f1[1] * rand(8, 28);
      const y = f2[1] * rand(8, 28);
      const v1 = (x / f1[1]) * f1[0];
      const v2 = (y / f2[1]) * f2[0];
      const ans = v1 + v2;
      return {
        cat: 'Fractions', approx: false, ans,
        q: `${f1[0]}/${f1[1]} of ${x} + ${f2[0]}/${f2[1]} of ${y} = ?`,
        steps: [
          `${f1[0]}/${f1[1]} × ${x} = ${f1[0]} × ${x/f1[1]} = ${v1}`,
          `${f2[0]}/${f2[1]} × ${y} = ${f2[0]} × ${y/f2[1]} = ${v2}`,
          `${v1} + ${v2} = ${ans}`,
        ],
      };
    },
    // Whole + Mixed Fraction simplification: (a½ + b½) or exact integer result
    () => {
      const d = randChoice([2, 3, 4, 5, 6, 8]);
      const w1 = rand(3, 14), w2 = rand(2, 12), w3 = rand(1, w1 + w2 - 2);
      const n1 = rand(1, d - 1), n2 = rand(1, d - 1);
      const n3 = (n1 + n2) % d;
      const numSum = n1 + n2 - n3; // always multiple of d!
      const ans = (w1 + w2 - w3) + numSum / d;
      return {
        cat: 'Fractions', approx: false, ans,
        q: `${w1} (${n1}/${d}) + ${w2} (${n2}/${d})${n3 > 0 ? ` − ${w3} (${n3}/${d})` : ` − ${w3}`} = ?`,
        steps: [
          `Wholes: ${w1} + ${w2} − ${w3} = ${w1 + w2 - w3}`,
          `Fractions: (${n1} + ${n2}${n3 ? ' − ' + n3 : ''})/${d} = ${numSum}/${d} = ${numSum / d}`,
          `Total = ${ans}`,
        ],
      };
    },
    // X ÷ (a/b) − c = ?
    () => {
      const a = randChoice([2, 3, 4, 5, 6]), b = randChoice([3, 4, 5, 7, 8, 9]);
      const x = a * rand(12, 36);
      const res = (x / a) * b;
      const c = rand(20, Math.min(res - 10, 180));
      const ans = res - c;
      return {
        cat: 'Fractions', approx: false, ans,
        q: `${x} ÷ (${a}/${b}) − ${c} = ?`,
        steps: [
          `Flip fraction: ${x} × ${b}/${a} = ${x/a} × ${b} = ${res}`,
          `${res} − ${c} = ${ans}`,
        ],
      };
    },
  ],

  approx: [
    // p% of X + a × b ≈ ?
    () => {
      const p = randChoice([15, 20, 25, 30, 35, 40, 45, 50, 60, 75]);
      const x = rand(12, 36) * 20;
      const a = rand(11, 28), b = rand(7, 19);
      const ans = (x * p) / 100 + a * b;
      return {
        cat: 'Approximation ≈', approx: true, ans,
        q: `${jitter(p, 0.14)}% of ${jitter(x, 0.28)} + ${jitter(a, 0.12)} × ${jitter(b, 0.12)} ≈ ?`,
        steps: [
          `Round: ${p}% of ${x} + ${a} × ${b}`,
          `${p}% of ${x} = ${(x*p)/100}  |  ${a} × ${b} = ${a*b}`,
          `≈ ${ans}  (⚠ Skip Digital Sum on ≈!)`,
        ],
      };
    },
    // √(A) + ∛(B) + p% of X ≈ ?
    () => {
      const r1 = rand(15, 45), r2 = rand(6, 15);
      const p = randChoice([10, 20, 25, 30, 40, 50]);
      const x = rand(8, 28) * 20;
      const ans = r1 + r2 + (x * p) / 100;
      return {
        cat: 'Approximation ≈', approx: true, ans,
        q: `√${r1*r1 + randChoice([-2,-1,1,2,3])} + ∛${r2*r2*r2 + randChoice([-3,-1,1,2,4])} + ${jitter(p,0.12)}% of ${jitter(x,0.3)} ≈ ?`,
        steps: [
          `Nearest perfect roots: √${r1*r1} = ${r1}, ∛${r2*r2*r2} = ${r2}`,
          `${p}% of ${x} = ${(x*p)/100}`,
          `Total ≈ ${ans}`,
        ],
      };
    },
    // A ÷ B × C − D ≈ ?
    () => {
      const b = rand(4, 15), q0 = rand(12, 42), a = b * q0;
      const c = rand(6, 19), d = rand(15, Math.min(q0 * c - 10, 180));
      const ans = q0 * c - d;
      return {
        cat: 'Approximation ≈', approx: true, ans,
        q: `${jitter(a, 0.25)} ÷ ${jitter(b, 0.08)} × ${jitter(c, 0.11)} − ${jitter(d, 0.2)} ≈ ?`,
        steps: [
          `Round: ${a} ÷ ${b} × ${c} − ${d}`,
          `${q0} × ${c} − ${d} = ${q0 * c} − ${d} ≈ ${ans}`,
        ],
      };
    },
  ],
};

function genSimplifyQ(type = 'mixed') {
  const keys = Object.keys(SIMP_TEMPLATES);
  const pick = type === 'mixed' ? randChoice(keys) : (SIMP_TEMPLATES[type] ? type : 'bodmas');
  const q = randChoice(SIMP_TEMPLATES[pick])();

  // Build 5 Banking-style plausible options (A–E)
  const ans = q.ans;
  const stepBase = Math.max(1, Math.round(Math.abs(ans) * 0.04));
  const offsets = shuffleArr(
    q.approx
      ? [-stepBase * 3, -stepBase * 2, -stepBase, stepBase, stepBase * 2, stepBase * 3]
      : [-20, -10, -4, -2, -1, 1, 2, 4, 10, 20, -stepBase, stepBase]
  );
  const optSet = new Set([ans]);
  for (const off of offsets) {
    if (optSet.size >= 5) break;
    const cand = ans + off;
    if (cand > 0 && !optSet.has(cand)) optSet.add(cand);
  }
  while (optSet.size < 5) {
    optSet.add(ans + optSet.size * 7);
  }
  const options = shuffleArr([...optSet]);
  const correctIdx = options.indexOf(ans);
  const ds = digitalRoot(ans);
  const unit = Math.abs(Math.round(ans)) % 10;

  return { ...q, options, correctIdx, ds, unit };
}

// ══════════════════════════════════════════════
// SIMPLIFICATION CONTROLLER (#op-simp)
// ══════════════════════════════════════════════
const simpState = {
  type: 'mixed',      // 'mixed'|'bodmas'|'missing'|'roots'|'frac'|'approx'
  view: 'mcq',        // 'mcq' | 'grid'
  timerSec: 20,       // 0 | 15 | 20 | 30
  current: null,
  answered: false,
  selectedIdx: -1,
  qNum: 0,
  correct: 0,
  streak: 0,
  totalTimeMs: 0,
  qStart: 0,
  raf: null,
  // Grid mode (6 cards — zero scroll!)
  gridCards: [],
  gridAnsVisible: false,
};

function simpInit() {
  simpState.gridCards = Array.from({ length: 6 }, () => genSimplifyQ(simpState.type));
}

function simpEnsureRendered() {
  simpUpdateControls();
  if (simpState.view === 'mcq' && !simpState.current) simpNext();
  else simpRender();
}

function simpSwitchType(t) {
  simpStopTimer();
  simpState.type = t;
  simpState.gridAnsVisible = false;
  closeMobileSidebars();
  document.querySelectorAll('#simp-list .combo-item').forEach(el => {
    el.classList.toggle('active', el.dataset.simptype === t);
  });
  simpState.gridCards = Array.from({ length: 6 }, () => genSimplifyQ(t));
  simpUpdateControls();
  if (simpState.view === 'mcq') simpNext();
  else simpRender();
}

function simpSetView(v) {
  simpStopTimer();
  simpState.view = v;
  simpUpdateControls();
  if (v === 'mcq' && !simpState.current) simpNext();
  else simpRender();
}

function simpSetTimer(sec) {
  simpState.timerSec = sec;
  simpUpdateControls();
  if (simpState.view === 'mcq' && !simpState.answered) simpStartTimer();
}

function simpToggleAns() {
  if (simpState.view === 'mcq') {
    if (!simpState.answered) simpPick(-1, true);
    return;
  }
  simpState.gridAnsVisible = !simpState.gridAnsVisible;
  simpUpdateControls();
  simpRender();
}

function simpRefresh() {
  if (simpState.view === 'mcq') simpNext();
  else {
    simpState.gridAnsVisible = false;
    simpState.gridCards = Array.from({ length: 6 }, () => genSimplifyQ(simpState.type));
    simpUpdateControls();
    simpRender();
  }
}

function simpUpdateControls() {
  const names = {
    mixed: 'Mixed Banking Set',
    bodmas: 'BODMAS + Percentages',
    missing: 'Missing Value (?)',
    roots: 'Roots, Squares & Powers',
    frac: 'Fractions & Mixed Nos',
    approx: 'Approximation (IBPS PO ≈)',
  };
  document.getElementById('simp-toolbar-title').textContent = `🏦 Simplification — ${names[simpState.type]}`;
  document.getElementById('simp-toolbar-sub').textContent =
    simpState.view === 'mcq'
      ? '5-option Banking Prelims format (A–E) · 20s target per Q'
      : '6-card zero-scroll sheet · click any card to reveal shortcut steps';

  const ansBtn = document.getElementById('simp-ans-btn');
  if (ansBtn) {
    ansBtn.classList.toggle('hidden', simpState.view === 'mcq');
    ansBtn.textContent = simpState.gridAnsVisible ? '🙈 Hide Answers' : '👁 Show Answers';
    ansBtn.className = simpState.gridAnsVisible ? 'tool-btn ans-hide' : 'tool-btn ans-show';
  }

  const strip = document.getElementById('simpControlStrip');
  if (!strip) return;
  strip.innerHTML = `
    <div class="ctrl-group">
      <span class="ctrl-label">Mode</span>
      <button class="pill-btn ${simpState.view === 'mcq' ? 'simp-active' : ''}" onclick="simpSetView('mcq')">🏦 5-Opt MCQ</button>
      <button class="pill-btn ${simpState.view === 'grid' ? 'simp-active' : ''}" onclick="simpSetView('grid')">▤ 6-Card Sheet</button>
    </div>
    ${simpState.view === 'mcq' ? `<div class="ctrl-group">
      <span class="ctrl-label">Timer</span>
      ${[0, 15, 20, 30].map(s =>
        `<button class="pill-btn ${simpState.timerSec === s ? 'simp-active' : ''}" onclick="simpSetTimer(${s})">${s === 0 ? 'Off' : s + 's'}</button>`
      ).join('')}
    </div>` : ''}`;
}

function simpStopTimer() {
  if (simpState.raf) { cancelAnimationFrame(simpState.raf); simpState.raf = null; }
}

function simpStartTimer() {
  simpStopTimer();
  simpState.qStart = performance.now();
  if (!simpState.timerSec || simpState.answered) return;
  const fill = document.getElementById('simpProgressFill');
  if (!fill) return;
  const duration = simpState.timerSec * 1000;

  const step = (now) => {
    if (simpState.answered || currentOp !== 'simp' || simpState.view !== 'mcq') return;
    const elapsed = now - simpState.qStart;
    const pct = Math.max(0, 1 - elapsed / duration);
    fill.style.width = (pct * 100) + '%';
    fill.className = 'mcq-progress-fill' + (pct < 0.25 ? ' danger' : pct < 0.5 ? ' warn' : '');
    if (elapsed >= duration) simpPick(-1, true);
    else simpState.raf = requestAnimationFrame(step);
  };
  simpState.raf = requestAnimationFrame(step);
}

function simpNext() {
  simpStopTimer();
  simpState.current = genSimplifyQ(simpState.type);
  simpState.answered = false;
  simpState.selectedIdx = -1;
  simpState.qNum++;
  simpRender();
  simpStartTimer();
}

function simpPick(idx, timedOut = false) {
  if (simpState.answered || !simpState.current) return;
  simpStopTimer();
  const elapsed = Math.max(100, performance.now() - simpState.qStart);
  simpState.totalTimeMs += elapsed;
  simpState.answered = true;
  simpState.selectedIdx = idx;

  const ok = !timedOut && idx === simpState.current.correctIdx;
  if (ok) { simpState.correct++; simpState.streak++; }
  else simpState.streak = 0;
  recordAttempt(ok);
  simpRender(timedOut);
}

function simpRender(timedOut = false) {
  const area = document.getElementById('simp-area');
  if (!area) return;

  if (simpState.view === 'grid') {
    area.className = 'grid-area';
    let html = `<div class="pct-grid">`;
    simpState.gridCards.forEach((q, i) => {
      html += `
        <div class="pct-card ${simpState.gridAnsVisible ? 'revealed' : ''}" onclick="this.classList.toggle('revealed')">
          <div class="pct-card-top">
            <span class="pct-idx">#${i + 1}</span>
            <span class="pct-badge simp">${escapeHtml(q.cat)}</span>
          </div>
          <div class="pct-q-main">${escapeHtml(q.q)}</div>
          <div class="pct-ans-row">
            <span class="pct-ans-label">${q.approx ? '≈ Approx' : 'Exact Answer'}</span>
            <span class="pct-ans-blank">_ _ _</span>
            <span class="pct-ans-val">${q.ans.toLocaleString('en-IN')}</span>
          </div>
          <div class="pct-steps">
            <div class="step-title">Banking Shortcut</div>
            ${q.steps.map(s => `<div class="step-line">• ${escapeHtml(s)}</div>`).join('')}
          </div>
        </div>`;
    });
    html += `</div><div class="grid-tip"><span>💡 Click any card to peek answer &amp; steps · Press <kbd>R</kbd> for new set</span><span>IBPS / SBI PO Format</span></div>`;
    area.innerHTML = html;
    return;
  }

  // 5-OPTION BANKING MCQ
  area.className = 'mcq-arena';
  const q = simpState.current;
  if (!q) return;

  const answeredCnt = simpState.answered ? simpState.qNum : Math.max(0, simpState.qNum - 1);
  const acc = answeredCnt > 0 ? Math.round((simpState.correct / answeredCnt) * 100) + '%' : '—';
  const avgSec = answeredCnt > 0 ? (simpState.totalTimeMs / answeredCnt / 1000).toFixed(1) + 's' : '—';
  const letters = ['A', 'B', 'C', 'D', 'E'];

  const timerHtml = simpState.timerSec > 0
    ? `<div class="mcq-progress-track"><div class="mcq-progress-fill" id="simpProgressFill" style="width:${simpState.answered ? 0 : 100}%;background:var(--simp)"></div></div>`
    : '';

  const optsHtml = q.options.map((opt, i) => {
    let cls = '';
    if (simpState.answered) {
      if (i === q.correctIdx) cls = 'correct';
      else if (i === simpState.selectedIdx) cls = 'wrong';
      else cls = 'dimmed';
    }
    return `<button class="mcq-opt ${cls}" ${simpState.answered ? 'disabled' : ''} onclick="simpPick(${i})">
      <span class="mcq-opt-key">${letters[i]}</span>
      <span class="mcq-opt-val">${opt.toLocaleString('en-IN')}</span>
    </button>`;
  }).join('');

  let tipHtml = '';
  if (simpState.answered) {
    const ok = !timedOut && simpState.selectedIdx === q.correctIdx;
    const checkBadge = q.approx
      ? `<span style="color:var(--ved);font-weight:700">⚠ Approximation: Do NOT use Digital Sum</span>`
      : `<span style="color:var(--pct);font-weight:700">DS=${q.ds} · Unit=${q.unit}</span>`;
    tipHtml = `<div class="mcq-tip-box ${ok ? 'good' : 'bad'}">
      <div style="display:flex;justify-content:space-between;margin-bottom:3px">
        <strong>${timedOut ? '⏰ Time up!' : ok ? '✓ Correct!' : '✕ Answer: ' + q.ans.toLocaleString('en-IN')}</strong>
        ${checkBadge}
      </div>
      ${q.steps.map(s => `<div>• ${escapeHtml(s)}</div>`).join('')}
    </div>`;
  }

  area.innerHTML = `
    <div class="mcq-stats-row">
      <span class="stat-chip">Q <span class="sv">${simpState.qNum}</span></span>
      <span class="stat-chip acc">Score <span class="sv">${simpState.correct} (${acc})</span></span>
      <span class="stat-chip">Avg <span class="sv">${avgSec}</span></span>
      <span class="stat-chip streak">🔥 <span class="sv">${simpState.streak}</span></span>
    </div>
    <div class="mcq-card ${!simpState.answered ? 'flash-in' : ''}">
      ${timerHtml}
      <div class="mcq-prompt-wrap">
        <span class="mcq-dir-badge ${q.approx ? 'approx' : 'simp'}">${escapeHtml(q.cat)}</span>
        <div class="mcq-prompt simp-q">${escapeHtml(q.q)}</div>
      </div>
      <div class="mcq-options cols-5">${optsHtml}</div>
      ${tipHtml}
      <div class="mcq-footer">
        <span style="font-size:0.69rem;color:var(--muted)">Keys: <kbd>1</kbd>–<kbd>5</kbd> or <kbd>A</kbd>–<kbd>E</kbd> · <kbd>Enter</kbd> next</span>
        ${simpState.answered
          ? `<button class="mcq-next-btn simp" onclick="simpNext()">Next Problem →</button>`
          : `<button class="tool-btn" onclick="simpPick(-1, true)">Skip</button>`}
      </div>
    </div>`;
}

function simpHandleKey(e) {
  if (simpState.view !== 'mcq') return false;
  const k = e.key.toLowerCase();
  const map = { '1':0,'2':1,'3':2,'4':3,'5':4,'a':0,'b':1,'c':2,'d':3,'e':4 };
  if (!simpState.answered && k in map) {
    e.preventDefault();
    simpPick(map[k]);
    return true;
  }
  if (simpState.answered && (e.key === 'Enter' || e.code === 'Space')) {
    e.preventDefault();
    simpNext();
    return true;
  }
  return false;
}
