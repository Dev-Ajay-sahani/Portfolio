/* ══════════════════════════════════════════════════════════════
   Math∞Suite — Percentage Suite & % ↔ Fraction MCQ
   • % Increment & Decrement (Grid + Focus Drill + Shortcut Steps)
   • Successive Percentage Change (3 to 7 steps · Ratio Method)
   • % of Number & Find % Change
   • % ↔ Fraction Interactive MCQ Quiz (Smart Distractors + Sprint)
══════════════════════════════════════════════════════════════ */

// ── Curated Fraction ↔ Percentage Master Bank ──
const PCT_FRIENDLY_STEPS = [
  { n: 1, d: 2,  dec: '50%',    mix: '50%' },
  { n: 1, d: 3,  dec: '33.33%', mix: '33⅓%' },
  { n: 2, d: 3,  dec: '66.67%', mix: '66⅔%' },
  { n: 1, d: 4,  dec: '25%',    mix: '25%' },
  { n: 3, d: 4,  dec: '75%',    mix: '75%' },
  { n: 1, d: 5,  dec: '20%',    mix: '20%' },
  { n: 2, d: 5,  dec: '40%',    mix: '40%' },
  { n: 3, d: 5,  dec: '60%',    mix: '60%' },
  { n: 4, d: 5,  dec: '80%',    mix: '80%' },
  { n: 1, d: 6,  dec: '16.67%', mix: '16⅔%' },
  { n: 5, d: 6,  dec: '83.33%', mix: '83⅓%' },
  { n: 1, d: 7,  dec: '14.28%', mix: '14²⁄₇%' },
  { n: 2, d: 7,  dec: '28.57%', mix: '28⁴⁄₇%' },
  { n: 3, d: 7,  dec: '42.86%', mix: '42⁶⁄₇%' },
  { n: 1, d: 8,  dec: '12.5%',  mix: '12½%' },
  { n: 3, d: 8,  dec: '37.5%',  mix: '37½%' },
  { n: 5, d: 8,  dec: '62.5%',  mix: '62½%' },
  { n: 7, d: 8,  dec: '87.5%',  mix: '87½%' },
  { n: 1, d: 9,  dec: '11.11%', mix: '11¹⁄₉%' },
  { n: 2, d: 9,  dec: '22.22%', mix: '22²⁄₉%' },
  { n: 1, d: 10, dec: '10%',    mix: '10%' },
  { n: 3, d: 10, dec: '30%',    mix: '30%' },
  { n: 7, d: 10, dec: '70%',    mix: '70%' },
  { n: 1, d: 11, dec: '9.09%',  mix: '9¹⁄₁₁%' },
  { n: 2, d: 11, dec: '18.18%', mix: '18²⁄₁₁%' },
  { n: 1, d: 12, dec: '8.33%',  mix: '8⅓%' },
  { n: 1, d: 14, dec: '7.14%',  mix: '7¹⁄₇%' },
  { n: 1, d: 15, dec: '6.67%',  mix: '6⅔%' },
  { n: 1, d: 16, dec: '6.25%',  mix: '6¼%' },
  { n: 1, d: 20, dec: '5%',     mix: '5%' },
];

const SUCC_FRIENDLY_BANK = [
  { n: 1, d: 2,  label: '50%' },
  { n: 1, d: 3,  label: '33⅓%' },
  { n: 1, d: 4,  label: '25%' },
  { n: 1, d: 5,  label: '20%' },
  { n: 2, d: 5,  label: '40%' },
  { n: 3, d: 5,  label: '60%' },
  { n: 1, d: 6,  label: '16⅔%' },
  { n: 1, d: 7,  label: '14²⁄₇%' },
  { n: 2, d: 7,  label: '28⁴⁄₇%' },
  { n: 1, d: 8,  label: '12½%' },
  { n: 3, d: 8,  label: '37½%' },
  { n: 1, d: 9,  label: '11¹⁄₉%' },
  { n: 1, d: 10, label: '10%' },
  { n: 3, d: 10, label: '30%' },
  { n: 1, d: 11, label: '9¹⁄₁₁%' },
  { n: 1, d: 12, label: '8⅓%' },
  { n: 1, d: 15, label: '6⅔%' },
  { n: 1, d: 16, label: '6¼%' },
  { n: 1, d: 20, label: '5%' },
];

const STD_PCT_STEPS = [5, 10, 12, 15, 20, 25, 30, 40, 50];
const HARD_PCT_STEPS = [7.5, 12.5, 15, 16, 17.5, 18, 22, 22.5, 24, 28, 32, 35, 37.5, 45];

// Build full MCQ pool
function buildMcqBank() {
  const seen = new Set();
  const bank = [];
  const addItem = (n, d, tier) => {
    const g = gcd(n, d);
    const rn = n / g;
    const rd = d / g;
    const key = `${rn}/${rd}`;
    if (seen.has(key) || rd === 1) return;
    seen.add(key);
    bank.push({
      key,
      n: rn,
      d: rd,
      pctVal: (rn * 100) / rd,
      dec: toDecPctString(rn, rd),
      mix: toMixedPctString(rn, rd),
      tier,
    });
  };

  // Core 1/2 .. 1/12
  for (let d = 2; d <= 12; d++) addItem(1, d, 'core');
  // Core key multiples
  [[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,8],[5,8],[7,8]].forEach(([n,d]) => addItem(n, d, 'core'));

  // Extended 1/13 .. 1/20
  for (let d = 13; d <= 20; d++) addItem(1, d, 'ext');

  // Pro: 1/21..1/25 + rich exam multiples
  for (let d = 21; d <= 25; d++) addItem(1, d, 'pro');
  [
    [2,7],[3,7],[4,7],[5,7],[6,7],
    [2,9],[4,9],[5,9],[7,9],[8,9],
    [3,10],[7,10],[9,10],
    [2,11],[3,11],[4,11],[5,11],[6,11],[7,11],[8,11],[9,11],[10,11],
    [5,12],[7,12],[11,12],
    [2,15],[4,15],[7,15],[8,15],[11,15],[13,15],[14,15],
    [3,16],[5,16],[7,16],[9,16],[11,16],[13,16],[15,16],
    [3,20],[7,20],[9,20],[11,20],[13,20],[17,20],[19,20],
  ].forEach(([n,d]) => addItem(n, d, 'pro'));

  // Improper (>100%)
  [
    [6,5],[7,5],[8,5],[9,5],
    [7,6],[11,6],[13,6],
    [5,4],[7,4],[9,4],
    [4,3],[5,3],[7,3],
    [3,2],[5,2],
    [8,7],[9,7],[10,7],[11,7],[12,7],[15,7],
    [9,8],[11,8],[13,8],[15,8],
    [10,9],[11,9],[13,9],
    [12,11],[13,12],[17,12],[19,12],
  ].forEach(([n,d]) => addItem(n, d, 'imp'));

  return bank;
}

const MCQ_BANK = buildMcqBank();

// ══════════════════════════════════════════════
// QUESTION GENERATORS (Reusable by Challenge Mode too!)
// ══════════════════════════════════════════════

function genPctIncDecQ(opts = {}) {
  const dirMode = opts.dir || 'both'; // 'both' | 'inc' | 'dec'
  const style = opts.style || 'friendly'; // 'friendly' | 'int' | 'dec' | 'hard'
  const isInc = dirMode === 'inc' ? true : dirMode === 'dec' ? false : Math.random() < 0.5;
  const sign = isInc ? 1 : -1;

  let base, pctLabel, pctVal, ans, steps = [];

  if (style === 'friendly') {
    const f = randChoice(PCT_FRIENDLY_STEPS);
    const mult = rand(2, 18) * (Math.random() < 0.5 ? 10 : 1);
    base = f.d * mult;
    if (base < 24) base *= 5;
    pctVal = (f.n * 100) / f.d;
    pctLabel = Math.random() < 0.5 ? f.mix : f.dec;
    const newNum = isInc ? f.d + f.n : f.d - f.n;
    const delta = (base / f.d) * f.n;
    ans = isInc ? base + delta : base - delta;
    steps = [
      `Fraction: ${pctLabel} = ${f.n}/${f.d}`,
      `Change: ${isInc ? '+' : '−'}${f.n}/${f.d} → multiplier ${newNum}/${f.d}`,
      `${fmtNum(base)} × ${newNum}/${f.d} = ${fmtNum(base / f.d)} × ${newNum} = ${fmtNum(ans)}`,
    ];
  } else if (style === 'int') {
    const pct = randChoice([4,5,6,8,10,12,15,16,18,20,22,24,25,30,32,35,36,40,45,48,55,60,65,70,75,80,85]);
    base = rand(12, 180) * (Math.random() < 0.45 ? 10 : 5);
    pctVal = pct;
    pctLabel = `${pct}%`;
    const delta = (base * pct) / 100;
    ans = Number((base + sign * delta).toFixed(2));
    steps = [
      `${pct}% of ${fmtNum(base)} = ${fmtNum(delta)}`,
      `${fmtNum(base)} ${isInc ? '+' : '−'} ${fmtNum(delta)} = ${fmtNum(ans)}`,
    ];
  } else if (style === 'dec') {
    const pct = randChoice([2.5, 7.5, 12.5, 17.5, 22.5, 27.5, 31.25, 32.5, 37.5, 42.5, 47.5, 6.25, 18.75]);
    base = rand(4, 60) * 16;
    pctVal = pct;
    pctLabel = `${pct}%`;
    const delta = (base * pct) / 100;
    ans = Number((base + sign * delta).toFixed(2));
    const ten = base * 0.1;
    steps = [
      `${pct}% = ${pct}/100 (tip: 10% = ${fmtNum(ten)})`,
      `Δ = ${fmtNum(base)} × ${pct}% = ${fmtNum(delta)}`,
      `Result = ${fmtNum(base)} ${isInc ? '+' : '−'} ${fmtNum(delta)} = ${fmtNum(ans)}`,
    ];
  } else {
    // Hard / >100% (only use >100% improper fractions on increases so results stay positive)
    if (isInc && Math.random() < 0.55) {
      const impChoices = MCQ_BANK.filter(x => x.tier === 'imp' && x.n < x.d * 2.2);
      const f = randChoice(impChoices);
      base = f.d * rand(8, 35) * 2;
      pctVal = f.pctVal;
      pctLabel = Math.random() < 0.5 ? f.mix : f.dec;
      const newNum = f.d + f.n;
      ans = (base / f.d) * newNum;
      steps = [
        `Fraction: ${pctLabel} = ${f.n}/${f.d}`,
        `Increase by ${f.n}/${f.d} → multiplier ${newNum}/${f.d}`,
        `${fmtNum(base)} × ${newNum}/${f.d} = ${fmtNum(base / f.d)} × ${newNum} = ${fmtNum(ans)}`,
      ];
      return {
        kind: 'incdec',
        isInc: true,
        base,
        pctLabel,
        pctVal,
        ans: Number(ans.toFixed(2)),
        unit: '',
        qText: `${fmtNum(base)} increased by ${pctLabel}`,
        steps,
      };
    } else {
      const pct = rand(11, 89);
      base = rand(120, 4800);
      pctVal = pct;
      pctLabel = `${pct}%`;
      const delta = (base * pct) / 100;
      ans = Number((base + sign * delta).toFixed(2));
      steps = [
        `Δ = ${pct}% of ${fmtNum(base)} = ${fmtNum(delta)}`,
        `${fmtNum(base)} ${isInc ? '+' : '−'} ${fmtNum(delta)} = ${fmtNum(ans)}`,
      ];
    }
  }

  return {
    kind: 'incdec',
    isInc,
    base,
    pctLabel,
    pctVal,
    ans: Number(ans.toFixed(2)),
    unit: '',
    qText: `${fmtNum(base)} ${isInc ? 'increased' : 'decreased'} by ${pctLabel}`,
    steps,
  };
}

function genSuccessiveQ(opts = {}) {
  const countOpt = opts.count || 'random'; // 3,4,5,6,7,'random'
  const askOpt = opts.ask || 'mixed'; // 'net' | 'final' | 'mixed'
  const signOpt = opts.sign || 'mixed'; // 'mixed' | 'inc' | 'dec'
  const style = opts.style || 'friendly'; // 'friendly' | 'std' | 'hard'

  const nSteps = countOpt === 'random' ? rand(3, 7) : Math.max(3, Math.min(7, parseInt(countOpt, 10) || 4));
  const askType = askOpt === 'mixed' ? (Math.random() < 0.55 ? 'net' : 'final') : askOpt;

  const changes = [];
  let rNum = 1;
  let rDen = 1;
  let hasPos = false;
  let hasNeg = false;

  for (let i = 0; i < nSteps; i++) {
    let isInc;
    if (signOpt === 'inc') isInc = true;
    else if (signOpt === 'dec') isInc = false;
    else {
      isInc = Math.random() < 0.5;
      if (i === nSteps - 1 && !hasPos) isInc = true;
      if (i === nSteps - 1 && !hasNeg) isInc = false;
    }
    if (isInc) hasPos = true; else hasNeg = true;

    if (style === 'friendly') {
      const f = randChoice(SUCC_FRIENDLY_BANK);
      const sn = isInc ? f.d + f.n : f.d - f.n;
      const sd = f.d;
      changes.push({
        isInc,
        label: `${isInc ? '+' : '−'}${f.label}`,
        fracNum: f.n,
        fracDen: f.d,
        mulNum: sn,
        mulDen: sd,
        pctExact: (isInc ? 1 : -1) * (f.n * 100) / f.d,
      });
      rNum *= sn;
      rDen *= sd;
      const g = gcd(rNum, rDen);
      rNum /= g;
      rDen /= g;
    } else if (style === 'std') {
      const p = randChoice(STD_PCT_STEPS);
      const rawN = isInc ? 100 + p : 100 - p;
      const g0 = gcd(rawN, 100);
      const sn = rawN / g0;
      const sd = 100 / g0;
      changes.push({
        isInc,
        label: `${isInc ? '+' : '−'}${p}%`,
        fracNum: p / gcd(p, 100),
        fracDen: 100 / gcd(p, 100),
        mulNum: sn,
        mulDen: sd,
        pctExact: isInc ? p : -p,
      });
      rNum *= sn;
      rDen *= sd;
      const g = gcd(rNum, rDen);
      rNum /= g;
      rDen /= g;
    } else {
      const p = randChoice(HARD_PCT_STEPS);
      const rawN = Math.round((isInc ? 100 + p : 100 - p) * 10);
      const rawD = 1000;
      const g0 = gcd(rawN, rawD);
      const sn = rawN / g0;
      const sd = rawD / g0;
      changes.push({
        isInc,
        label: `${isInc ? '+' : '−'}${p}%`,
        mulNum: sn,
        mulDen: sd,
        pctExact: isInc ? p : -p,
      });
      rNum *= sn;
      rDen *= sd;
      const g = gcd(rNum, rDen);
      rNum /= g;
      rDen /= g;
    }
  }

  // Exact net % change from reduced ratio rNum / rDen
  const netPct = ((rNum - rDen) / rDen) * 100;

  // Choose a clean calculation-friendly base for Final Value questions
  let base = 1000;
  if (askType === 'final') {
    if (style === 'friendly' && rDen <= 25000) {
      const cleanBaseMult = rDen <= 50 ? rand(4, 25) * 10 : rDen <= 500 ? rand(2, 12) : rand(1, 5);
      base = rDen * cleanBaseMult;
    } else if (style === 'std') {
      base = randChoice([500, 800, 1000, 1200, 1600, 2000, 2500, 4000, 5000, 10000]);
    } else {
      base = randChoice([1000, 1200, 1600, 2000, 2400, 4000, 5000, 8000, 10000]);
    }
  }

  const finalVal = (base * rNum) / rDen;

  // Build sequential trace for step-by-step display
  const ratioLines = changes.map(c => `${c.mulDen} → ${c.mulNum} (${c.label})`);
  let seqVal = base;
  const seqTrace = [fmtNum(base)];
  changes.forEach(c => {
    seqVal = (seqVal * c.mulNum) / c.mulDen;
    seqTrace.push(fmtNum(seqVal));
  });

  const steps = [
    `Ratios (${nSteps} steps): ${ratioLines.join('  |  ')}`,
    `Reduced Initial : Final = ${rDen.toLocaleString('en-IN')} : ${rNum.toLocaleString('en-IN')}`,
    askType === 'net'
      ? `Net % = (${rNum.toLocaleString('en-IN')} − ${rDen.toLocaleString('en-IN')}) / ${rDen.toLocaleString('en-IN')} × 100 = ${fmtSignedPct(netPct, 2)}`
      : `Final = ${fmtNum(base)} × (${rNum.toLocaleString('en-IN')} / ${rDen.toLocaleString('en-IN')}) = ${fmtNum(finalVal, 2)}`,
    askType === 'final' ? `Step values: ${seqTrace.join(' → ')}` : `Net multiplier: ${(rNum / rDen).toFixed(4)}`,
  ];

  return {
    kind: 'succ',
    nSteps,
    askType,
    base,
    changes,
    rNum,
    rDen,
    netPct: Number(netPct.toFixed(2)),
    finalVal: Number(finalVal.toFixed(2)),
    ans: askType === 'net' ? Number(netPct.toFixed(2)) : Number(finalVal.toFixed(2)),
    ansDisplay: askType === 'net' ? fmtSignedPct(netPct, 2) : fmtNum(finalVal, 2),
    unit: askType === 'net' ? '%' : '',
    qText: askType === 'net'
      ? `Net %: ${changes.map(c => c.label).join(', ')}`
      : `${fmtNum(base)} → ${changes.map(c => c.label).join(' → ')}`,
    steps,
  };
}

function genPctOfQ() {
  const f = randChoice(PCT_FRIENDLY_STEPS);
  const useFrac = Math.random() < 0.65;
  if (useFrac) {
    const mult = rand(3, 25) * (Math.random() < 0.4 ? 10 : 1);
    const base = f.d * mult;
    const ans = (base / f.d) * f.n;
    const lbl = Math.random() < 0.5 ? f.mix : f.dec;
    return {
      kind: 'of',
      qText: `${lbl} of ${fmtNum(base)}`,
      ans: Number(ans.toFixed(2)),
      ansDisplay: fmtNum(ans, 2),
      steps: [`${lbl} = ${f.n}/${f.d}`, `${fmtNum(base)} × ${f.n}/${f.d} = ${fmtNum(ans, 2)}`],
    };
  }
  const pct = randChoice([5, 10, 12, 15, 18, 20, 22, 24, 25, 30, 35, 45, 55, 65, 75, 85, 95]);
  const base = rand(12, 250) * (Math.random() < 0.5 ? 10 : 4);
  const ans = (base * pct) / 100;
  return {
    kind: 'of',
    qText: `${pct}% of ${fmtNum(base)}`,
    ans: Number(ans.toFixed(2)),
    ansDisplay: fmtNum(ans, 2),
    steps: [`10% of ${fmtNum(base)} = ${fmtNum(base * 0.1)}`, `${pct}% of ${fmtNum(base)} = ${fmtNum(ans, 2)}`],
  };
}

function genFindPctChangeQ() {
  const f = randChoice(PCT_FRIENDLY_STEPS);
  const isInc = Math.random() < 0.5;
  const mult = rand(3, 20) * (Math.random() < 0.4 ? 5 : 1);
  const oldVal = f.d * mult;
  const delta = f.n * mult;
  const newVal = isInc ? oldVal + delta : oldVal - delta;
  const pct = (isInc ? 1 : -1) * (f.n * 100) / f.d;
  return {
    kind: 'chg',
    isInc,
    qText: `${fmtNum(oldVal)} → ${fmtNum(newVal)}`,
    ans: Number(pct.toFixed(2)),
    ansDisplay: fmtSignedPct(pct, 2),
    steps: [
      `Diff = ${fmtNum(newVal)} − ${fmtNum(oldVal)} = ${isInc ? '+' : '−'}${fmtNum(delta)}`,
      `Diff / Old = ${isInc ? '+' : '−'}${delta}/${oldVal} = ${isInc ? '+' : '−'}${f.n}/${f.d}`,
      `= ${isInc ? '+' : '−'}${f.dec} (${isInc ? '+' : '−'}${f.mix})`,
    ],
  };
}

// ══════════════════════════════════════════════
// PERCENTAGES HUB CONTROLLER (#op-pct)
// ══════════════════════════════════════════════
const pctState = {
  mode: 'succ',        // 'incdec' | 'succ' | 'of' | 'chg' | 'ref'
  view: 'grid',        // 'grid' | 'focus'
  ansVisible: false,
  count: 6,
  page: 0,
  // inc/dec filters
  idDir: 'both',
  idStyle: 'friendly',
  // successive filters
  succSteps: 'random', // '3'|'4'|'5'|'6'|'7'|'random'
  succAsk: 'mixed',    // 'net'|'final'|'mixed'
  succSign: 'mixed',   // 'mixed'|'inc'|'dec'
  succStyle: 'friendly',
  // data
  questions: [],
  focusQ: null,
  focusChecked: false,
  focusShowSteps: false,
  focusScore: { ok: 0, total: 0, streak: 0 },
};

function pctInit() {
  pctGenerate();
  pctUpdateToolbar();
}

function pctEnsureRendered() {
  if (!pctState.questions.length && pctState.mode !== 'ref') pctGenerate();
  pctRender();
}

function pctSwitchMode(mode) {
  pctState.mode = mode;
  pctState.ansVisible = false;
  pctState.focusChecked = false;
  pctState.focusShowSteps = false;
  closeMobileSidebars();

  document.querySelectorAll('#pct-combo-list .combo-item').forEach(el => {
    el.classList.toggle('active', el.dataset.pctmode === mode);
  });

  if (mode === 'ref') {
    pctState.view = 'grid';
  } else {
    pctGenerate();
  }
  pctUpdateToolbar();
  pctRender();
}

function pctSetOpt(key, val) {
  pctState[key] = val;
  pctState.ansVisible = false;
  pctState.focusChecked = false;
  pctState.focusShowSteps = false;
  pctGenerate();
  pctUpdateToolbar();
  pctRender();
}

function pctSetView(v) {
  pctState.view = v;
  pctState.focusChecked = false;
  pctState.focusShowSteps = false;
  if (v === 'focus' && !pctState.focusQ) pctNextFocusQ();
  pctUpdateToolbar();
  pctRender();
}

function pctGenerate() {
  if (pctState.mode === 'ref') return;
  const make = () => {
    if (pctState.mode === 'incdec') return genPctIncDecQ({ dir: pctState.idDir, style: pctState.idStyle });
    if (pctState.mode === 'succ') return genSuccessiveQ({
      count: pctState.succSteps,
      ask: pctState.succAsk,
      sign: pctState.succSign,
      style: pctState.succStyle,
    });
    if (pctState.mode === 'of') return genPctOfQ();
    return genFindPctChangeQ();
  };
  pctState.page = 0;
  pctState.questions = Array.from({ length: Math.max(pctState.count, 6) }, make);
  pctState.focusQ = make();
}

function pctPage(dir) {
  const perPage = 6;
  const maxPage = Math.max(0, Math.ceil(pctState.questions.length / perPage) - 1);
  pctState.page = Math.max(0, Math.min(maxPage, pctState.page + dir));
  pctRender();
}

function pctRefresh() {
  pctState.ansVisible = false;
  pctState.focusChecked = false;
  pctState.focusShowSteps = false;
  pctGenerate();
  pctUpdateToolbar();
  pctRender();
}

function pctToggleAns() {
  if (pctState.mode === 'ref') return;
  if (pctState.view === 'focus') {
    pctState.focusShowSteps = true;
    pctState.focusChecked = true;
    pctRender();
    return;
  }
  pctState.ansVisible = !pctState.ansVisible;
  pctUpdateToolbar();
  pctRender();
}

function pctUpdateToolbar() {
  const titles = {
    incdec: ['% Increment & Decrement', 'Apply +x% or −x% · click any card to reveal answer & fraction shortcut'],
    succ:   ['Successive % Change (3–7 Steps)', 'Chain 3 to 7 changes · use the Ratio Method to cancel & solve fast'],
    of:     ['% of a Number', 'Rapid mental percentage calculation with fraction shortcuts'],
    chg:    ['Find % Change', 'Compute exact % increase or decrease from Old → New'],
    ref:    ['% ↔ Fraction Reference', 'Essential competitive exam conversion chart (1/1 to 1/25)'],
  };
  document.getElementById('pct-toolbar-title').textContent = titles[pctState.mode][0];
  document.getElementById('pct-toolbar-sub').textContent = titles[pctState.mode][1];

  const ansBtn = document.getElementById('pct-ans-btn');
  if (ansBtn) {
    ansBtn.classList.toggle('hidden', pctState.mode === 'ref' || pctState.view === 'focus');
    ansBtn.textContent = pctState.ansVisible ? '🙈 Hide Answers' : '👁 Show Answers';
    ansBtn.className = pctState.ansVisible ? 'tool-btn ans-hide' : 'tool-btn ans-show';
  }
  const refBtn = document.getElementById('pct-refresh-btn');
  if (refBtn) refBtn.classList.toggle('hidden', pctState.mode === 'ref');
  const cntSel = document.getElementById('pct-count-select');
  if (cntSel) cntSel.classList.toggle('hidden', pctState.mode === 'ref' || pctState.view === 'focus');

  // Render filter control strip
  const strip = document.getElementById('pctControlStrip');
  if (!strip) return;
  if (pctState.mode === 'ref') {
    strip.classList.add('hidden');
    return;
  }
  strip.classList.remove('hidden');

  let html = `<div class="ctrl-group">
    <span class="ctrl-label">View</span>
    <button class="pill-btn ${pctState.view === 'grid' ? 'active' : ''}" onclick="pctSetView('grid')">▤ Grid</button>
    <button class="pill-btn ${pctState.view === 'focus' ? 'active' : ''}" onclick="pctSetView('focus')">◎ Focus Drill</button>
  </div>`;

  if (pctState.mode === 'incdec') {
    html += `<div class="ctrl-group">
      <span class="ctrl-label">Type</span>
      <button class="pill-btn ${pctState.idDir === 'both' ? 'active' : ''}" onclick="pctSetOpt('idDir','both')">Both</button>
      <button class="pill-btn ${pctState.idDir === 'inc' ? 'active' : ''}" onclick="pctSetOpt('idDir','inc')">+ Inc</button>
      <button class="pill-btn ${pctState.idDir === 'dec' ? 'active' : ''}" onclick="pctSetOpt('idDir','dec')">− Dec</button>
    </div>
    <div class="ctrl-group">
      <span class="ctrl-label">Style</span>
      <button class="pill-btn ${pctState.idStyle === 'friendly' ? 'active' : ''}" onclick="pctSetOpt('idStyle','friendly')">Fraction Friendly</button>
      <button class="pill-btn ${pctState.idStyle === 'int' ? 'active' : ''}" onclick="pctSetOpt('idStyle','int')">Integer %</button>
      <button class="pill-btn ${pctState.idStyle === 'dec' ? 'active' : ''}" onclick="pctSetOpt('idStyle','dec')">Decimal %</button>
      <button class="pill-btn ${pctState.idStyle === 'hard' ? 'active' : ''}" onclick="pctSetOpt('idStyle','hard')">Hard / &gt;100%</button>
    </div>`;
  } else if (pctState.mode === 'succ') {
    html += `<div class="ctrl-group">
      <span class="ctrl-label">Changes</span>
      ${['3','4','5','6','7','random'].map(k =>
        `<button class="pill-btn ${String(pctState.succSteps) === k ? 'active' : ''}" onclick="pctSetOpt('succSteps','${k}')">${k === 'random' ? '3–7 Mix' : k}</button>`
      ).join('')}
    </div>
    <div class="ctrl-group">
      <span class="ctrl-label">Find</span>
      <button class="pill-btn ${pctState.succAsk === 'net' ? 'active' : ''}" onclick="pctSetOpt('succAsk','net')">Net %</button>
      <button class="pill-btn ${pctState.succAsk === 'final' ? 'active' : ''}" onclick="pctSetOpt('succAsk','final')">Final Val</button>
      <button class="pill-btn ${pctState.succAsk === 'mixed' ? 'active' : ''}" onclick="pctSetOpt('succAsk','mixed')">Mixed</button>
    </div>
    <div class="ctrl-group">
      <span class="ctrl-label">Signs</span>
      <button class="pill-btn ${pctState.succSign === 'mixed' ? 'active' : ''}" onclick="pctSetOpt('succSign','mixed')">+/−</button>
      <button class="pill-btn ${pctState.succSign === 'inc' ? 'active' : ''}" onclick="pctSetOpt('succSign','inc')">All +</button>
      <button class="pill-btn ${pctState.succSign === 'dec' ? 'active' : ''}" onclick="pctSetOpt('succSign','dec')">All −</button>
    </div>
    <div class="ctrl-group">
      <span class="ctrl-label">Level</span>
      <button class="pill-btn ${pctState.succStyle === 'friendly' ? 'active' : ''}" onclick="pctSetOpt('succStyle','friendly')">Ratio Friendly</button>
      <button class="pill-btn ${pctState.succStyle === 'std' ? 'active' : ''}" onclick="pctSetOpt('succStyle','std')">Standard %</button>
      <button class="pill-btn ${pctState.succStyle === 'hard' ? 'active' : ''}" onclick="pctSetOpt('succStyle','hard')">Hard</button>
    </div>`;
  }

  strip.innerHTML = html;
}

function renderStepsHtml(steps, title = 'Fast Method') {
  return `<div class="step-title">${title}</div>` +
    steps.map(line => `<div class="step-line">• ${escapeHtml(line)}</div>`).join('');
}

function renderSuccChainHtml(q) {
  let html = `<div class="succ-chain">`;
  if (q.askType === 'final') {
    html += `<span class="succ-base">${fmtNum(q.base)}</span><span class="succ-arrow">→</span>`;
  }
  q.changes.forEach((c, i) => {
    html += `<span class="succ-pill ${c.isInc ? 'pos' : 'neg'}">${escapeHtml(c.label)}</span>`;
    if (i < q.changes.length - 1) html += `<span class="succ-arrow">→</span>`;
  });
  html += `<span class="succ-arrow">→</span><span class="succ-base" style="color:var(--pct)">?</span>`;
  html += `</div>`;
  return html;
}

function pctRender() {
  const area = document.getElementById('pct-area');
  if (!area) return;

  if (pctState.mode === 'ref') {
    area.className = 'grid-area';
    area.innerHTML = buildFracRefHtml();
    return;
  }

  if (pctState.view === 'focus') {
    area.className = 'focus-arena';
    pctRenderFocus(area);
    return;
  }

  // GRID VIEW — strict 3×2 zero-scroll page!
  area.className = 'grid-area';
  const perPage = 6;
  const totalPages = Math.max(1, Math.ceil(pctState.questions.length / perPage));
  pctState.page = Math.max(0, Math.min(totalPages - 1, pctState.page));
  const slice = pctState.questions.slice(pctState.page * perPage, pctState.page * perPage + perPage);
  const startIdx = pctState.page * perPage;

  let html = `<div class="pct-grid">`;

  slice.forEach((q, localIdx) => {
    const idx = startIdx + localIdx;
    const rev = pctState.ansVisible ? 'revealed' : '';
    if (q.kind === 'incdec') {
      const cls = q.isInc ? 'inc' : 'dec';
      html += `
        <div class="pct-card ${rev}" onclick="this.classList.toggle('revealed')">
          <div class="pct-card-top">
            <span class="pct-idx">#${idx + 1}</span>
            <div style="display:flex;gap:5px;align-items:center">
              <button class="hint-mini-btn" onclick="event.stopPropagation();this.closest('.pct-card').classList.toggle('show-hint')">💡 Hint</button>
              <span class="pct-badge ${cls}">${q.isInc ? '▲ Increase' : '▼ Decrease'}</span>
            </div>
          </div>
          <div class="pct-q-main">
            <span class="val-hl">${fmtNum(q.base)}</span>
            <span class="muted-hl"> ${q.isInc ? 'increased by' : 'decreased by'} </span>
            <span class="${q.isInc ? 'inc-hl' : 'dec-hl'}">${q.isInc ? '+' : '−'}${escapeHtml(q.pctLabel)}</span>
          </div>
          <div class="pct-ans-row">
            <span class="pct-ans-label">New Value</span>
            <span class="pct-ans-blank">_ _ _</span>
            <span class="pct-ans-val">${fmtNum(q.ans, 2)}</span>
          </div>
          <div class="pct-steps">${renderStepsHtml(q.steps, 'Fraction Shortcut')}</div>
        </div>`;
    } else if (q.kind === 'succ') {
      const negCls = q.askType === 'net' ? (q.netPct < 0 ? 'neg' : 'pos') : '';
      html += `
        <div class="pct-card ${rev}" onclick="this.classList.toggle('revealed')">
          <div class="pct-card-top">
            <span class="pct-idx">#${idx + 1} · ${q.nSteps} Changes</span>
            <div style="display:flex;gap:5px;align-items:center">
              <button class="hint-mini-btn" onclick="event.stopPropagation();this.closest('.pct-card').classList.toggle('show-hint')">💡 Ratio</button>
              <span class="pct-badge mix">${q.askType === 'net' ? 'Find Net %' : 'Find Final'}</span>
            </div>
          </div>
          ${renderSuccChainHtml(q)}
          <div class="pct-ans-row">
            <span class="pct-ans-label">${q.askType === 'net' ? 'Net Change' : 'Final Value'}</span>
            <span class="pct-ans-blank">_ _ _</span>
            <span class="pct-ans-val ${negCls}">${escapeHtml(q.ansDisplay)}</span>
          </div>
          <div class="pct-steps">${renderStepsHtml(q.steps, 'Ratio Method Breakdown')}</div>
        </div>`;
    } else if (q.kind === 'of') {
      html += `
        <div class="pct-card ${rev}" onclick="this.classList.toggle('revealed')">
          <div class="pct-card-top">
            <span class="pct-idx">#${idx + 1}</span>
            <span class="pct-badge mix">% of Value</span>
          </div>
          <div class="pct-q-main">${escapeHtml(q.qText)} = ?</div>
          <div class="pct-ans-row">
            <span class="pct-ans-label">Answer</span>
            <span class="pct-ans-blank">_ _ _</span>
            <span class="pct-ans-val">${escapeHtml(q.ansDisplay)}</span>
          </div>
          <div class="pct-steps">${renderStepsHtml(q.steps, 'Shortcut')}</div>
        </div>`;
    } else {
      html += `
        <div class="pct-card ${rev}" onclick="this.classList.toggle('revealed')">
          <div class="pct-card-top">
            <span class="pct-idx">#${idx + 1}</span>
            <span class="pct-badge ${q.isInc ? 'inc' : 'dec'}">${q.isInc ? '▲ Gain %' : '▼ Drop %'}</span>
          </div>
          <div class="pct-q-main">${escapeHtml(q.qText)}</div>
          <div class="pct-ans-row">
            <span class="pct-ans-label">% Change</span>
            <span class="pct-ans-blank">_ _ _</span>
            <span class="pct-ans-val ${q.isInc ? 'pos' : 'neg'}">${escapeHtml(q.ansDisplay)}</span>
          </div>
          <div class="pct-steps">${renderStepsHtml(q.steps, 'Calculation')}</div>
        </div>`;
    }
  });

  html += `</div><div class="grid-tip">
    <span>💡 Click any card for answer &amp; steps · <b>💡 Hint / Ratio</b> peeks shortcut</span>
    ${totalPages > 1 ? `<div class="pager-bar">
      <button class="pager-btn" onclick="pctPage(-1)" ${pctState.page === 0 ? 'disabled' : ''}>‹ Prev</button>
      <span class="mono" style="font-size:0.68rem">${pctState.page + 1} / ${totalPages}</span>
      <button class="pager-btn" onclick="pctPage(1)" ${pctState.page >= totalPages - 1 ? 'disabled' : ''}>Next ›</button>
    </div>` : `<span>Zero-scroll fitted grid</span>`}
  </div>`;
  area.innerHTML = html;
}

function pctRenderFocus(area) {
  const q = pctState.focusQ;
  if (!q) { pctNextFocusQ(); return; }
  const s = pctState.focusScore;
  const acc = s.total > 0 ? Math.round((s.ok / s.total) * 100) + '%' : '—';
  const unit = q.kind === 'succ' && q.askType === 'net' ? '%' : q.kind === 'chg' ? '%' : '';
  const ansStr = q.ansDisplay !== undefined ? q.ansDisplay : fmtNum(q.ans, 2);

  let promptHtml = '';
  if (q.kind === 'succ') {
    promptHtml = `<div style="font-size:0.78rem;color:var(--pct);font-weight:700;text-transform:uppercase;letter-spacing:1px">${q.nSteps} Successive Changes · Find ${q.askType === 'net' ? 'Net % Change (use - for loss)' : 'Final Value'}</div>` + renderSuccChainHtml(q);
  } else if (q.kind === 'incdec') {
    promptHtml = `<div style="font-size:0.76rem;color:${q.isInc ? 'var(--green)' : 'var(--sub)'};font-weight:700;text-transform:uppercase;letter-spacing:1px">${q.isInc ? '▲ Percentage Increase' : '▼ Percentage Decrease'}</div>
      <div class="focus-q">${fmtNum(q.base)} <span style="color:var(--muted2);font-family:var(--font-ui);font-size:0.72em">${q.isInc ? 'increased by' : 'decreased by'}</span> <span style="color:${q.isInc ? 'var(--green)' : 'var(--sub)'}">${q.isInc ? '+' : '−'}${escapeHtml(q.pctLabel)}</span></div>`;
  } else {
    promptHtml = `<div class="focus-q">${escapeHtml(q.qText)} = ?</div>`;
  }

  let cardState = '';
  let fbHtml = '';
  if (pctState.focusChecked && pctState.focusLastOk === true) {
    cardState = 'correct';
    fbHtml = `<div class="focus-feedback ok">✓ Spot on! Answer: ${escapeHtml(ansStr)}</div>`;
  } else if (pctState.focusChecked && pctState.focusLastOk === false) {
    cardState = 'wrong';
    fbHtml = `<div class="focus-feedback no">✕ Correct answer: ${escapeHtml(ansStr)}</div>`;
  } else if (pctState.focusChecked) {
    fbHtml = `<div class="focus-feedback ok">Answer: ${escapeHtml(ansStr)}</div>`;
  }

  area.innerHTML = `
    <div class="mcq-stats-row">
      <span class="stat-chip">Drill <span class="sv">${s.ok}/${s.total}</span></span>
      <span class="stat-chip acc">Accuracy <span class="sv">${acc}</span></span>
      <span class="stat-chip streak">🔥 <span class="sv">${s.streak}</span></span>
    </div>
    <div class="focus-card ${cardState} flash-in" id="pctFocusCard">
      ${promptHtml}
      <div class="focus-input-row">
        <input id="pctFocusInput" class="focus-input" type="text" inputmode="decimal"
          placeholder="${unit === '%' ? 'e.g. +8 or -12.5' : 'Type answer...'}"
          value="${escapeHtml(pctState.focusInputVal || '')}"
          ${pctState.focusChecked ? 'disabled' : ''}
          onkeydown="if(event.key==='Enter'){event.preventDefault();${pctState.focusChecked ? 'pctNextFocusQ()' : 'pctCheckFocus()'}}">
        ${unit ? `<span class="focus-unit">${unit}</span>` : ''}
      </div>
      ${fbHtml}
      <div class="focus-btns">
        ${!pctState.focusChecked
          ? `<button class="tool-btn accent-pct" onclick="pctCheckFocus()">✓ Check (Enter)</button>
             <button class="tool-btn" onclick="pctToggleFocusSteps()">💡 Hint</button>
             <button class="tool-btn" onclick="pctRevealFocus()">👁 Show Answer</button>`
          : `<button class="tool-btn accent-pct" onclick="pctNextFocusQ()">Next Question → (Enter)</button>`
        }
      </div>
      ${pctState.focusShowSteps ? `<div class="focus-steps">${renderStepsHtml(q.steps, q.kind === 'succ' ? 'Ratio Method Steps' : 'Shortcut Steps')}</div>` : ''}
    </div>`;

  if (!pctState.focusChecked) {
    const inp = document.getElementById('pctFocusInput');
    if (inp) setTimeout(() => inp.focus(), 20);
  }
}

function pctToggleFocusSteps() {
  pctState.focusShowSteps = !pctState.focusShowSteps;
  const inp = document.getElementById('pctFocusInput');
  if (inp) pctState.focusInputVal = inp.value;
  pctRender();
}

function pctCheckFocus() {
  const inp = document.getElementById('pctFocusInput');
  if (!inp) return;
  const raw = inp.value.trim().replace(/[,\s%]/g, '').replace('−', '-');
  const val = parseFloat(raw);
  if (!Number.isFinite(val)) {
    showToast('Enter a valid number first');
    return;
  }
  pctState.focusInputVal = inp.value;
  const target = pctState.focusQ.ans;
  const tol = Math.max(0.06, Math.abs(target) * 0.002);
  const ok = Math.abs(val - target) <= tol;
  pctState.focusChecked = true;
  pctState.focusShowSteps = true;
  pctState.focusLastOk = ok;
  pctState.focusScore.total++;
  if (ok) { pctState.focusScore.ok++; pctState.focusScore.streak++; }
  else pctState.focusScore.streak = 0;
  recordAttempt(ok);
  pctRender();
}

function pctRevealFocus() {
  pctState.focusChecked = true;
  pctState.focusShowSteps = true;
  pctState.focusLastOk = null;
  pctRender();
}

function pctNextFocusQ() {
  pctState.focusChecked = false;
  pctState.focusShowSteps = false;
  pctState.focusLastOk = null;
  pctState.focusInputVal = '';
  if (pctState.mode === 'incdec') pctState.focusQ = genPctIncDecQ({ dir: pctState.idDir, style: pctState.idStyle });
  else if (pctState.mode === 'succ') pctState.focusQ = genSuccessiveQ({
    count: pctState.succSteps,
    ask: pctState.succAsk,
    sign: pctState.succSign,
    style: pctState.succStyle,
  });
  else if (pctState.mode === 'of') pctState.focusQ = genPctOfQ();
  else pctState.focusQ = genFindPctChangeQ();
  pctRender();
}

function pctHandleKey(e) {
  if (pctState.view !== 'focus' || pctState.mode === 'ref') return false;
  if (e.key === 'Enter' && pctState.focusChecked) {
    e.preventDefault();
    pctNextFocusQ();
    return true;
  }
  return false;
}

// ══════════════════════════════════════════════
// PERCENTAGE ↔ FRACTION MCQ QUIZ (#op-mcq)
// ══════════════════════════════════════════════
const mcqState = {
  dir: 'pct2frac',     // 'pct2frac' | 'frac2pct' | 'mixed'
  fmt: 'both',         // 'dec' | 'mix' | 'both'
  pool: 'ext',         // 'core' | 'ext' | 'pro' | 'imp' | 'all'
  mode: 'endless',     // 'endless' | '10' | '20' | '30' | 'weak'
  timerSec: 0,         // 0 = off, else seconds
  current: null,
  answered: false,
  selectedIdx: -1,
  qNum: 0,
  correct: 0,
  streak: 0,
  bestStreak: 0,
  sessionMissed: [],
  finished: false,
  raf: null,
  startTime: 0,
};

function mcqGetPool() {
  if (mcqState.mode === 'weak') {
    const set = new Set(appState.weakMcqKeys || []);
    const weak = MCQ_BANK.filter(x => set.has(x.key));
    if (weak.length >= 4) return weak;
  }
  if (mcqState.pool === 'core') return MCQ_BANK.filter(x => x.tier === 'core');
  if (mcqState.pool === 'ext')  return MCQ_BANK.filter(x => x.tier === 'core' || x.tier === 'ext');
  if (mcqState.pool === 'pro')  return MCQ_BANK.filter(x => x.tier !== 'imp');
  if (mcqState.pool === 'imp')  return MCQ_BANK.filter(x => x.tier === 'imp');
  return MCQ_BANK;
}

function mcqFormatPct(item) {
  if (mcqState.fmt === 'dec') return item.dec;
  if (mcqState.fmt === 'mix') return item.mix;
  return Math.random() < 0.5 ? item.dec : item.mix;
}

function mcqFormatPctFixed(item, useMix) {
  return useMix ? item.mix : item.dec;
}

function genMcqQuestion(opts = {}) {
  const pool = opts.poolItems || mcqGetPool();
  const target = randChoice(pool);
  const dirMode = opts.dir || mcqState.dir;
  const dir = dirMode === 'mixed' ? (Math.random() < 0.5 ? 'pct2frac' : 'frac2pct') : dirMode;
  const useMix = (opts.fmt || mcqState.fmt) === 'mix'
    ? true
    : (opts.fmt || mcqState.fmt) === 'dec'
      ? false
      : Math.random() < 0.5;

  // Smart plausible distractors — close in numeric % value!
  const candidates = MCQ_BANK
    .filter(x => x.key !== target.key && Math.abs(x.pctVal - target.pctVal) > 0.2)
    .sort((a, b) => Math.abs(a.pctVal - target.pctVal) - Math.abs(b.pctVal - target.pctVal));

  // Take from closest 12 to keep distractors realistic and exam-like
  const near = shuffleArr(candidates.slice(0, 12));
  const distractors = [];
  const usedKeys = new Set([target.key]);
  for (const c of near) {
    if (distractors.length >= 3) break;
    if (!usedKeys.has(c.key)) {
      usedKeys.add(c.key);
      distractors.push(c);
    }
  }

  const allItems = shuffleArr([target, ...distractors]);
  const correctIdx = allItems.findIndex(x => x.key === target.key);

  const prompt = dir === 'pct2frac' ? mcqFormatPctFixed(target, useMix) : target.key;
  const options = allItems.map(x => dir === 'pct2frac' ? x.key : mcqFormatPctFixed(x, useMix));

  const tip = target.n === 1
    ? `Memorize: 1/${target.d} = ${target.dec} (${target.mix})`
    : `${target.key} = ${target.n} × (1/${target.d}) = ${target.n} × ${toDecPctString(1, target.d)} ≈ ${target.dec} (${target.mix})`;

  return { target, dir, useMix, prompt, options, correctIdx, tip };
}

function mcqInit() {
  // Lazy render on switchOp('mcq')
}

function mcqEnsureRendered() {
  if (!mcqState.current && !mcqState.finished) mcqNext(true);
  else mcqRender();
}

function mcqSetOpt(key, val) {
  mcqStopTimer();
  mcqState[key] = val;
  if (key === 'mode') {
    mcqState.qNum = 0;
    mcqState.correct = 0;
    mcqState.streak = 0;
    mcqState.sessionMissed = [];
    mcqState.finished = false;
  }
  mcqUpdateControls();
  mcqNext(true);
}

function mcqRestartSprint() {
  mcqStopTimer();
  mcqState.qNum = 0;
  mcqState.correct = 0;
  mcqState.streak = 0;
  mcqState.sessionMissed = [];
  mcqState.finished = false;
  mcqNext(true);
}

function mcqUpdateControls() {
  const strip = document.getElementById('mcqControlStrip');
  if (!strip) return;
  const weakCnt = (appState.weakMcqKeys || []).length;
  strip.innerHTML = `
    <div class="ctrl-group">
      <span class="ctrl-label">Direction</span>
      <button class="pill-btn ${mcqState.dir === 'pct2frac' ? 'mcq-active' : ''}" onclick="mcqSetOpt('dir','pct2frac')">% → Frac</button>
      <button class="pill-btn ${mcqState.dir === 'frac2pct' ? 'mcq-active' : ''}" onclick="mcqSetOpt('dir','frac2pct')">Frac → %</button>
      <button class="pill-btn ${mcqState.dir === 'mixed' ? 'mcq-active' : ''}" onclick="mcqSetOpt('dir','mixed')">Mixed</button>
    </div>
    <div class="ctrl-group">
      <span class="ctrl-label">Format</span>
      <button class="pill-btn ${mcqState.fmt === 'dec' ? 'mcq-active' : ''}" onclick="mcqSetOpt('fmt','dec')">16.67%</button>
      <button class="pill-btn ${mcqState.fmt === 'mix' ? 'mcq-active' : ''}" onclick="mcqSetOpt('fmt','mix')">16⅔%</button>
      <button class="pill-btn ${mcqState.fmt === 'both' ? 'mcq-active' : ''}" onclick="mcqSetOpt('fmt','both')">Both</button>
    </div>
    <div class="ctrl-group">
      <span class="ctrl-label">Pool</span>
      <button class="pill-btn ${mcqState.pool === 'core' ? 'mcq-active' : ''}" onclick="mcqSetOpt('pool','core')">1/2–1/12</button>
      <button class="pill-btn ${mcqState.pool === 'ext' ? 'mcq-active' : ''}" onclick="mcqSetOpt('pool','ext')">1/2–1/20</button>
      <button class="pill-btn ${mcqState.pool === 'pro' ? 'mcq-active' : ''}" onclick="mcqSetOpt('pool','pro')">Pro Multi</button>
      <button class="pill-btn ${mcqState.pool === 'imp' ? 'mcq-active' : ''}" onclick="mcqSetOpt('pool','imp')">&gt;100%</button>
      <button class="pill-btn ${mcqState.pool === 'all' ? 'mcq-active' : ''}" onclick="mcqSetOpt('pool','all')">All</button>
    </div>
    <div class="ctrl-group">
      <span class="ctrl-label">Mode</span>
      <button class="pill-btn ${mcqState.mode === 'endless' ? 'mcq-active' : ''}" onclick="mcqSetOpt('mode','endless')">∞</button>
      <button class="pill-btn ${mcqState.mode === '10' ? 'mcq-active' : ''}" onclick="mcqSetOpt('mode','10')">10 Qs</button>
      <button class="pill-btn ${mcqState.mode === '20' ? 'mcq-active' : ''}" onclick="mcqSetOpt('mode','20')">20 Qs</button>
      <button class="pill-btn ${mcqState.mode === '30' ? 'mcq-active' : ''}" onclick="mcqSetOpt('mode','30')">30 Qs</button>
      ${weakCnt > 0 ? `<button class="pill-btn ${mcqState.mode === 'weak' ? 'mcq-active' : ''}" onclick="mcqSetOpt('mode','weak')">Weak (${weakCnt})</button>` : ''}
    </div>
    <div class="ctrl-group">
      <span class="ctrl-label">Timer</span>
      ${[0, 8, 5, 3].map(s =>
        `<button class="pill-btn ${mcqState.timerSec === s ? 'mcq-active' : ''}" onclick="mcqSetOpt('timerSec',${s})">${s === 0 ? 'Off' : s + 's'}</button>`
      ).join('')}
    </div>`;
}

function mcqStopTimer() {
  if (mcqState.raf) { cancelAnimationFrame(mcqState.raf); mcqState.raf = null; }
}

function mcqStartTimer() {
  mcqStopTimer();
  if (!mcqState.timerSec || mcqState.answered) return;
  const fill = document.getElementById('mcqProgressFill');
  if (!fill) return;
  const duration = mcqState.timerSec * 1000;
  mcqState.startTime = performance.now();

  const step = (now) => {
    if (mcqState.answered || currentOp !== 'mcq') return;
    const elapsed = now - mcqState.startTime;
    const pct = Math.max(0, 1 - elapsed / duration);
    fill.style.width = (pct * 100) + '%';
    fill.className = 'mcq-progress-fill' + (pct < 0.28 ? ' danger' : pct < 0.55 ? ' warn' : '');
    if (elapsed >= duration) {
      mcqPick(-1, true); // time out
    } else {
      mcqState.raf = requestAnimationFrame(step);
    }
  };
  mcqState.raf = requestAnimationFrame(step);
}

function mcqNext(isFirst = false) {
  mcqStopTimer();
  const limit = ['10', '20', '30'].includes(mcqState.mode) ? parseInt(mcqState.mode, 10) : 0;
  if (!isFirst && limit > 0 && mcqState.qNum >= limit) {
    mcqState.finished = true;
    mcqRenderSummary();
    return;
  }
  mcqState.current = genMcqQuestion();
  mcqState.answered = false;
  mcqState.selectedIdx = -1;
  mcqState.qNum++;
  mcqUpdateControls();
  mcqRender();
  mcqStartTimer();
}

function mcqPick(idx, timedOut = false) {
  if (mcqState.answered || !mcqState.current) return;
  mcqStopTimer();
  mcqState.answered = true;
  mcqState.selectedIdx = idx;

  const q = mcqState.current;
  const ok = !timedOut && idx === q.correctIdx;

  if (ok) {
    mcqState.correct++;
    mcqState.streak++;
    if (mcqState.streak > mcqState.bestStreak) mcqState.bestStreak = mcqState.streak;
    // Remove from weak list if mastered
    appState.weakMcqKeys = (appState.weakMcqKeys || []).filter(k => k !== q.target.key);
  } else {
    mcqState.streak = 0;
    mcqState.sessionMissed.push({ key: q.target.key, dec: q.target.dec, mix: q.target.mix });
    if (!(appState.weakMcqKeys || []).includes(q.target.key)) {
      appState.weakMcqKeys = [...(appState.weakMcqKeys || []), q.target.key].slice(-30);
    }
  }
  recordAttempt(ok);
  mcqUpdateControls();
  mcqRender(timedOut);
}

function mcqRender(timedOut = false) {
  const arena = document.getElementById('mcq-arena');
  if (!arena) return;
  if (mcqState.finished) { mcqRenderSummary(); return; }
  const q = mcqState.current;
  if (!q) return;

  const limit = ['10', '20', '30'].includes(mcqState.mode) ? parseInt(mcqState.mode, 10) : 0;
  const answeredTotal = mcqState.answered ? mcqState.qNum : Math.max(0, mcqState.qNum - 1);
  const acc = answeredTotal > 0 ? Math.round((mcqState.correct / answeredTotal) * 100) + '%' : '—';
  const dirLabel = q.dir === 'pct2frac' ? 'Percentage → Fraction' : 'Fraction → Percentage';
  const subLabel = q.dir === 'pct2frac' ? 'Select the equivalent simplified fraction' : 'Select the equivalent percentage';
  const keys = ['1', '2', '3', '4'];

  const timerHtml = mcqState.timerSec > 0
    ? `<div class="mcq-progress-track"><div class="mcq-progress-fill" id="mcqProgressFill" style="width:${mcqState.answered ? 0 : 100}%"></div></div>`
    : '';

  const optsHtml = q.options.map((opt, i) => {
    let cls = '';
    if (mcqState.answered) {
      if (i === q.correctIdx) cls = 'correct';
      else if (i === mcqState.selectedIdx) cls = 'wrong';
      else cls = 'dimmed';
    }
    return `<button class="mcq-opt ${cls}" ${mcqState.answered ? 'disabled' : ''} onclick="mcqPick(${i})">
      <span class="mcq-opt-key">${keys[i]}</span>
      <span class="mcq-opt-val">${escapeHtml(opt)}</span>
    </button>`;
  }).join('');

  let tipHtml = '';
  if (mcqState.answered) {
    const ok = !timedOut && mcqState.selectedIdx === q.correctIdx;
    const prefix = timedOut ? '⏰ Time up! ' : ok ? '✓ Correct! ' : '✕ Not quite. ';
    tipHtml = `<div class="mcq-tip-box ${ok ? 'good' : 'bad'}"><strong>${prefix}</strong>${escapeHtml(q.tip)}</div>`;
  }

  arena.innerHTML = `
    <div class="mcq-stats-row">
      <span class="stat-chip">Q <span class="sv">${mcqState.qNum}${limit ? ' / ' + limit : ''}</span></span>
      <span class="stat-chip acc">Score <span class="sv">${mcqState.correct} (${acc})</span></span>
      <span class="stat-chip streak">🔥 <span class="sv">${mcqState.streak}</span></span>
      <span class="stat-chip">Best <span class="sv">${mcqState.bestStreak}</span></span>
    </div>
    <div class="mcq-card ${!mcqState.answered ? 'flash-in' : ''}">
      ${timerHtml}
      <div class="mcq-prompt-wrap">
        <span class="mcq-dir-badge">${dirLabel}</span>
        <div class="mcq-prompt">${escapeHtml(q.prompt)}</div>
        <div class="mcq-prompt-sub">${subLabel}</div>
      </div>
      <div class="mcq-options">${optsHtml}</div>
      ${tipHtml}
      <div class="mcq-footer">
        <span style="font-size:0.72rem;color:var(--muted)">Keys: <kbd>1</kbd>–<kbd>4</kbd> pick · <kbd>Enter</kbd> next</span>
        ${mcqState.answered
          ? `<button class="mcq-next-btn" onclick="mcqNext()">${limit && mcqState.qNum >= limit ? 'View Summary →' : 'Next Question →'}</button>`
          : `<button class="tool-btn" onclick="mcqPick(-1, true)">Skip</button>`}
      </div>
    </div>`;
}

function mcqRenderSummary() {
  const arena = document.getElementById('mcq-arena');
  const limit = parseInt(mcqState.mode, 10) || mcqState.qNum;
  const acc = Math.round((mcqState.correct / Math.max(1, limit)) * 100);
  const weakHtml = mcqState.sessionMissed.length > 0
    ? `<div style="font-size:0.76rem;color:var(--muted2);font-weight:700;text-transform:uppercase;letter-spacing:0.8px">Review Missed Pairs</div>
       <div class="weak-list">${mcqState.sessionMissed.map(m => `<span class="weak-chip">${m.key} = ${m.dec} (${m.mix})</span>`).join('')}</div>`
    : `<div style="color:var(--green);font-weight:700">🎉 Perfect sprint! Zero mistakes!</div>`;

  arena.innerHTML = `
    <div class="mcq-summary">
      <div style="font-size:1.3rem;font-weight:800">Sprint Complete!</div>
      <div class="sum-kpi-row">
        <div class="sum-kpi"><div class="sum-kpi-val" style="color:var(--green)">${mcqState.correct}</div><div class="sum-kpi-lbl">Correct</div></div>
        <div class="sum-kpi"><div class="sum-kpi-val" style="color:var(--red)">${limit - mcqState.correct}</div><div class="sum-kpi-lbl">Missed</div></div>
        <div class="sum-kpi"><div class="sum-kpi-val" style="color:var(--mcq)">${acc}%</div><div class="sum-kpi-lbl">Accuracy</div></div>
        <div class="sum-kpi"><div class="sum-kpi-val" style="color:var(--sq)">${mcqState.bestStreak}</div><div class="sum-kpi-lbl">Best Streak</div></div>
      </div>
      ${weakHtml}
      <div class="focus-btns" style="margin-top:6px">
        <button class="mcq-next-btn" onclick="mcqRestartSprint()">↺ Play Again</button>
        ${(appState.weakMcqKeys || []).length > 0 ? `<button class="tool-btn accent-mcq" onclick="mcqSetOpt('mode','weak')">Drill Weak (${appState.weakMcqKeys.length})</button>` : ''}
      </div>
    </div>`;
}

function mcqHandleKey(e) {
  if (mcqState.finished) return false;
  const k = e.key.toLowerCase();
  const map = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
  if (!mcqState.answered && k in map) {
    e.preventDefault();
    mcqPick(map[k]);
    return true;
  }
  if (mcqState.answered && (e.key === 'Enter' || e.code === 'Space')) {
    e.preventDefault();
    mcqNext();
    return true;
  }
  return false;
}
