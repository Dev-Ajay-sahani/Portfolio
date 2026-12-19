/* ══════════════════════════════════════════════════════════════
   Math∞Suite — Vedic Maths & Advanced Speed Tricks Hub
   16 high-yield mental math & exam shortcuts with LIVE drills
══════════════════════════════════════════════════════════════ */

function digitalRoot(n) {
  const x = Math.abs(Math.round(n));
  if (x === 0) return 0;
  const r = x % 9;
  return r === 0 ? 9 : r;
}

const VEDIC_TRICKS = [
  {
    id: 'mul11',
    badge: '×11',
    cat: 'Multiply',
    name: 'Multiply by 11',
    sutra: 'Sandwich / Shift Trick',
    when: 'Any 2- or 3-digit number multiplied by 11.',
    formula: 'Keep outer digits; insert sums of adjacent pairs in between (carry left if ≥10).',
    exampleTitle: '78 × 11',
    exampleSteps: ['Outer: 7 _ 8', 'Middle: 7 + 8 = 15 (write 5, carry 1)', '7+1 | 5 | 8 = 858'],
    tip: 'For 3 digits (e.g. 342 × 11): 3 | (3+4) | (4+2) | 2 = 3762. Works in 1 second!',
    gen() {
      const a = Math.random() < 0.65 ? rand(12, 99) : rand(101, 499);
      const ans = a * 11;
      const d = String(a).split('').map(Number);
      const steps = d.length === 2
        ? [`Keep ${d[0]} and ${d[1]} outside`, `Middle sum: ${d[0]}+${d[1]} = ${d[0]+d[1]}`, `${a} × 11 = ${ans}`]
        : [`Digits: ${d.join(' ')}`, `Pairs: ${d[0]+d[1]} and ${d[1]+d[2]} (with carries)`, `${a} × 11 = ${ans}`];
      return { q: `${a} × 11`, ans, steps };
    },
  },
  {
    id: 'mul9s',
    badge: '×99',
    cat: 'Multiply',
    name: 'Multiply by 9, 99, 999',
    sutra: 'Ekanyunena Purvena',
    when: 'Multiplying an n-digit number by a series of n nines.',
    formula: 'LHS = N − 1  |  RHS = "All from 9, last from 10" complement of N.',
    exampleTitle: '342 × 999',
    exampleSteps: ['LHS: 342 − 1 = 341', 'RHS: (9−3)(9−4)(10−2) = 658', 'Combine: 341658'],
    tip: 'If fewer digits than 9s, pad left with zeros: 43 × 999 = 042 | 957 = 42,957.',
    gen() {
      const two = Math.random() < 0.55;
      const a = two ? rand(12, 98) : rand(102, 989);
      const m = two ? 99 : 999;
      const lhs = a - 1;
      const rhs = String(m + 1 - a).padStart(two ? 2 : 3, '0');
      return {
        q: `${a} × ${m}`,
        ans: a * m,
        steps: [`LHS: ${a} − 1 = ${lhs}`, `RHS complement from ${m+1}: ${rhs}`, `Join: ${lhs}${rhs}`],
      };
    },
  },
  {
    id: 'mul525',
    badge: '×5/25',
    cat: 'Multiply',
    name: 'Multiply by 5, 25, 125',
    sutra: 'Power-of-10 Halving',
    when: 'Quickly multiplying even numbers by 5, 25, or 125.',
    formula: '×5 = ÷2 then ×10  |  ×25 = ÷4 then ×100  |  ×125 = ÷8 then ×1000.',
    exampleTitle: '364 × 25',
    exampleSteps: ['364 ÷ 4 = 91', 'Append two zeros (×100)', 'Answer = 9,100'],
    tip: 'Think 5=10/2, 25=100/4, 125=1000/8. Zero multiplication needed!',
    gen() {
      const k = randChoice([
        { m: 5, d: 2, z: 10 },
        { m: 25, d: 4, z: 100 },
        { m: 125, d: 8, z: 1000 },
      ]);
      const a = k.d * rand(12, 88);
      return {
        q: `${a} × ${k.m}`,
        ans: a * k.m,
        steps: [`Rewrite ${k.m} = ${k.z}/${k.d}`, `${a} ÷ ${k.d} = ${a / k.d}`, `${a / k.d} × ${k.z} = ${(a * k.m).toLocaleString('en-IN')}`],
      };
    },
  },
  {
    id: 'div525',
    badge: '÷5/25',
    cat: 'Division',
    name: 'Divide by 5, 25, 125',
    sutra: 'Power-of-10 Doubling',
    when: 'Instant division by 5, 25, or 125 in DI & Simplification.',
    formula: '÷5 = ×2 then ÷10  |  ÷25 = ×4 then ÷100  |  ÷125 = ×8 then ÷1000.',
    exampleTitle: '342 ÷ 25',
    exampleSteps: ['342 × 4 = 1,368', 'Move decimal 2 places left (÷100)', 'Answer = 13.68'],
    tip: 'Doubling mentally is 5× faster than long division!',
    gen() {
      const k = randChoice([
        { d: 5, mul: 2, div: 10 },
        { d: 25, mul: 4, div: 100 },
        { d: 125, mul: 8, div: 1000 },
      ]);
      const a = rand(110, 899);
      const ans = Number((a / k.d).toFixed(3));
      return {
        q: `${a} ÷ ${k.d}`,
        ans,
        steps: [`${a} × ${k.mul} = ${a * k.mul}`, `Divide by ${k.div} (shift decimal)`, `= ${ans}`],
      };
    },
  },
  {
    id: 'nikhilam',
    badge: 'Base',
    cat: 'Multiply',
    name: 'Base Method (Near 100)',
    sutra: 'Nikhilam Navatashcaramam',
    when: 'Both numbers are close to 100 (or 1000).',
    formula: 'Write offsets d₁, d₂ from 100. LHS = a + d₂  |  RHS = d₁ × d₂ (2 digits).',
    exampleTitle: '97 × 94',
    exampleSteps: ['Offsets from 100: −3 and −6', 'LHS: 97 − 6 = 91', 'RHS: (−3)×(−6) = 18 → 9118'],
    tip: 'Above 100 works too! 106 × 104 → (106+4) | (6×4) = 11,024.',
    gen() {
      const above = Math.random() < 0.5;
      const a = above ? rand(101, 114) : rand(87, 99);
      const b = above ? rand(101, 114) : rand(87, 99);
      const d1 = a - 100, d2 = b - 100;
      const lhs = a + d2;
      const rhs = d1 * d2;
      return {
        q: `${a} × ${b}`,
        ans: a * b,
        steps: [`Offsets from 100: ${d1 >= 0 ? '+'+d1 : d1}, ${d2 >= 0 ? '+'+d2 : d2}`, `LHS: ${a} + (${d2}) = ${lhs}`, `RHS: (${d1})×(${d2}) = ${String(rhs).padStart(2,'0')} → ${a * b}`],
      };
    },
  },
  {
    id: 'urdhva',
    badge: '2d×2d',
    cat: 'Multiply',
    name: 'Vertically & Crosswise',
    sutra: 'Urdhva Tiryagbhyam',
    when: 'Any general 2-digit × 2-digit multiplication.',
    formula: 'Right: b·d  |  Cross: a·d + b·c  |  Left: a·c  (propagate carries).',
    exampleTitle: '23 × 14',
    exampleSteps: ['Right: 3×4 = 12 (2, c1)', 'Cross: 2×4 + 3×1 + 1 = 12 (2, c1)', 'Left: 2×1 + 1 = 3 → 322'],
    tip: 'Master this single 1-line pattern and you never need stacked partial products again!',
    gen() {
      const x = rand(12, 89), y = rand(12, 89);
      const a = Math.floor(x / 10), b = x % 10;
      const c = Math.floor(y / 10), d = y % 10;
      return {
        q: `${x} × ${y}`,
        ans: x * y,
        steps: [`Right: ${b}×${d} = ${b*d}`, `Cross: ${a}×${d} + ${b}×${c} = ${a*d + b*c}`, `Left: ${a}×${c} = ${a*c} → combine = ${x*y}`],
      };
    },
  },
  {
    id: 'tens10',
    badge: '74×76',
    cat: 'Multiply',
    name: 'Same Tens, Units Sum 10',
    sutra: 'Ekadhikena Purvena',
    when: 'Same tens digit & unit digits add to 10 (e.g. 62×68, 83×87).',
    formula: 'LHS = t × (t + 1)  |  RHS = u₁ × u₂ (always 2 digits).',
    exampleTitle: '74 × 76',
    exampleSteps: ['Same tens = 7; 4+6 = 10', 'LHS: 7 × 8 = 56', 'RHS: 4 × 6 = 24 → 5624'],
    tip: 'For 1×9, write RHS as 09! E.g. 41 × 49 = 2009.',
    gen() {
      const t = rand(2, 11);
      const u1 = rand(1, 9), u2 = 10 - u1;
      const a = t * 10 + u1, b = t * 10 + u2;
      return {
        q: `${a} × ${b}`,
        ans: a * b,
        steps: [`LHS: ${t} × ${t+1} = ${t*(t+1)}`, `RHS: ${u1} × ${u2} = ${String(u1*u2).padStart(2,'0')}`, `Combine: ${a*b}`],
      };
    },
  },
  {
    id: 'diffsq',
    badge: 'a²−b²',
    cat: 'Multiply',
    name: 'Difference of Squares',
    sutra: '(m − d)(m + d) = m² − d²',
    when: 'Two numbers equally spaced around an easy round midpoint.',
    formula: 'a × b = mid² − gap² (e.g. 47 × 53 → 50² − 3²).',
    exampleTitle: '47 × 53',
    exampleSteps: ['Midpoint = 50, Gap = 3', '50² − 3² = 2500 − 9', 'Answer = 2,491'],
    tip: 'Works whenever (a + b) is even and mid is easy to square!',
    gen() {
      const mid = randChoice([20, 30, 40, 50, 60, 70, 80, 90, 100]);
      const gap = rand(1, 7);
      const a = mid - gap, b = mid + gap;
      return {
        q: `${a} × ${b}`,
        ans: a * b,
        steps: [`Midpoint = ${mid}, gap = ${gap}`, `${mid}² − ${gap}² = ${mid*mid} − ${gap*gap}`, `= ${a*b}`],
      };
    },
  },
  {
    id: 'sq5',
    badge: 'n5²',
    cat: 'Squares',
    name: 'Squares Ending in 5',
    sutra: 'Ekadhikena Purvena',
    when: 'Any number ending in 5 (25², 65², 115², 195²).',
    formula: 'Prefix n → n × (n + 1), then append 25.',
    exampleTitle: '115²',
    exampleSteps: ['Prefix n = 11', '11 × 12 = 132', 'Append 25 → 13,225'],
    tip: 'Crucial anchor for checking square roots like √5625 or √7225 instantly!',
    gen() {
      const n = rand(2, 16);
      const a = n * 10 + 5;
      return {
        q: `${a}²`,
        ans: a * a,
        steps: [`Prefix = ${n}`, `${n} × ${n+1} = ${n*(n+1)}`, `Append 25 → ${a*a}`],
      };
    },
  },
  {
    id: 'sq50100',
    badge: '≈50/100',
    cat: 'Squares',
    name: 'Squares Near 50 & 100',
    sutra: 'Base Offset Squaring',
    when: 'Squaring any number from 31–69 (base 50) or 75–125 (base 100).',
    formula: 'Near 50: (25 + d) | d²   ·   Near 100: (N + d) | d²  (2 digits on RHS).',
    exampleTitle: '47² & 108²',
    exampleSteps: ['47²: d = −3 → (25−3) | 09 = 2209', '108²: d = +8 → (108+8) | 64 = 11,664'],
    tip: 'For 40–60, 25±d is the single fastest mental square trick in banking exams!',
    gen() {
      const use100 = Math.random() < 0.5;
      const base = use100 ? 100 : 50;
      const d = randChoice([-12,-11,-9,-8,-7,-6,-4,-3,-2,2,3,4,6,7,8,9,11,12]);
      const n = base + d;
      const lhs = (use100 ? n : 25) + d;
      const rhs = d * d;
      return {
        q: `${n}²`,
        ans: n * n,
        steps: [
          `Offset from ${base}: d = ${d >= 0 ? '+'+d : d}`,
          `LHS: ${use100 ? n : 25} + (${d}) = ${lhs}`,
          `RHS: d² = ${rhs} (carry if ≥100) → ${n*n}`,
        ],
      };
    },
  },
  {
    id: 'duplex',
    badge: 'D(n)',
    cat: 'Squares',
    name: 'Duplex Method Squares',
    sutra: 'Dvandva Yoga (General)',
    when: 'Squaring any 2-digit or 3-digit number in one line.',
    formula: 'D(a)=a², D(ab)=2ab, D(abc)=2ac+b². For ab²: D(a) | D(ab) | D(b).',
    exampleTitle: '312²',
    exampleSteps: ['D(3)=9 | D(31)=6 | D(312)=13 | D(12)=4 | D(2)=4', 'Carry 1 from 13 into 6 → 97,344'],
    tip: 'Also powers 2-digit squares fast: 73² = 49 | 42 | 9 = 5,329.',
    gen() {
      const n = Math.random() < 0.65 ? rand(21, 98) : rand(102, 249);
      const s = String(n);
      if (s.length === 2) {
        const [a, b] = s.split('').map(Number);
        return {
          q: `${n}²`,
          ans: n * n,
          steps: [`D(${a})=${a*a} | D(${a}${b})=${2*a*b} | D(${b})=${b*b}`, `Propagate carries right→left`, `= ${n*n}`],
        };
      }
      const [a, b, c] = s.split('').map(Number);
      return {
        q: `${n}²`,
        ans: n * n,
        steps: [`D(${a})=${a*a} | ${2*a*b} | ${2*a*c + b*b} | ${2*b*c} | ${c*c}`, `Propagate carries right→left`, `= ${n*n}`],
      };
    },
  },
  {
    id: 'sqrtfast',
    badge: '√n',
    cat: 'Roots',
    name: 'Instant Square Root',
    sutra: 'Last-Pair + n(n+1) Test',
    when: 'Perfect squares from 3 to 5 digits.',
    formula: 'Split last 2 digits → unit pair (1/9, 2/8, 3/7, 4/6). Lower sq gives tens t. Compare prefix vs t(t+1).',
    exampleTitle: '√5776',
    exampleSteps: ['57 | 76 → ends in 6 → 4 or 6', '√57 → tens digit t = 7 (7²=49)', 'Compare 57 vs 7×8=56 → bigger → 76'],
    tip: 'If left block < t(t+1), pick smaller option; if ≥, pick larger option!',
    gen() {
      const r = rand(14, 98);
      const sq = r * r;
      const t = Math.floor(r / 10), u = r % 10;
      const left = Math.floor(sq / 100);
      const cmp = t * (t + 1);
      return {
        q: `√${sq}`,
        ans: r,
        steps: [`Split: ${left} | ${String(sq % 100).padStart(2,'0')}`, `Tens = ${t} (since ${t}²=${t*t} ≤ ${left})`, `Compare ${left} vs ${t}×${t+1}=${cmp} → unit ${u} → ${r}`],
      };
    },
  },
  {
    id: 'cbrtfast',
    badge: '∛n',
    cat: 'Roots',
    name: 'Instant Cube Root',
    sutra: 'Unique Last-Digit Map',
    when: 'Any perfect cube up to 6+ digits (solvable in 2 seconds!).',
    formula: '2↔8, 3↔7, all others same (1,4,5,6,9). Drop last 3 digits, take largest cube ≤ remaining block.',
    exampleTitle: '∛46656',
    exampleSteps: ['46 | 656 → ends in 6 → unit = 6', '3³=27 ≤ 46 < 64=4³ → tens = 3', 'Answer = 36'],
    tip: 'Every digit 0–9 has a UNIQUE cube ending—no comparison test needed!',
    gen() {
      const r = rand(11, 99);
      const cb = r * r * r;
      const left = Math.floor(cb / 1000);
      const t = Math.floor(r / 10), u = r % 10;
      return {
        q: `∛${cb.toLocaleString('en-IN')}`,
        ans: r,
        steps: [`Last 3 digits end in ${cb % 10} → unit = ${u}`, `Remaining block ${left} → largest cube ≤ ${left} is ${t}³=${t*t*t}`, `Answer = ${r}`],
      };
    },
  },
  {
    id: 'pctswap',
    badge: 'A%↔B%',
    cat: 'Percent',
    name: 'Percentage Swap Trick',
    sutra: 'A% of B = B% of A',
    when: 'When the % looks ugly but the base is friendly (50, 25, 20, 12.5, 200).',
    formula: 'Swap A and B mentally: e.g. 16% of 50 = 50% of 16 = 8.',
    exampleTitle: '36% of 25',
    exampleSteps: ['Hard: 36% × 25', 'Swap: 25% of 36 = 1/4 of 36', 'Answer = 9'],
    tip: 'Works with decimals & fractions too: 28% of 12.5 = 12.5% (1/8) of 28 = 3.5!',
    gen() {
      const easyPct = randChoice([50, 25, 20, 12.5, 75, 40, 60]);
      const a = easyPct === 12.5 ? rand(3, 18) * 8 : easyPct === 25 || easyPct === 75 ? rand(3, 28) * 4 : rand(4, 36) * 5;
      const ans = (a * easyPct) / 100;
      return {
        q: `${a}% of ${easyPct}`,
        ans,
        steps: [`Swap → ${easyPct}% of ${a}`, `Evaluate easily = ${ans}`],
      };
    },
  },
  {
    id: 'digsum',
    badge: 'DS(9)',
    cat: 'Check',
    name: 'Digital Sum (Cast Out 9s)',
    sutra: 'Navshesh Option Check',
    when: 'Exact simplification / arithmetic MCQs — eliminate wrong options fast.',
    formula: 'Sum digits until 1–9 (drop 9s / pairs adding to 9). LHS DS must equal RHS DS.',
    exampleTitle: 'DS(326 × 890)',
    exampleSteps: ['DS(326) = 3+2+6 = 11 → 2', 'DS(890) = drop 9 → 8', '2 × 8 = 16 → DS = 7 (match option!)'],
    tip: '⚠ NEVER use Digital Sum or Unit Digit on Approximation (≈) questions!',
    gen() {
      const a = rand(123, 899), b = rand(12, 89);
      const da = digitalRoot(a), db = digitalRoot(b);
      const prod = a * b;
      const ds = digitalRoot(prod);
      return {
        q: `DS(${a} × ${b})`,
        ans: ds,
        steps: [`DS(${a}) = ${da}, DS(${b}) = ${db}`, `${da} × ${db} = ${da*db} → DS = ${ds}`, `Verify: ${prod} → DS = ${ds}`],
      };
    },
  },
  {
    id: 'unitd',
    badge: 'Unit',
    cat: 'Check',
    name: 'Unit Digit & Cyclicity',
    sutra: 'Last-Digit Elimination',
    when: 'Powers (xⁿ) and products when MCQ options end in different digits.',
    formula: '0,1,5,6 stay same · 4/9 cycle every 2 · 2,3,7,8 cycle every 4 (use n mod 4; 0→4).',
    exampleTitle: 'Last digit of 37²³',
    exampleSteps: ['Base unit digit = 7 (cycle of 4)', '23 mod 4 = 3 → use 7³ = 343', 'Unit digit = 3'],
    tip: 'If options all have unique last digits, you solve a 5-step problem in 3 seconds!',
    gen() {
      const base = rand(12, 99);
      const u = base % 10;
      const exp = rand(11, 67);
      const r = exp % 4 || 4;
      const ans = Math.pow(u, r) % 10;
      return {
        q: `Unit digit of ${base}^${exp}`,
        ans,
        steps: [`Take last digit: ${u}^${exp}`, `${exp} mod 4 = ${exp % 4} (use power ${r})`, `${u}^${r} ends in ${ans}`],
      };
    },
  },
];

const vedicState = {
  currentId: VEDIC_TRICKS[0].id,
  drill: null,
  checked: false,
  showSteps: false,
  lastOk: null,
  inputVal: '',
  streak: 0,
  ok: 0,
  total: 0,
};

function vedicInit() {
  const list = document.getElementById('vedic-list');
  if (!list) return;
  list.innerHTML = '';
  let lastCat = '';
  VEDIC_TRICKS.forEach(t => {
    if (t.cat !== lastCat) {
      lastCat = t.cat;
      const hdr = document.createElement('div');
      hdr.className = 'sq-section-hdr';
      hdr.style.color = 'var(--ved)';
      hdr.textContent = t.cat;
      list.appendChild(hdr);
    }
    const item = document.createElement('div');
    item.className = 'combo-item ved-c' + (t.id === vedicState.currentId ? ' active' : '');
    item.dataset.vid = t.id;
    item.innerHTML = `<span class="combo-badge">${t.badge}</span><span class="combo-label">${t.name}</span>`;
    item.onclick = () => vedicSelect(t.id);
    list.appendChild(item);
  });
  vedicNextDrill(false);
}

function vedicEnsureRendered() {
  if (!vedicState.drill) vedicNextDrill(false);
  vedicRender();
}

function vedicSelect(id) {
  vedicState.currentId = id;
  closeMobileSidebars();
  document.querySelectorAll('#vedic-list .combo-item').forEach(el => {
    el.classList.toggle('active', el.dataset.vid === id);
  });
  vedicNextDrill(true);
}

function vedicCurrentTrick() {
  return VEDIC_TRICKS.find(t => t.id === vedicState.currentId) || VEDIC_TRICKS[0];
}

function vedicNextDrill(doRender = true) {
  const t = vedicCurrentTrick();
  vedicState.drill = t.gen();
  vedicState.checked = false;
  vedicState.showSteps = false;
  vedicState.lastOk = null;
  vedicState.inputVal = '';
  if (doRender) vedicRender();
}

function vedicCheck() {
  const inp = document.getElementById('vedicInput');
  if (!inp) return;
  const raw = inp.value.trim().replace(/,/g, '');
  const val = parseFloat(raw);
  if (!Number.isFinite(val)) { showToast('Enter a number first'); return; }
  vedicState.inputVal = inp.value;
  const target = vedicState.drill.ans;
  const ok = Math.abs(val - target) <= Math.max(0.05, Math.abs(target) * 0.001);
  vedicState.checked = true;
  vedicState.showSteps = true;
  vedicState.lastOk = ok;
  vedicState.total++;
  if (ok) { vedicState.ok++; vedicState.streak++; }
  else vedicState.streak = 0;
  recordAttempt(ok);
  vedicRender();
}

function vedicReveal() {
  vedicState.checked = true;
  vedicState.showSteps = true;
  vedicState.lastOk = null;
  vedicRender();
}

function vedicRender() {
  const t = vedicCurrentTrick();
  const d = vedicState.drill;
  const titleEl = document.getElementById('vedic-toolbar-title');
  const subEl = document.getElementById('vedic-toolbar-sub');
  if (titleEl) titleEl.textContent = `⚡ ${t.name}`;
  if (subEl) subEl.textContent = `${t.sutra} · ${t.when}`;

  const stage = document.getElementById('vedicStage');
  if (!stage) return;

  const stateCls = vedicState.checked ? (vedicState.lastOk === true ? 'correct' : vedicState.lastOk === false ? 'wrong' : '') : '';
  const fb = vedicState.checked
    ? (vedicState.lastOk === true
        ? `<div class="focus-feedback ok">✓ Lightning fast! Ans: ${d.ans.toLocaleString('en-IN')}</div>`
        : vedicState.lastOk === false
          ? `<div class="focus-feedback no">✕ Correct: ${d.ans.toLocaleString('en-IN')}</div>`
          : `<div class="focus-feedback ok">Answer: ${d.ans.toLocaleString('en-IN')}</div>`)
    : `<div class="focus-feedback"></div>`;

  stage.innerHTML = `
    <div class="vedic-learn-card">
      <span class="vedic-sutra">${escapeHtml(t.sutra)}</span>
      <div class="vedic-title">${escapeHtml(t.name)}</div>
      <div class="vedic-when"><strong>When to use:</strong> ${escapeHtml(t.when)}</div>
      <div class="vedic-box">
        <div class="vedic-box-lbl">Rule / Shortcut</div>
        <div>${escapeHtml(t.formula)}</div>
      </div>
      <div class="vedic-box" style="border-left-color:var(--add)">
        <div class="vedic-box-lbl" style="color:var(--add)">Worked Example — ${escapeHtml(t.exampleTitle)}</div>
        <div class="vedic-steps">${t.exampleSteps.map(s => `<div>• ${escapeHtml(s)}</div>`).join('')}</div>
      </div>
      <div class="vedic-tip">💡 <strong>Pro Tip:</strong> ${escapeHtml(t.tip)}</div>
    </div>

    <div class="vedic-drill-card ${stateCls}">
      <div style="display:flex;gap:6px;align-items:center;width:100%;justify-content:space-between">
        <span class="vedic-sutra">Live Trick Drill</span>
        <div style="display:flex;gap:5px">
          <span class="stat-chip">Score <span class="sv">${vedicState.ok}/${vedicState.total}</span></span>
          <span class="stat-chip streak">🔥 <span class="sv">${vedicState.streak}</span></span>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;align-items:center;width:100%">
        <div class="vedic-drill-q">${escapeHtml(d.q)}</div>
        <div class="focus-input-row">
          <input id="vedicInput" class="focus-input" type="text" inputmode="decimal"
            placeholder="Solve with ${t.badge}..."
            value="${escapeHtml(vedicState.inputVal)}"
            ${vedicState.checked ? 'disabled' : ''}
            onkeydown="if(event.key==='Enter'){event.preventDefault();${vedicState.checked ? 'vedicNextDrill(true)' : 'vedicCheck()'}}">
        </div>
        ${fb}
        <div class="focus-btns">
          ${!vedicState.checked
            ? `<button class="tool-btn accent-ved" onclick="vedicCheck()">✓ Check (Enter)</button>
               <button class="tool-btn" onclick="vedicReveal()">👁 Show Steps</button>`
            : `<button class="tool-btn accent-ved" onclick="vedicNextDrill(true)">Next Example → (Enter)</button>`}
        </div>
      </div>

      <div style="width:100%;min-height:66px;display:flex;align-items:flex-end">
        ${vedicState.showSteps
          ? `<div class="focus-steps">${d.steps.map(s => `<div>• ${escapeHtml(s)}</div>`).join('')}</div>`
          : `<div style="width:100%;font-size:0.72rem;color:var(--muted);text-align:center">Solve mentally using the trick on the left · press <kbd>Enter</kbd> to check</div>`}
      </div>
    </div>`;

  if (!vedicState.checked) {
    const inp = document.getElementById('vedicInput');
    if (inp) setTimeout(() => inp.focus(), 15);
  }
}

function vedicHandleKey(e) {
  if (e.key === 'Enter' && vedicState.checked) {
    e.preventDefault();
    vedicNextDrill(true);
    return true;
  }
  return false;
}
