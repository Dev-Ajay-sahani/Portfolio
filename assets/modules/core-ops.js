/* ══════════════════════════════════════════════════════════════
   Math∞Suite — Core Operations
   Addition · Subtraction · Multiplication · Division
   Roots & Powers · Tables Testing · Power Play (BODMAS)
══════════════════════════════════════════════════════════════ */

// ══════════════════════════════════════════════
// ADDITION
// ══════════════════════════════════════════════
const addSizes = [
  { key: 'basic', label: 'Basic Cards', mode: 'basic' },
  { key: '5x5',   label: '5×5 Grid',    mode: 'grid', n: 5  },
  { key: '6x6',   label: '6×6 Grid',    mode: 'grid', n: 6  },
  { key: '7x7',   label: '7×7 Grid',    mode: 'grid', n: 7  },
  { key: '8x8',   label: '8×8 Grid',    mode: 'grid', n: 8  },
  { key: '9x9',   label: '9×9 Grid',    mode: 'grid', n: 9  },
  { key: '10x10', label: '10×10 Grid',  mode: 'grid', n: 10 },
];

let addCurrent = 'basic';
let addCardCount = 18;
let addData = {};
let addAnsVisible = false;

const addCombos = [];
for (let a = 2; a <= 6; a++) {
  for (let b = 2; b <= a; b++) {
    addCombos.push({ a, b, key: `${a}x${b}` });
  }
}

function addGenData(key) {
  const cfg = addSizes.find(s => s.key === key);
  if (cfg.mode === 'basic') {
    const questions = Array.from({ length: addCardCount }, () => {
      const a = rand(10, 99);
      const b = rand(10, 99);
      return { a, b, ans: a + b };
    });
    addData[key] = { mode: 'basic', questions };
  } else {
    const grid = Array.from({ length: cfg.n }, () =>
      Array.from({ length: cfg.n }, () => rand(10, 99))
    );
    addData[key] = { mode: 'grid', grid, n: cfg.n };
  }
}

function addRenderTable(key) {
  const d = addData[key];
  const wrap = document.getElementById('add-table-wrap');
  const visible = addAnsVisible;

  if (d.mode === 'basic') {
    const n = d.questions.length;
    const cols = n <= 12 ? 4 : n <= 15 ? 5 : 6;
    const rows = Math.ceil(n / cols);
    let html = `<div class="q-grid" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr))">`;
    d.questions.forEach((q, idx) => {
      html += `
        <div class="q-card ${visible ? 'revealed' : ''}" onclick="this.classList.toggle('revealed')">
          <span class="q-card-idx">${idx + 1}</span>
          <div class="q-num">${q.a}</div>
          <div class="q-op-line">
            <span class="q-op-sym add-sym">+</span>
            <span class="q-second">${q.b}</span>
          </div>
          <div class="q-ans-line">
            <span class="blank-span q-blank">_ _ _</span>
            <span class="ans-span q-answer" style="color:var(--add)">${q.ans}</span>
          </div>
        </div>`;
    });
    html += `</div>`;
    wrap.className = 'add-table-wrap';
    wrap.innerHTML = html;
    return;
  }

  const { grid, n } = d;
  const rowTotals = grid.map(row => row.reduce((s, v) => s + v, 0));
  const colTotals = Array.from({ length: n }, (_, ci) => grid.reduce((s, row) => s + row[ci], 0));
  const grand = rowTotals.reduce((a, b) => a + b, 0);

  let html = `<table><thead><tr>`;
  html += `<th style="color:var(--muted)">#</th>`;
  for (let c = 0; c < n; c++) html += `<th style="color:var(--muted)">C${c + 1}</th>`;
  html += `<th style="color:var(--add)">Σ row</th></tr></thead><tbody>`;

  grid.forEach((row, ri) => {
    html += `<tr><th style="color:var(--muted)">R${ri + 1}</th>`;
    row.forEach(v => { html += `<td>${v}</td>`; });
    html += `<td class="total-col" onclick="this.classList.toggle('cell-revealed')" title="Click to reveal"><span class="ans-span">${rowTotals[ri]}</span><span class="blank-span">?</span></td>`;
    html += `</tr>`;
  });

  html += `<tr><th style="color:var(--sub)">Σ col</th>`;
  colTotals.forEach(ct => {
    html += `<td class="total-row" onclick="this.classList.toggle('cell-revealed')" title="Click to reveal"><span class="ans-span">${ct}</span><span class="blank-span">?</span></td>`;
  });
  html += `<td class="total-corner" onclick="this.classList.toggle('cell-revealed')" title="Click to reveal"><span class="ans-span">${grand}</span><span class="blank-span">?</span></td></tr>`;
  html += `</tbody></table>`;

  wrap.innerHTML = html;
  wrap.className = 'add-table-wrap' + (visible ? ' add-answers' : '');
}

function addSwitchTab(key) {
  addCurrent = key;
  addAnsVisible = false;
  const btn = document.getElementById('add-ans-btn');
  btn.textContent = '👁 Show Answers';
  btn.className = 'tool-btn ans-show';
  document.querySelectorAll('#add-tab-bar .add-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.key === key);
  });
  const cfg = addSizes.find(s => s.key === key);
  document.getElementById('add-toolbar-sub').textContent =
    cfg.mode === 'basic'
      ? `2-digit addition cards · click any card to peek`
      : `Sum each row & column (${cfg.n}×${cfg.n} grid) · click any ? cell to peek`;
  if (!addData[key]) addGenData(key);
  addRenderTable(key);
}

function addSetCount(val) {
  addCardCount = parseInt(val, 10) || 24;
  if (addCurrent === 'basic') {
    addGenData('basic');
    addRenderTable('basic');
  }
}

function addRefresh() {
  addGenData(addCurrent);
  addRenderTable(addCurrent);
}

function addToggleAns() {
  addAnsVisible = !addAnsVisible;
  const btn = document.getElementById('add-ans-btn');
  btn.textContent = addAnsVisible ? '🙈 Hide Answers' : '👁 Show Answers';
  btn.className = addAnsVisible ? 'tool-btn ans-hide' : 'tool-btn ans-show';
  addRenderTable(addCurrent);
}

function addInit() {
  const bar = document.getElementById('add-tab-bar');
  bar.innerHTML = '';
  addSizes.forEach(s => {
    const btn = document.createElement('button');
    btn.className = 'add-tab' + (s.key === addCurrent ? ' active' : '');
    btn.dataset.key = s.key;
    btn.textContent = s.label;
    btn.onclick = () => addSwitchTab(s.key);
    bar.appendChild(btn);
    addGenData(s.key);
  });
  addRenderTable(addCurrent);
}

// ══════════════════════════════════════════════
// SUBTRACTION / MULTIPLICATION / DIVISION
// ══════════════════════════════════════════════
const subCombos = [];
for (let m = 3; m <= 6; m++) {
  for (let s = 2; s <= m; s++) subCombos.push({ a: m, b: s, key: `${m}x${s}` });
}

const mulCombos = [];
for (let a = 1; a <= 6; a++) {
  for (let b = 1; b <= a; b++) mulCombos.push({ a, b, key: `${a}x${b}` });
}

const divCombos = [];
for (let d = 2; d <= 6; d++) {
  for (let v = 1; v < d; v++) divCombos.push({ a: d, b: v, key: `${d}d${v}`, small: false });
}
for (let d = 1; d <= 5; d++) {
  for (let v = d + 1; v <= 6; v++) divCombos.push({ a: d, b: v, key: `r${d}d${v}`, small: true });
}

const opState = {
  sub: { combos: subCombos, current: subCombos[0].key, ansVisible: false, count: 0, data: {} },
  mul: { combos: mulCombos, current: mulCombos[0].key, ansVisible: false, count: 0, data: {} },
  div: { combos: divCombos, current: divCombos[0].key, ansVisible: false, count: 0, data: {} },
};

function opComboLabel(op, combo) {
  if (op === 'sub') return `${combo.a}-digit − ${combo.b}-digit`;
  if (op === 'mul') return `${combo.a}-digit × ${combo.b}-digit`;
  return combo.small ? `${combo.a}-digit ÷ ${combo.b}-digit (0.xxx)` : `${combo.a}-digit ÷ ${combo.b}-digit`;
}

function opBadge(op, combo) {
  if (op === 'sub') return `${combo.a}d−${combo.b}d`;
  if (op === 'mul') return `${combo.a}d×${combo.b}d`;
  return `${combo.a}d÷${combo.b}d`;
}

function genQuestion(op, combo) {
  if (op === 'sub') {
    const a = randNDigit(combo.a);
    const bMax = Math.min(a, Math.pow(10, combo.b) - 1);
    const bMin = Math.pow(10, combo.b - 1);
    const b = bMin <= bMax ? rand(bMin, bMax) : rand(1, a);
    return { a, b, ans: a - b };
  }
  if (op === 'mul') {
    const top = randNDigit(combo.a);
    const bot = randNDigit(combo.b);
    return { a: top, b: bot, ans: top * bot };
  }
  if (op === 'div') {
    if (combo.small) {
      const dividend = randNDigit(combo.a);
      const divisor = randNDigit(combo.b);
      const ans = parseFloat((dividend / divisor).toFixed(4));
      return { a: dividend, b: divisor, ans, decimal: true };
    }
    const divisor = randNDigit(combo.b);
    const isDecimal = Math.random() < 0.6;
    const minQ = Math.ceil(Math.pow(10, combo.a - 1) / divisor);
    const maxQ = Math.floor((Math.pow(10, combo.a) - 1) / divisor);
    if (minQ > maxQ) return genQuestion(op, combo);
    if (isDecimal && divisor > 1) {
      const baseQ = rand(minQ, maxQ);
      const remainder = rand(1, divisor - 1);
      const dividend = divisor * baseQ + remainder;
      if (String(dividend).length !== combo.a) return genQuestion(op, combo);
      return { a: dividend, b: divisor, ans: parseFloat((dividend / divisor).toFixed(2)), decimal: true };
    }
    const quotient = rand(minQ, maxQ);
    return { a: divisor * quotient, b: divisor, ans: quotient, decimal: false };
  }
}

function calcCardCount(op, combo) {
  if (opState[op] && opState[op].count > 0) return opState[op].count;
  const totalDigits = combo.a + combo.b;
  if (totalDigits >= 10) return 12;
  if (totalDigits >= 8) return 15;
  return 18;
}

function genOpData(op, comboKey) {
  const state = opState[op];
  const combo = state.combos.find(c => c.key === comboKey);
  const count = calcCardCount(op, combo);
  const questions = Array.from({ length: count }, () => genQuestion(op, combo));
  state.data[comboKey] = { questions, combo };
}

function opSymbol(op) {
  return { sub: '−', mul: '×', div: '÷' }[op];
}

function opSetCount(op, val) {
  opState[op].count = parseInt(val, 10) || 0;
  genOpData(op, opState[op].current);
  renderOpGrid(op);
}

function renderOpGrid(op) {
  const state = opState[op];
  const comboKey = state.current;
  if (!state.data[comboKey]) genOpData(op, comboKey);
  const { questions, combo } = state.data[comboKey];
  const grid = document.getElementById(op + '-grid');
  const visible = state.ansVisible;
  const sym = opSymbol(op);
  const symClass = op + '-sym';
  const n = questions.length;
  const cols = n <= 12 ? 4 : n <= 15 ? 5 : 6;
  const rows = Math.ceil(n / cols);

  let html = `<div class="q-grid" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr))">`;
  questions.forEach((q, idx) => {
    const decTag = (op === 'div' && q.decimal)
      ? `<span class="q-card-tag div-tag">≈ dec</span>`
      : '';
    html += `
      <div class="q-card ${visible ? 'revealed' : ''}" onclick="this.classList.toggle('revealed')">
        <span class="q-card-idx">${idx + 1}</span>
        ${decTag}
        <div class="q-num">${q.a}</div>
        <div class="q-op-line">
          <span class="q-op-sym ${symClass}">${sym}</span>
          <span class="q-second">${q.b}</span>
        </div>
        <div class="q-ans-line">
          <span class="blank-span q-blank">_ _ _</span>
          <span class="ans-span q-answer">${q.ans}</span>
        </div>
      </div>`;
  });
  html += `</div><div class="grid-tip"><span>💡 Click any card to peek · <kbd>R</kbd> refresh · <kbd>A</kbd> show/hide all</span><span>Zero-scroll fitted grid</span></div>`;
  grid.innerHTML = html;
}

function opUpdateToolbar(op, combo) {
  document.getElementById(op + '-toolbar-title').textContent = opComboLabel(op, combo);
  document.getElementById(op + '-toolbar-sub').textContent =
    op === 'sub' ? `${combo.a}-digit minus ${combo.b}-digit · click any card to reveal` :
    op === 'mul' ? `${combo.a}-digit × ${combo.b}-digit · click any card to reveal` :
    combo.small ? `${combo.a}-digit ÷ ${combo.b}-digit · quotient always 0.xxxx` :
    `${combo.a}-digit ÷ ${combo.b}-digit · ~60% decimal quotients`;
}

function opSwitchCombo(op, comboKey) {
  const state = opState[op];
  state.current = comboKey;
  state.ansVisible = false;
  closeMobileSidebars();

  const btn = document.getElementById(op + '-ans-btn');
  btn.textContent = '👁 Show Answers';
  btn.className = 'tool-btn ans-show';

  document.querySelectorAll(`#${op}-combo-list .combo-item`).forEach(el => {
    el.classList.toggle('active', el.dataset.key === comboKey);
  });

  const combo = state.combos.find(c => c.key === comboKey);
  opUpdateToolbar(op, combo);
  if (!state.data[comboKey]) genOpData(op, comboKey);
  renderOpGrid(op);
}

function opRefresh(op) {
  genOpData(op, opState[op].current);
  renderOpGrid(op);
}

function opToggleAns(op) {
  const state = opState[op];
  state.ansVisible = !state.ansVisible;
  const btn = document.getElementById(op + '-ans-btn');
  btn.textContent = state.ansVisible ? '🙈 Hide Answers' : '👁 Show Answers';
  btn.className = state.ansVisible ? 'tool-btn ans-hide' : 'tool-btn ans-show';
  renderOpGrid(op);
}

function initOpSidebar(op) {
  const state = opState[op];
  const list = document.getElementById(op + '-combo-list');
  list.innerHTML = '';
  let addedDivider = false;

  if (op === 'div') {
    const hdr = document.createElement('div');
    hdr.className = 'sq-section-hdr';
    hdr.style.color = 'var(--add)';
    hdr.textContent = '≥ 1 Quotient';
    list.appendChild(hdr);
  }

  state.combos.forEach(combo => {
    if (op === 'div' && combo.small && !addedDivider) {
      addedDivider = true;
      const sep = document.createElement('div');
      sep.className = 'sq-section-hdr';
      sep.style.color = 'var(--div)';
      sep.textContent = '0.xxx Quotient';
      list.appendChild(sep);
    }
    const item = document.createElement('div');
    item.className = `combo-item ${op}-c` + (combo.key === state.current ? ' active' : '');
    item.dataset.key = combo.key;
    item.innerHTML = `<span class="combo-badge">${opBadge(op, combo)}</span><span class="combo-label">${opComboLabel(op, combo)}</span>`;
    item.onclick = () => opSwitchCombo(op, combo.key);
    list.appendChild(item);
  });

  opUpdateToolbar(op, state.combos.find(c => c.key === state.current));
  genOpData(op, state.current);
  renderOpGrid(op);
}

// ══════════════════════════════════════════════
// SQUARES, CUBES & ROOTS
// ══════════════════════════════════════════════
let sqCurrentMode = 'sq2';
let sqAnsVisible = false;
let sqData = {};

function sqParseMode(mode) {
  if (mode.startsWith('cbrt')) return { type: 'cbrt', digits: parseInt(mode.slice(4), 10) };
  if (mode.startsWith('sqrt')) return { type: 'sqrt', digits: parseInt(mode.slice(4), 10) };
  if (mode.startsWith('cb'))   return { type: 'cb',   digits: parseInt(mode.slice(2), 10) };
  if (mode.startsWith('sq'))   return { type: 'sq',   digits: parseInt(mode.slice(2), 10) };
  return { type: 'sq', digits: 2 };
}

function buildPool(min, max) {
  const p = [];
  for (let n = min; n <= max; n++) p.push(n);
  return p;
}

function sqGenData(mode) {
  const { type, digits } = sqParseMode(mode);
  const lo = digits === 1 ? 1 : Math.pow(10, digits - 1);
  const hi = Math.pow(10, digits) - 1;
  let questions = [];

  if (type === 'sq') {
    questions = shuffleArr(buildPool(lo, hi)).slice(0, 18).map(n => ({ display: n, ans: n * n, type }));
  } else if (type === 'cb') {
    questions = shuffleArr(buildPool(lo, hi)).slice(0, 18).map(n => ({ display: n, ans: n * n * n, type }));
  } else if (type === 'sqrt') {
    const rootLo = Math.ceil(Math.sqrt(lo));
    const rootHi = Math.floor(Math.sqrt(hi));
    if (rootLo <= rootHi) {
      questions = shuffleArr(buildPool(rootLo, rootHi)).slice(0, 18).map(r => ({ display: r * r, ans: r, type }));
    }
  } else {
    const rootLo = Math.ceil(Math.cbrt(lo));
    const rootHi = Math.floor(Math.cbrt(hi));
    const pool = [];
    for (let r = rootLo; r <= rootHi; r++) {
      const cube = Math.round(r * r * r);
      if (cube >= lo && cube <= hi) pool.push(r);
    }
    questions = shuffleArr(pool).slice(0, 18).map(r => ({ display: Math.round(r * r * r), ans: r, type }));
  }
  sqData[mode] = { questions, type };
}

function sqRenderGrid() {
  if (!sqData[sqCurrentMode]) sqGenData(sqCurrentMode);
  const { questions, type } = sqData[sqCurrentMode];
  const grid = document.getElementById('sq-grid');
  if (!grid) return;

  if (!questions || questions.length === 0) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🔢</div><div class="empty-text">No perfect values in this digit range</div></div>`;
    return;
  }

  const n = questions.length;
  const cols = n <= 6 ? 3 : n <= 12 ? 4 : n <= 15 ? 5 : 6;
  const rows = Math.max(1, Math.ceil(n / cols));
  const colorMap = { sq: 'var(--sq)', cb: 'var(--mul)', sqrt: 'var(--add)', cbrt: 'var(--div)' };
  const color = colorMap[type] || 'var(--sq)';

  let html = `<div class="q-grid" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr))">`;
  questions.forEach((q, idx) => {
    if (type === 'sq' || type === 'cb') {
      const supLabel = type === 'sq' ? '²' : '³';
      html += `
        <div class="q-card ${sqAnsVisible ? 'revealed' : ''}" onclick="this.classList.toggle('revealed')">
          <span class="q-card-idx">${idx + 1}</span>
          <div class="q-num" style="text-align:center;margin-top:6px">${q.display}<span style="color:${color};font-size:0.85em;vertical-align:super">${supLabel}</span></div>
          <div style="width:100%;text-align:center;color:var(--muted);font-size:0.72rem">= ?</div>
          <div class="q-ans-line" style="text-align:center">
            <span class="blank-span q-blank">_ _ _</span>
            <span class="ans-span q-answer" style="color:${color}">${q.ans.toLocaleString('en-IN')}</span>
          </div>
        </div>`;
    } else {
      const prefix = type === 'sqrt' ? '√' : '∛';
      html += `
        <div class="q-card ${sqAnsVisible ? 'revealed' : ''}" onclick="this.classList.toggle('revealed')">
          <span class="q-card-idx">${idx + 1}</span>
          <div class="q-num" style="text-align:center;margin-top:6px;font-size:clamp(0.9rem,1.55vw,1.25rem)"><span style="color:${color}">${prefix}</span>${q.display.toLocaleString('en-IN')}</div>
          <div style="width:100%;text-align:center;color:var(--muted);font-size:0.72rem">= ?</div>
          <div class="q-ans-line" style="text-align:center">
            <span class="blank-span q-blank">_ _ _</span>
            <span class="ans-span q-answer" style="color:${color}">${q.ans}</span>
          </div>
        </div>`;
    }
  });
  html += `</div><div class="grid-tip"><span>💡 Click any card to peek · <kbd>F</kbd> Formula Sheet for Squares 1–30 &amp; Cubes 1–20</span><span>Zero-scroll fitted grid</span></div>`;
  grid.innerHTML = html;
}

function sqSwitchMode(mode) {
  sqCurrentMode = mode;
  sqAnsVisible = false;
  closeMobileSidebars();
  const btn = document.getElementById('sq-ans-btn');
  btn.textContent = '👁 Show Answers';
  btn.className = 'tool-btn ans-show';

  document.querySelectorAll('#sq-combo-list .combo-item').forEach(el => {
    el.classList.toggle('active', el.dataset.sqmode === mode);
  });

  const { type, digits } = sqParseMode(mode);
  const titleMap = {
    sq: [`${digits}-digit Squares`, `Find n² for each ${digits}-digit number`],
    cb: [`${digits}-digit Cubes`, `Find n³ for each ${digits}-digit number`],
    sqrt: [`${digits}-digit Square Root`, `Find √n — perfect squares only`],
    cbrt: [`${digits}-digit Cube Root`, `Find ∛n — perfect cubes only`],
  };
  document.getElementById('sq-toolbar-title').textContent = titleMap[type][0];
  document.getElementById('sq-toolbar-sub').textContent = titleMap[type][1];

  if (!sqData[mode]) sqGenData(mode);
  sqRenderGrid();
}

function sqRefresh() {
  sqGenData(sqCurrentMode);
  sqRenderGrid();
}

function sqToggleAns() {
  sqAnsVisible = !sqAnsVisible;
  const btn = document.getElementById('sq-ans-btn');
  btn.textContent = sqAnsVisible ? '🙈 Hide Answers' : '👁 Show Answers';
  btn.className = sqAnsVisible ? 'tool-btn ans-hide' : 'tool-btn ans-show';
  sqRenderGrid();
}

function sqInit() {
  sqGenData(sqCurrentMode);
}

// ══════════════════════════════════════════════
// TABLES TESTING
// ══════════════════════════════════════════════
let tblRunning = false;
let tblCount = 0;
let tblCurrentA = 1, tblCurrentB = 1;
let tblRAF = null;
let tblStartTime = 0;
let tblRangeMin = 1, tblRangeMax = 50, tblRangeMode = '1-50';

function tblGetDuration() {
  const v = parseFloat(document.getElementById('tblTimerInput').value);
  return (isNaN(v) || v < 0.5 ? 3 : v) * 1000;
}

function tblSetRange(mode) {
  tblRangeMode = mode;
  document.querySelectorAll('.tbl-range-btn[data-range]').forEach(b => {
    b.classList.toggle('active', b.dataset.range === mode);
  });
  const customEl = document.getElementById('tblCustomRange');
  if (mode === 'custom') {
    customEl.classList.add('show');
    tblSyncCustom();
  } else {
    customEl.classList.remove('show');
    const [lo, hi] = mode.split('-').map(Number);
    tblRangeMin = lo;
    tblRangeMax = hi;
    tblUpdateRangeUI();
  }
}

function tblSyncCustom() {
  const lo = Math.max(1, parseInt(document.getElementById('tblRangeMin').value, 10) || 1);
  const hi = Math.max(lo, parseInt(document.getElementById('tblRangeMax').value, 10) || lo);
  tblRangeMin = lo;
  tblRangeMax = hi;
  tblUpdateRangeUI();
}

function tblUpdateRangeUI() {
  const text = tblRangeMin === tblRangeMax ? `${tblRangeMin}` : `${tblRangeMin} – ${tblRangeMax}`;
  document.getElementById('tblRangeBadge').textContent = `Range: ${text}`;
  document.getElementById('tbl-toolbar-sub').textContent = `Random tables ${text} · Auto-advance`;
}

function tblNewQuestion() {
  tblCount++;
  tblCurrentA = rand(tblRangeMin, tblRangeMax);
  tblCurrentB = rand(1, 12);
  const ans = tblCurrentA * tblCurrentB;

  const box = document.getElementById('tblQBox');
  box.classList.remove('show-ans');
  document.getElementById('tblQText').textContent = `${tblCurrentA} × ${tblCurrentB}`;
  document.getElementById('tblQEq').textContent = '= ?';
  document.getElementById('tblAnsReveal').textContent = ans;
  document.getElementById('tblTableBadge').textContent = `Table: ${tblCurrentA}`;
  document.getElementById('tblCountBadge').textContent = `Q ${tblCount}`;

  box.classList.remove('flash-in');
  void box.offsetWidth;
  box.classList.add('flash-in');

  tblRunBar(tblGetDuration(), 'question');
}

function tblRunBar(duration, phase) {
  const fill = document.getElementById('tblProgressFill');
  tblStartTime = performance.now();
  if (tblRAF) cancelAnimationFrame(tblRAF);

  function step(now) {
    if (!tblRunning) return;
    const elapsed = now - tblStartTime;
    const pct = Math.max(0, 1 - elapsed / duration);
    fill.style.width = (pct * 100) + '%';
    fill.className = 'tbl-progress-fill' + (pct < 0.3 ? ' danger' : '');
    if (elapsed >= duration) {
      if (phase === 'question') {
        document.getElementById('tblQBox').classList.add('show-ans');
        tblRunBar(1200, 'answer');
      } else {
        tblNewQuestion();
      }
    } else {
      tblRAF = requestAnimationFrame(step);
    }
  }
  tblRAF = requestAnimationFrame(step);
}

function tblToggle() {
  const btn = document.getElementById('tblStartBtn');
  if (!tblRunning) {
    tblRunning = true;
    btn.textContent = '⏸ Pause';
    tblNewQuestion();
  } else {
    tblRunning = false;
    if (tblRAF) cancelAnimationFrame(tblRAF);
    btn.textContent = '▶ Resume';
  }
}

function tblNextNow() {
  if (!tblRunning) {
    tblRunning = true;
    document.getElementById('tblStartBtn').textContent = '⏸ Pause';
  }
  tblNewQuestion();
}

function tblReset() {
  tblRunning = false;
  tblCount = 0;
  if (tblRAF) cancelAnimationFrame(tblRAF);
  document.getElementById('tblStartBtn').textContent = '▶ Start';
  document.getElementById('tblQBox').classList.remove('show-ans', 'flash-in');
  document.getElementById('tblQText').textContent = 'Press Start';
  document.getElementById('tblQEq').textContent = '— = ?';
  document.getElementById('tblAnsReveal').textContent = '–';
  document.getElementById('tblCountBadge').textContent = 'Q 0';
  document.getElementById('tblTableBadge').textContent = 'Table: –';
  document.getElementById('tblProgressFill').style.width = '100%';
  document.getElementById('tblProgressFill').className = 'tbl-progress-fill';
}

// ══════════════════════════════════════════════
// POWER PLAY (BODMAS)
// ══════════════════════════════════════════════
let ppRunning = false;
let ppCount = 0;
let ppDiff = 'easy';
let ppRAF = null;
let ppStart = 0;

const PP_TIMES = { easy: 4.5, medium: 3.0, hard: 2.3 };

function ppGetTime() {
  const cb = document.getElementById('ppUseCustomTime');
  if (cb && cb.checked) {
    const v = parseFloat(document.getElementById('ppCustomSec').value);
    return isNaN(v) || v < 0.5 ? 5 : v;
  }
  return PP_TIMES[ppDiff] || 4.5;
}

function ppToggleCustomTime() {
  const on = document.getElementById('ppUseCustomTime').checked;
  document.getElementById('ppCustomSec').style.display = on ? '' : 'none';
  document.getElementById('ppCustomSecLabel').style.display = on ? '' : 'none';
  ppSetDiff(ppDiff);
}

const PP_T = {
  easy: [
    () => { const b=rand(2,9),c=rand(2,9),a=rand(10,99); return {q:`${a} + ${b} × ${c}`, ans:a+b*c}; },
    () => { const b=rand(2,9),c=rand(2,9),bc=b*c,a=bc+rand(1,50); return {q:`${a} − ${b} × ${c}`, ans:a-bc}; },
    () => { const a=rand(2,9),b=rand(10,99),c=rand(10,99); return {q:`${a} × ${b} + ${c}`, ans:a*b+c}; },
    () => { const a=rand(2,9),b=rand(10,99),p=a*b,c=rand(1,Math.min(p-1,50)); return {q:`${a} × ${b} − ${c}`, ans:p-c}; },
    () => { const a=rand(10,50),b=rand(10,49),c=rand(2,9); return {q:`(${a} + ${b}) × ${c}`, ans:(a+b)*c}; },
    () => { const r=rand(10,50),b=rand(2,9),c=rand(2,9),a=r+b; return {q:`(${a} − ${b}) × ${c}`, ans:r*c}; },
    () => { const b=rand(2,9),k=rand(2,9),a=b*k,c=rand(10,99); return {q:`${a} ÷ ${b} + ${c}`, ans:k+c}; },
    () => { const c=rand(2,9),k=rand(2,9),b=c*k,a=rand(2,9); return {q:`${a} × ${b} ÷ ${c}`, ans:a*k}; },
  ],
  medium: [
    () => { const a=rand(10,99),b=rand(10,99),c=rand(10,99),d=rand(2,9); return {q:`${a} × ${b} + ${c} × ${d}`, ans:a*b+c*d}; },
    () => { let a,b,c,d; do{a=rand(10,99);b=rand(10,99);c=rand(10,99);d=rand(2,9);}while(a*b<=c*d); return {q:`${a} × ${b} − ${c} × ${d}`, ans:a*b-c*d}; },
    () => { const a=rand(10,99),b=rand(10,99),c=rand(2,9),p=(a+b)*c,d=rand(1,Math.min(p-1,99)); return {q:`(${a} + ${b}) × ${c} − ${d}`, ans:p-d}; },
    () => { const b=rand(10,99),c=rand(2,9),a=rand(100,999),d=rand(10,Math.min(a-1,99)); return {q:`${a} + ${b} × ${c} − ${d}`, ans:a+b*c-d}; },
    () => { const c=rand(2,9),k=rand(10,99),b=c*k,a=rand(10,99),d=rand(10,99); return {q:`${a} × ${b} ÷ ${c} + ${d}`, ans:a*k+d}; },
    () => { const a=rand(2,9),b=rand(10,99),c=rand(10,99),p=a*(b+c),d=rand(10,Math.min(p-1,99)); return {q:`${a} × (${b} + ${c}) − ${d}`, ans:p-d}; },
    () => { const b=rand(2,9),k=rand(10,99),a=b*k,c=rand(10,99),d=rand(2,9); return {q:`${a} ÷ ${b} + ${c} × ${d}`, ans:k+c*d}; },
    () => { const d=rand(2,9),m=rand(10,99),c=d*m,b=rand(10,99),a=rand(100,999); return {q:`${a} + ${b} × ${c} ÷ ${d}`, ans:a+b*m}; },
  ],
  hard: [
    () => { const b=rand(100,999),c=rand(10,99),a=rand(1000,9999); return {q:`${a} + ${b} × ${c}`, ans:a+b*c}; },
    () => { const a=rand(100,999),b=rand(10,99),c=rand(1000,9999); return {q:`${a} × ${b} + ${c}`, ans:a*b+c}; },
    () => { const a=rand(100,999),b=rand(10,99),p=a*b,c=rand(100,Math.min(p-1,9999)); return {q:`${a} × ${b} − ${c}`, ans:p-c}; },
    () => { const b=rand(100,999),c=rand(10,99),a=rand(1000,9999),d=rand(100,Math.min(a-1,999)); return {q:`${a} + ${b} × ${c} − ${d}`, ans:a+b*c-d}; },
    () => { const d=rand(2,9),m=rand(10,99),c=d*m,a=rand(100,999),b=rand(100,999); return {q:`(${a} + ${b}) × ${c} ÷ ${d}`, ans:(a+b)*m}; },
    () => { const r=rand(100,999),b=rand(100,999),c=rand(10,99),a=r+b; return {q:`(${a} − ${b}) × ${c}`, ans:r*c}; },
    () => { const c=rand(2,9),k=rand(100,999),b=c*k,a=rand(100,999),d=rand(1000,9999); return {q:`${a} × ${b} ÷ ${c} + ${d}`, ans:a*k+d}; },
    () => { const b=rand(2,9),k=rand(100,999),a=b*k,c=rand(100,999),d=rand(1000,9999); return {q:`${a} ÷ ${b} × ${c} + ${d}`, ans:k*c+d}; },
  ],
};

function ppSetDiff(diff) {
  ppDiff = diff;
  document.querySelectorAll('.tbl-range-btn.pp-diff').forEach(b => {
    b.classList.toggle('active', b.dataset.diff === diff);
  });
  const iconMap = { easy: '🟢', medium: '🟡', hard: '🔴' };
  const ic = iconMap[diff] || '';
  const nm = diff.charAt(0).toUpperCase() + diff.slice(1);
  const t = ppGetTime();
  const isCustom = document.getElementById('ppUseCustomTime')?.checked;
  const tLabel = isCustom ? `${t}s custom` : `${t}s`;
  document.getElementById('ppDiffBadge').textContent = `${ic} ${nm} · ${tLabel} / Q`;
  document.getElementById('ppToolbarSub').textContent = `BODMAS mixed ops · ${ic} ${nm} · ${t}s / Q`;
}

function ppGenQ() {
  return randChoice(PP_T[ppDiff])();
}

function ppNewQuestion() {
  ppCount++;
  const q = ppGenQ();
  const box = document.getElementById('ppQBox');
  document.getElementById('ppQText').textContent = q.q;
  document.getElementById('ppQEq').textContent = '= ?';
  document.getElementById('ppAnsReveal').textContent = q.ans.toLocaleString('en-IN');
  document.getElementById('ppCountBadge').textContent = `Q ${ppCount}`;
  box.classList.remove('show-ans', 'flash-in');
  void box.offsetWidth;
  box.classList.add('flash-in');
  ppRunBar(ppGetTime() * 1000, 'question');
}

function ppRunBar(duration, phase) {
  const fill = document.getElementById('ppProgressFill');
  ppStart = performance.now();
  if (ppRAF) cancelAnimationFrame(ppRAF);

  function step(now) {
    if (!ppRunning) return;
    const elapsed = now - ppStart;
    const pct = Math.max(0, 1 - elapsed / duration);
    fill.style.width = (pct * 100) + '%';
    fill.style.background = pct < 0.3 ? 'var(--sub)' : pct < 0.55 ? 'var(--mul)' : 'var(--pp)';
    if (elapsed >= duration) {
      if (phase === 'question') {
        document.getElementById('ppQBox').classList.add('show-ans');
        ppRunBar(1400, 'answer');
      } else {
        ppNewQuestion();
      }
    } else {
      ppRAF = requestAnimationFrame(step);
    }
  }
  ppRAF = requestAnimationFrame(step);
}

function ppToggle() {
  const btn = document.getElementById('ppStartBtn');
  if (!ppRunning) {
    ppRunning = true;
    btn.textContent = '⏸ Pause';
    ppNewQuestion();
  } else {
    ppRunning = false;
    if (ppRAF) cancelAnimationFrame(ppRAF);
    btn.textContent = '▶ Resume';
  }
}

function ppNextNow() {
  if (!ppRunning) {
    ppRunning = true;
    document.getElementById('ppStartBtn').textContent = '⏸ Pause';
  }
  ppNewQuestion();
}

function ppReset() {
  ppRunning = false;
  ppCount = 0;
  if (ppRAF) cancelAnimationFrame(ppRAF);
  document.getElementById('ppStartBtn').textContent = '▶ Start';
  document.getElementById('ppQBox').classList.remove('show-ans', 'flash-in');
  document.getElementById('ppQText').textContent = 'Press Start';
  document.getElementById('ppQEq').textContent = '= ?';
  document.getElementById('ppAnsReveal').textContent = '–';
  document.getElementById('ppCountBadge').textContent = 'Q 0';
  document.getElementById('ppProgressFill').style.width = '100%';
  document.getElementById('ppProgressFill').style.background = 'var(--pp)';
}
