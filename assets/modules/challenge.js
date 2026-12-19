/* ══════════════════════════════════════════════════════════════
   Math∞Suite — Challenge Mode (Supports ALL 10 Sections)
══════════════════════════════════════════════════════════════ */

let chalTotal = 20;
let chalOp = null;
let chalComboKey = null;
let chalDiff = 'medium';
let chalQuestions = [];
let chalIdx = 0;
let chalRunning = false;
let chalRAF = null;
let chalStartTime = 0;
let chalTimeSec = 3;
let chalReviewIdx = 0;
let chalFilterMissed = false;

const CHAL_TIMES = { easy: 6.0, medium: 4.0, hard: 2.5 };

const CHAL_OP_NAMES = {
  add: 'Addition',
  sub: 'Subtraction',
  mul: 'Multiplication',
  div: 'Division',
  sq: 'Roots & Powers',
  tbl: 'Tables',
  pp: 'BODMAS',
  simp: 'Simplification',
  pctinc: '% Inc / Dec',
  succ: 'Successive (3–7)',
  pctmcq: '% ↔ Fraction',
};

function chalInit() {
  document.getElementById('chalComboPick').style.display = 'none';
  const stepEl = document.getElementById('chalStepPaceTitle');
  if (stepEl) stepEl.textContent = '2 · Question Count & Pace';
  chalPickDiff('medium');
  chalPickCount(20);
}

function chalPickCount(n) {
  chalTotal = n;
  document.querySelectorAll('#chalCountRow .pill-btn').forEach(b => {
    b.classList.toggle('active', parseInt(b.dataset.cnt, 10) === n);
  });
  const btn = document.getElementById('chalStartBtn');
  if (btn) btn.textContent = `⚡ Start Challenge (${n} Qs)`;
}

function chalPickOp(op) {
  chalOp = op;
  document.querySelectorAll('#chalOpsRow .chal-op-btn').forEach(b => {
    b.className = 'chal-op-btn';
    if (b.dataset.op === op) b.className = `chal-op-btn active-${op}`;
  });
  const comboPick = document.getElementById('chalComboPick');
  const stepEl = document.getElementById('chalStepPaceTitle');
  if (op === 'tbl') {
    comboPick.style.display = 'none';
    chalComboKey = null;
    if (stepEl) stepEl.textContent = '2 · Question Count & Pace';
  } else {
    comboPick.style.display = '';
    if (stepEl) stepEl.textContent = '3 · Question Count & Pace';
    chalBuildCombos(op);
  }
}

function chalBuildCombos(op) {
  const row = document.getElementById('chalComboRow');
  row.innerHTML = '';
  chalComboKey = null;
  let combos = [];

  if (op === 'add') combos = addCombos.map(c => ({ key: c.key, label: `${c.a}d+${c.b}d` }));
  else if (op === 'sub') combos = subCombos.map(c => ({ key: c.key, label: `${c.a}d−${c.b}d` }));
  else if (op === 'mul') combos = mulCombos.map(c => ({ key: c.key, label: `${c.a}d×${c.b}d` }));
  else if (op === 'div') combos = divCombos.map(c => ({ key: c.key, label: opBadge('div', c) }));
  else if (op === 'sq') {
    combos = ['sq2','sq3','cb2','cb3','sqrt3','sqrt4','sqrt5','cbrt3','cbrt4','cbrt5'].map(m => ({ key: m, label: m }));
  } else if (op === 'pp') {
    combos = [{ key: 'easy', label: 'Easy' }, { key: 'medium', label: 'Medium' }, { key: 'hard', label: 'Hard' }];
  } else if (op === 'pctinc') {
    combos = [
      { key: 'friendly', label: 'Fraction Friendly' },
      { key: 'int', label: 'Integer %' },
      { key: 'dec', label: 'Decimal %' },
      { key: 'hard', label: 'Hard / >100%' },
    ];
  } else if (op === 'succ') {
    combos = [
      { key: '3', label: '3 Changes' },
      { key: '4', label: '4 Changes' },
      { key: '5', label: '5 Changes' },
      { key: '6', label: '6 Changes' },
      { key: '7', label: '7 Changes' },
      { key: 'random', label: 'Random (3–7)' },
    ];
  } else if (op === 'pctmcq') {
    combos = [
      { key: 'pct2frac', label: '% → Fraction' },
      { key: 'frac2pct', label: 'Fraction → %' },
      { key: 'mixed', label: 'Mixed Both' },
    ];
  } else if (op === 'simp') {
    combos = [
      { key: 'mixed', label: 'Mixed Set' },
      { key: 'bodmas', label: 'BODMAS + %' },
      { key: 'missing', label: 'Missing (?)' },
      { key: 'roots', label: 'Roots/Pow' },
      { key: 'frac', label: 'Fractions' },
      { key: 'approx', label: 'Approx ≈' },
    ];
  }

  combos.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.className = 'chal-combo-btn';
    btn.textContent = c.label;
    btn.dataset.key = c.key;
    btn.onclick = () => {
      chalComboKey = c.key;
      row.querySelectorAll('.chal-combo-btn').forEach(b => b.classList.remove('sel'));
      btn.classList.add('sel');
    };
    row.appendChild(btn);
    if (i === 0) { chalComboKey = c.key; btn.classList.add('sel'); }
  });
}

function chalPickDiff(d) {
  chalDiff = d;
  ['easy','medium','hard','custom'].forEach(x => {
    const el = document.getElementById('cd' + x.charAt(0).toUpperCase() + x.slice(1));
    if (el) el.className = 'chal-diff-btn' + (x === d ? ` sel-${x}` : '');
  });
  document.getElementById('chalCustomRow').className = 'chal-custom-time' + (d === 'custom' ? ' show' : '');
}

function chalUpdateCustomLabel() {
  const v = parseFloat(document.getElementById('chalCustomInp').value);
  document.getElementById('cdCustomTime').textContent = (isNaN(v) ? '–' : v) + ' sec / Q';
}

function chalGetTime() {
  if (chalDiff === 'custom') {
    const v = parseFloat(document.getElementById('chalCustomInp').value);
    return isNaN(v) || v < 0.5 ? 5 : v;
  }
  return CHAL_TIMES[chalDiff] || 4;
}

function chalGenQuestion() {
  if (chalOp === 'tbl') {
    const a = rand(1, 50), b = rand(1, 12);
    return { q: `${a} × ${b}`, ans: String(a * b), grade: null };
  }
  if (chalOp === 'pp') {
    const lvl = chalComboKey || 'easy';
    const item = randChoice(PP_T[lvl])();
    return { q: item.q, ans: item.ans.toLocaleString('en-IN'), grade: null };
  }
  if (chalOp === 'add') {
    const combo = addCombos.find(c => c.key === (chalComboKey || addCombos[0].key));
    const top = randNDigit(combo.a), bot = randNDigit(combo.b);
    return { q: `${top} + ${bot}`, ans: String(top + bot), grade: null };
  }
  if (chalOp === 'sub' || chalOp === 'mul' || chalOp === 'div') {
    const state = opState[chalOp];
    const combo = state.combos.find(c => c.key === (chalComboKey || state.combos[0].key));
    const q = genQuestion(chalOp, combo);
    const symMap = { sub: '−', mul: '×', div: '÷' };
    return { q: `${q.a} ${symMap[chalOp]} ${q.b}`, ans: String(q.ans), grade: null };
  }
  if (chalOp === 'sq') {
    const mode = chalComboKey || 'sq2';
    if (!sqData[mode] || !sqData[mode].questions.length) sqGenData(mode);
    const pool = sqData[mode].questions;
    if (!pool.length) return { q: '12²', ans: '144', grade: null };
    const item = randChoice(pool);
    const type = sqData[mode].type;
    const symMap = { sq: '²', cb: '³', sqrt: '√', cbrt: '∛' };
    const qStr = (type === 'sq' || type === 'cb') ? `${item.display}${symMap[type]}` : `${symMap[type]}${item.display}`;
    return { q: qStr, ans: String(item.ans), grade: null };
  }
  if (chalOp === 'pctinc') {
    const item = genPctIncDecQ({ dir: 'both', style: chalComboKey || 'friendly' });
    return { q: item.qText, ans: fmtNum(item.ans, 2), steps: item.steps, grade: null };
  }
  if (chalOp === 'succ') {
    const item = genSuccessiveQ({ count: chalComboKey || 'random', ask: 'mixed', sign: 'mixed', style: 'friendly' });
    return { q: item.qText, ans: item.ansDisplay, steps: item.steps, grade: null };
  }
  if (chalOp === 'pctmcq') {
    const item = genMcqQuestion({
      dir: chalComboKey || 'mixed',
      poolItems: MCQ_BANK.filter(x => x.tier !== 'imp'),
      fmt: 'both',
    });
    const ans = item.dir === 'pct2frac' ? item.target.key : `${item.target.dec} (${item.target.mix})`;
    return { q: `${item.prompt} = ?`, ans, steps: [item.tip], grade: null };
  }
  if (chalOp === 'simp') {
    const item = genSimplifyQ(chalComboKey || 'mixed');
    return { q: item.q, ans: item.ans.toLocaleString('en-IN'), steps: item.steps, grade: null };
  }
  return { q: '?', ans: '0', grade: null };
}

function chalStart() {
  if (!chalOp) { showToast('Please choose a section first!'); return; }
  chalQuestions = Array.from({ length: chalTotal }, () => chalGenQuestion());
  chalIdx = 0;
  chalTimeSec = chalGetTime();
  chalFilterMissed = false;

  document.getElementById('chalSetup').style.display = 'none';
  document.getElementById('chalReview').className = 'chal-review';
  document.getElementById('chalRun').className = 'chal-run visible';
  const opLabel = CHAL_OP_NAMES[chalOp] || chalOp;
  document.getElementById('chalRunOp').textContent = opLabel;
  document.getElementById('chalToolbarSub').textContent = `${opLabel} · ${chalTimeSec}s / Q · ${chalTotal} Qs`;
  chalRunning = true;
  chalShowQ();
}

function chalShowQ() {
  if (chalIdx >= chalTotal) { chalFinish(); return; }
  const q = chalQuestions[chalIdx];
  document.getElementById('chalRunQ').textContent = `Q ${chalIdx + 1} / ${chalTotal}`;
  document.getElementById('chalQMain').textContent = q.q;
  const box = document.getElementById('chalQBox');
  box.classList.remove('flash-in');
  void box.offsetWidth;
  box.classList.add('flash-in');
  chalRunTimer();
}

function chalSkipQ() {
  if (!chalRunning) return;
  chalIdx++;
  chalShowQ();
}

function chalRunTimer() {
  chalStartTime = performance.now();
  const duration = chalTimeSec * 1000;
  const fill = document.getElementById('chalTimerFill');
  const secEl = document.getElementById('chalRunSec');
  if (chalRAF) cancelAnimationFrame(chalRAF);

  function step(now) {
    if (!chalRunning) return;
    const elapsed = now - chalStartTime;
    const pct = Math.max(0, 1 - elapsed / duration);
    secEl.textContent = Math.max(0, chalTimeSec - elapsed / 1000).toFixed(1) + ' s';
    fill.style.width = (pct * 100) + '%';
    fill.className = 'chal-timer-fill' + (pct < 0.25 ? ' danger' : pct < 0.5 ? ' warn' : '');
    if (elapsed >= duration) {
      chalIdx++;
      chalShowQ();
    } else {
      chalRAF = requestAnimationFrame(step);
    }
  }
  chalRAF = requestAnimationFrame(step);
}

function chalStop() {
  chalRunning = false;
  if (chalRAF) cancelAnimationFrame(chalRAF);
  document.getElementById('chalRun').className = 'chal-run';
  document.getElementById('chalSetup').style.display = '';
  document.getElementById('chalToolbarSub').textContent = 'Timed sprint · all modules · self-graded review';
}

function chalFinish() {
  chalRunning = false;
  if (chalRAF) cancelAnimationFrame(chalRAF);
  document.getElementById('chalRun').className = 'chal-run';
  chalReviewIdx = 0;
  chalFilterMissed = false;
  playTone('ok');
  document.getElementById('chalReview').className = 'chal-review visible';
  chalUpdateReviewScore();
  chalShowReviewCard();
}

function chalGetReviewList() {
  if (!chalFilterMissed) return chalQuestions.map((q, i) => ({ q, i }));
  return chalQuestions.map((q, i) => ({ q, i })).filter(x => x.q.grade === 'miss');
}

function chalUpdateReviewScore() {
  const got = chalQuestions.filter(q => q.grade === 'ok').length;
  const miss = chalQuestions.filter(q => q.grade === 'miss').length;
  const graded = got + miss;
  const acc = graded > 0 ? Math.round((got / graded) * 100) + '%' : '—';
  document.getElementById('chalReviewScore').textContent = graded > 0
    ? `✓ ${got} · ✕ ${miss} (${acc})`
    : `${chalTotal} answers`;
  const fb = document.getElementById('chalFilterBtn');
  if (fb) {
    fb.textContent = chalFilterMissed ? 'Show All' : `Missed Only (${miss})`;
    fb.disabled = !chalFilterMissed && miss === 0;
  }
}

function chalToggleMissedFilter() {
  chalFilterMissed = !chalFilterMissed;
  chalReviewIdx = 0;
  chalUpdateReviewScore();
  chalShowReviewCard();
}

function chalGradeCurrent(grade) {
  const list = chalGetReviewList();
  if (!list.length) return;
  const entry = list[chalReviewIdx];
  const prev = entry.q.grade;
  entry.q.grade = grade;
  if (prev === null) recordAttempt(grade === 'ok');
  chalUpdateReviewScore();
  // Auto advance if not on last
  if (chalReviewIdx < list.length - 1) chalReviewIdx++;
  chalShowReviewCard();
}

function chalShowReviewCard() {
  const list = chalGetReviewList();
  const card = document.getElementById('chalReviewCard');
  if (!list.length) {
    document.getElementById('chalRcNum').textContent = 'No missed questions';
    document.getElementById('chalRcQ').textContent = '🎉 All clear!';
    document.getElementById('chalRcAns').textContent = '—';
    document.getElementById('chalRcSteps').innerHTML = '';
    document.getElementById('chalRcSteps').classList.add('hidden');
    document.getElementById('chalNavPos').textContent = '0 / 0';
    return;
  }
  chalReviewIdx = Math.max(0, Math.min(list.length - 1, chalReviewIdx));
  const { q, i } = list[chalReviewIdx];
  card.className = 'chal-review-card' + (q.grade === 'ok' ? ' correct' : q.grade === 'miss' ? ' missed' : '');
  document.getElementById('chalRcNum').textContent = `Q ${i + 1} of ${chalTotal}`;
  document.getElementById('chalRcQ').textContent = q.q;
  document.getElementById('chalRcAns').textContent = q.ans;
  const stepsEl = document.getElementById('chalRcSteps');
  if (q.steps && q.steps.length) {
    stepsEl.innerHTML = q.steps.map(s => `<div>• ${escapeHtml(s)}</div>`).join('');
    stepsEl.classList.remove('hidden');
  } else {
    stepsEl.classList.add('hidden');
  }
  document.getElementById('chalNavPos').textContent = `${chalReviewIdx + 1} / ${list.length}`;
  document.getElementById('chalNavPrev').disabled = chalReviewIdx === 0;
  document.getElementById('chalNavNext').disabled = chalReviewIdx === list.length - 1;
}

function chalNavStep(dir) {
  const list = chalGetReviewList();
  if (!list.length) return;
  chalReviewIdx = Math.max(0, Math.min(list.length - 1, chalReviewIdx + dir));
  const card = document.getElementById('chalReviewCard');
  card.classList.remove('flash-in');
  void card.offsetWidth;
  card.classList.add('flash-in');
  chalShowReviewCard();
}

function chalReplay() {
  document.getElementById('chalReview').className = 'chal-review';
  document.getElementById('chalSetup').style.display = '';
  document.getElementById('chalToolbarSub').textContent = 'Timed sprint · all modules · self-graded review';
}

function chalHandleKey(e) {
  const reviewOpen = document.getElementById('chalReview').classList.contains('visible');
  if (reviewOpen) {
    if (e.key === 'ArrowLeft') { chalNavStep(-1); return true; }
    if (e.key === 'ArrowRight') { chalNavStep(1); return true; }
    if (e.key.toLowerCase() === 'y') { chalGradeCurrent('ok'); return true; }
    if (e.key.toLowerCase() === 'x') { chalGradeCurrent('miss'); return true; }
  }
  if (chalRunning && e.code === 'Space') {
    e.preventDefault();
    chalSkipQ();
    return true;
  }
  return false;
}
