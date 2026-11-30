/* ============================================================
   Chapter 1 · 交互
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const uniq = a => Array.from(new Set(a));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const renderMath = el => { if (el && window.flaRenderMath) window.flaRenderMath(el); };
  const tok = s => `<span class="tok${s === "" ? " eps" : ""}">${s === "" ? "ε" : esc(s)}</span>`;

  /* ---------- 事实账本（页面上的 ◈ 角标都指向这里） ---------- */
  window.SOURCES = {
    core: { page: 24, title: "计算理论的核心问题", quote: `What are the fundamental capabilities and limitations of computers?`, zh: `计算机的根本能力与局限是什么？` },
    branches: { page: 26, title: "三块版图", quote: `Automata (自动机)\nComputability (可计算性)\nComplexity (复杂度)`, zh: `计算理论分成三支：自动机、可计算性、复杂度。` },
    complexityCentral: { page: 28, title: "复杂度理论的中心问题", quote: `What makes some problems computationally hard and others easy?\nThis is the central question of complexity theory.\nWe don’t know the answer to it. (researched for over 40 years!)`, zh: `为什么有些问题难、有些问题容易？研究了 40 多年，仍不知道答案。` },
    fourWays: { page: 29, title: "面对难问题的四条出路", quote: `1 Find which aspect of the problem is at the root of the difficulty. Alter it so that the problem is more easily solvable.\n2 Settle for less than a perfect solution to the problem.\n3 Hard only in the worst case situation, but easy most of the time.\n4 Consider alternative types of computation. Such as randomized computation.`, zh: `四条现实出路：改掉造成困难的方面；求近似解；接受最坏情况慢；换计算方式（如随机化）。` },
    computability: { page: 30, title: "可计算性", quote: `Certain basic problems cannot be solved by computers!\nDetermine whether a mathematical statement is true or false.`, zh: `有些基本问题计算机根本解不了，例如判断一个数学命题真假。` },
    automataModels: { page: 32, title: "计算模型", quote: `Models of computation\nFinite Automaton (有限自动机)\nContext-Free Grammar (上下文无关文法)\nOthers`, zh: `计算模型包括有限自动机、上下文无关文法，以及其他模型。` },
    ladder: { page: 15, title: "课程主线", quote: `主线：4 类形式语言 和 4 种自动机\n正则语言 / 正则文法 / 有限自动机 / 正则表达式 / 泵引理\n上下文无关语言 / 上下文无关文法 / 下推自动机 / 泵引理\n上下文有关语言 / 上下文有关文法 / 线性有界自动机\n递归可枚举语言 / 短语结构文法 / 图灵机 / 邱奇-图灵论题`, zh: `四类语言与四种自动机逐级对应：正则↔有限自动机，上下文无关↔下推自动机，上下文有关↔线性有界自动机，递归可枚举↔图灵机。` },
    alphabet: { page: 44, title: "字母表", quote: `We define an alphabet to be any nonempty finite set.\nThe members of the alphabet are the symbols of the alphabet.`, zh: `字母表是任意非空有限集合，成员叫符号。` },
    string: { page: 45, title: "串", quote: `A string over an alphabet is a finite sequence of symbols from that alphabet.\n…\nempty string: the string of length zero, written ε.\n…\nthe reverse of w: written w^R, is w^R = a_n a_{n−1} · · · a_1`, zh: `串是字母表符号的有限序列；长度 0 的串是空串 ε；逆串把顺序倒过来。` },
    substring: { page: 46, title: "子串", quote: `substring: String z is a substring of w if z appears consecutively within w.\ncad is a substring of abracadabra`, zh: `z 连续出现在 w 里，才是 w 的子串；cad 是 abracadabra 的子串。` },
    order: { page: 47, title: "字典序与短者优先", quote: `The lexicographic order of strings is the same as the familiar dictionary order.\nshortlex order or string order is identical to lexicographic order, except that shorter strings precede longer strings.\nthe string order of all strings over {0, 1} is (ε, 0, 1, 00, 01, 10, 11, 000, . . . )`, zh: `字典序像查词典；短者优先序在此基础上让短串一定排在长串前面。` },
    prefix: { page: 48, title: "前缀", quote: `String x is a prefix of string y if a string z exists where xz = y.\nx is a proper prefix of y if in addition x ≠ y.`, zh: `若存在 z 使 xz=y，x 是 y 的前缀；再加 x≠y，就是真前缀。` },
    language: { page: 49, title: "语言与前缀无关", quote: `A language is a set of strings.\nA language is prefix-free if no member is a proper prefix of another member.`, zh: `语言就是串的集合；若没有任何成员是另一个成员的真前缀，就叫前缀无关。` },
    concatLang: { page: 50, title: "语言的连接", quote: `L1 L2 = {xy | x ∈ L1, y ∈ L2}`, zh: `两个语言的连接：左边任取一串、右边任取一串，全部接起来。` },
    closure: { page: 51, title: "语言的闭包", quote: `L0 = {ε};\n对于 n ⩾ 1，Ln = L L^(n−1);\nL* = ⋃_{n⩾0} L^n\n语言 L 的正闭包记作 L+，定义为 L+ = ⋃_{n⩾1} L^n。`, zh: `L* 是 L^0,L^1,L^2,… 的并集；L+ 从 L^1 开始，所以只差一个 ε。` },
    closureExample: { page: 52, title: "闭包的例子", quote: `设 Σ = {0, 1}，L = {10, 01}，则 L0 = {ε}，L1 = L = {10, 01}\nL2 = LL = {1010, 1001, 0110, 0101}`, zh: `L={10,01} 时，L² 有 2×2=4 个串：1010、1001、0110、0101。` },
    sigmaStar: { page: 53, title: "Σ* 与 Σ+", quote: `Σ+：由 Σ 中的字符组成的全体字符串的集合（不包括 ε）\nΣ* = Σ+ ∪ {ε}`, zh: `Σ+ 是不含空串的全部有限串；Σ* 再多一个空串。` },
    iff: { page: 56, title: "当且仅当、仅当、如果", quote: `P if and only if Q …\nP only if Q: If P is true, then Q is true, written P ⇒ Q\nP if Q: If Q is true, then P is true, written P ⇐ Q`, zh: `「P 当且仅当 Q」要证两个方向；「仅当」是 P⇒Q，「如果」是 Q⇒P，方向相反。` },
    proofWrite: { page: 57, title: "怎样写证明", quote: `A well-written proof is a sequence of statements, each one follows by simple reasoning from previous statements.`, zh: `写好的证明是一串语句，每一句都由前面的语句经简单推理得到。` },
    construction: { page: 59, title: "构造性证明", quote: `Proof by Construction\nMany theorems state that a particular type of object exists.\nDemonstrating how to construct the object.`, zh: `构造性证明：定理说某类对象存在，就把构造方法演示出来。` },
    constructionThm: { page: 60, title: "3-正则图的构造", quote: `For each even number n greater than 2, there exists a 3-regular graph with n nodes.\nE = {(i, i+1) | for 0 ≤ i ≤ n−2} ∪ {(n−1, 0)} ∪ {(i, i+n/2) | for 0 ≤ i ≤ n/2−1}`, zh: `对每个大于 2 的偶数 n，都存在含 n 个节点的 3-正则图；构造是「一个圈 + 对径边」。` },
    contradiction: { page: 61, title: "反证法", quote: `Assume that the theorem is false.\nand then show that this assumption leads to an obviously false consequence, called a contradiction.`, zh: `反证法：先假设定理为假，推出明显为假的后果（矛盾）。` },
    sqrt2: { page: 62, title: "√2 是无理数", quote: `Now, at least one of m and n must be an odd number.\n… 2n² = m² ⇒ m² is even ⇒ m is even.\n… n² = 2k² ⇒ n is even.`, zh: `把 √2=m/n 约到最简后，m、n 至少一个为奇数；但平方推导又逼出两者都是偶数，矛盾。` },
    induction: { page: 63, title: "数学归纳法", quote: `Basis: Prove that P(1) is true.\nInduction step: For each i ≥ 1, assume that P(i) is true and use this assumption to show that P(i+1) is true.`, zh: `归纳法两步：基础 P(1)；归纳步假设 P(i) 推出 P(i+1)。` },
    recursiveDef: { page: 65, title: "表达式的递归定义", quote: `(1) 任意数字或字母都是表达式；\n(2) 如果 E 或 F 是表达式，则 E+F，E*F 和 (E) 也都是表达式；\n(3) 表达式只能通过 (1)、(2) 两条给出。`, zh: `表达式是递归定义的：基础、归纳、排他三条。` },
    structural: { page: 68, title: "结构归纳的目标", quote: `由前面定义的每个表达式中，左括号的个数一定等于右括号的个数。`, zh: `每个表达式中左右括号个数相等。` },
    structuralProof: { page: 69, title: "结构归纳的基础", quote: `归纳基础：按照 (1)，表达式只包含单个数字或字母，没有括号，左括号和右括号个数均为 0，当然相等。`, zh: `结构归纳的基础：单字符表达式没有括号，左右都是 0，相等。` }
  };

  /* ---------- tabs ---------- */
  function wireTabs(btnSel, panelSel) {
    const btns = $$(btnSel), panels = $$(panelSel);
    btns.forEach(b => b.addEventListener("click", () => {
      btns.forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", String(x === b)); });
      const key = b.dataset.tab != null ? b.dataset.tab : b.dataset.rung;
      panels.forEach(p => { p.hidden = p.dataset.panel !== key; });
    }));
  }
  wireTabs(".branch-btn", ".branch-panel");
  wireTabs(".rung-btn", ".rung-panel");

  /* ---------- memory viz ---------- */
  const memSteps = $$(".mem-step");
  function setMem(k) {
    memSteps.forEach(m => {
      const i = +m.dataset.mem;
      m.classList.toggle("on", i === k);
      m.classList.toggle("done", i < k);
    });
  }
  $$(".rung-btn").forEach(b => b.addEventListener("click", () => setMem(+b.dataset.rung)));
  setMem(0);

  /* ---------- guesses ---------- */
  $$("[data-guess]").forEach(g => {
    const chips = $$(".guess-opts .chip", g);
    chips.forEach(c => c.addEventListener("click", () => {
      chips.forEach(x => { x.classList.remove("on", "correct", "wrong"); x.setAttribute("aria-pressed", "false"); });
      c.classList.add("on"); c.setAttribute("aria-pressed", "true");
    }));
    const btn = $("[data-reveal]", g);
    if (btn) btn.addEventListener("click", () => {
      chips.forEach(c => {
        if (c.dataset.ans === "correct") c.classList.add("correct");
        else if (c.classList.contains("on")) c.classList.add("wrong");
      });
    });
  });

  /* ---------- string lab ---------- */
  const strInput = $("#strInput");
  function cleanStr() {
    return Array.from(strInput.value).filter(c => !/\s/.test(c)).join("").slice(0, 24);
  }
  function drawAnatomy(s) {
    const g = $("#anatomyTape");
    if (!g) return;
    const NS = "http://www.w3.org/2000/svg";
    g.innerHTML = "";
    const syms = Array.from(s);
    const n = syms.length;
    const left = 46, avail = 500, gap = 2;
    const box = n ? Math.min(32, (avail - gap * (n - 1)) / n) : 32;
    const total = n * box + gap * Math.max(0, n - 1);
    const start = left + (avail - total) / 2;
    const mk = (tag, attrs, txt) => {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      if (txt != null) e.textContent = txt;
      g.appendChild(e);
      return e;
    };
    mk("text", { x: 14, y: 59, class: "svg-label" }, "w");
    mk("text", { x: 14, y: 115, class: "svg-label" }, "w^R");
    if (!n) {
      mk("text", { x: 296, y: 58, class: "str-ch", "text-anchor": "middle" }, "ε");
      $("#anatomyCap").textContent = "空串 ε：长度 0，一个符号也没有。";
      return;
    }
    syms.forEach((ch, i) => {
      const x = start + i * (box + gap);
      mk("rect", { x: x, y: 40, width: box, height: 30, rx: 4, class: "str-box" });
      mk("text", { x: x + box / 2, y: 55, class: "str-ch", "text-anchor": "middle", "dominant-baseline": "central" }, ch);
      mk("text", { x: x + box / 2, y: 34, class: "str-idx", "text-anchor": "middle" }, String(i + 1));
    });
    Array.from(syms).reverse().forEach((ch, i) => {
      const x = start + i * (box + gap);
      mk("rect", { x: x, y: 96, width: box, height: 30, rx: 4, class: "str-box alt" });
      mk("text", { x: x + box / 2, y: 111, class: "str-ch", "text-anchor": "middle", "dominant-baseline": "central" }, ch);
    });
    $("#anatomyCap").textContent = `|w| = ${n}；上面是 w，下面是 w^R（同一个串倒着读）。`;
  }
  function updateStrBase() {
    const s = cleanStr();
    const alpha = uniq(Array.from(s));
    const alphaEl = $("#strAlpha");
    if (alphaEl) alphaEl.textContent = alpha.length ? "{" + alpha.join(", ") + "}" : "∅";
    drawAnatomy(s);
    strInput.value = s;
    const out = $("#strOut");
    if (out) out.innerHTML = `<b>|w| = ${Array.from(s).length}</b> · 逆串 w<sup>R</sup> = ${tok(Array.from(s).reverse().join(""))}`;
  }
  function doStrOp(op) {
    const s = cleanStr();
    const syms = Array.from(s);
    const out = $("#strOut");
    let html = "";
    if (op === "reverse") {
      html = `<b>逆串 w<sup>R</sup>：</b>${tok(syms.slice().reverse().join(""))}`;
    } else if (op === "prefix") {
      const arr = [];
      for (let i = 0; i <= syms.length; i++) arr.push(syms.slice(0, i).join(""));
      html = `<b>全部前缀（含 ε，共 ${arr.length} 个）：</b><div class="chiprow">${arr.map(tok).join("")}</div>`;
    } else if (op === "suffix") {
      const arr = [];
      for (let i = 0; i <= syms.length; i++) arr.push(syms.slice(i).join(""));
      html = `<b>全部后缀（含 ε，共 ${arr.length} 个）：</b><div class="chiprow">${arr.map(tok).join("")}</div>`;
    } else if (op === "substr") {
      const set = new Set();
      for (let i = 0; i <= syms.length; i++) for (let j = i; j <= syms.length; j++) set.add(syms.slice(i, j).join(""));
      const arr = Array.from(set);
      const show = arr.slice(0, 40);
      html = `<b>不重复的子串共 ${arr.length} 个</b>（含 ε）：<div class="chiprow">${show.map(tok).join("")}${arr.length > 40 ? '<span class="tok empty">…</span>' : ""}</div>`;
    } else if (op === "power") {
      const k = Math.max(1, Math.min(5, parseInt($("#powK").value, 10) || 1));
      html = `<b>w<sup>${k}</sup>（自连 ${k} 次）：</b>${tok(s.repeat(k))}`;
    }
    out.innerHTML = html;
    renderMath(out);
  }
  if (strInput) {
    strInput.addEventListener("input", updateStrBase);
    $$("[data-op]").forEach(b => b.addEventListener("click", () => doStrOp(b.dataset.op)));
    updateStrBase();
  }

  /* ---------- language factory ---------- */
  let curLang = ["10", "01"];
  const langInput = $("#langInput"), nSlider = $("#nSlider"), nOut = $("#nOut"), langOut = $("#langOut");
  function parseLang(s) {
    return uniq(s.split(/[,，\s]+/).map(x => x.trim()).filter(Boolean));
  }
  function powLang(lang, n) {
    if (n === 0) return [""];
    let res = [""];
    for (let k = 0; k < n; k++) {
      const next = [];
      for (const a of res) for (const b of lang) next.push(a + b);
      res = uniq(next);
      if (res.length > 400) return res.slice(0, 400);
    }
    return res;
  }
  function renderLang() {
    if (!langOut) return;
    const n = +nSlider.value;
    nOut.textContent = String(n);
    const L = curLang.length ? curLang : [""];
    const Ln = powLang(L, n);
    const show = Ln.slice(0, 60);
    langOut.innerHTML = `<div><b>|L| = ${L.length}</b> · L<sup>${n}</sup> 去重后 ${Ln.length} 个${Ln.length > 60 ? "（只显示前 60 个）" : ""}</div><div class="chiprow">${show.map(tok).join("")}${Ln.length > 60 ? '<span class="tok empty">…</span>' : ""}</div>`;
    renderMath(langOut);
  }
  if (langOut) {
    $$("[data-lang]").forEach(b => b.addEventListener("click", () => {
      $$("[data-lang]").forEach(x => x.classList.toggle("on", x === b));
      langInput.value = b.dataset.lang;
      curLang = parseLang(b.dataset.lang);
      renderLang();
    }));
    langInput.addEventListener("input", () => { curLang = parseLang(langInput.value); renderLang(); });
    nSlider.addEventListener("input", renderLang);
    $$("[data-langmode]").forEach(b => b.addEventListener("click", () => {
      const star = b.dataset.langmode === "star";
      const L = curLang.length ? curLang : [""];
      const set = new Set(star ? [""] : []);
      let cur = [""];
      for (let k = 1; k <= 5; k++) {
        const next = [];
        for (const a of cur) for (const c of L) next.push(a + c);
        cur = uniq(next);
        cur.forEach(x => set.add(x));
        if (set.size > 800) break;
      }
      const arr = Array.from(set).sort((a, b) => (a.length - b.length) || (a < b ? -1 : a > b ? 1 : 0));
      const show = arr.slice(0, 40);
      langOut.innerHTML = `<div><b>${star ? "L*" : "L+"}</b> 前 ${Math.min(40, arr.length)} 个（去重后共 ${arr.length}${arr.length > 800 ? "+" : ""}）：</div><div class="chiprow">${show.map(tok).join("")}${arr.length > 40 ? '<span class="tok empty">…</span>' : ""}</div>`;
      renderMath(langOut);
    }));
    renderLang();
  }

  /* ---------- ordering + prefix ---------- */
  function shortlex(alpha, count) {
    const A = Array.from(alpha);
    if (!A.length) return [];
    const out = [];
    for (let len = 0; out.length < count && len <= 14; len++) {
      const rec = (s, depth) => {
        if (out.length >= count) return;
        if (depth === len) { out.push(s); return; }
        for (const c of A) { rec(s + c, depth + 1); if (out.length >= count) return; }
      };
      rec("", 0);
    }
    return out;
  }
  const ordOut = $("#ordOut");
  function renderOrder() {
    if (!ordOut) return;
    const alpha = uniq(Array.from($("#ordAlpha").value || "01").filter(c => !/\s/.test(c)));
    const n = +$("#ordN").value;
    $("#ordNOut").textContent = String(n);
    const arr = shortlex(alpha.join(""), n);
    ordOut.innerHTML = `<div class="chiprow">${arr.map(tok).join("")}</div><div class="small muted" style="margin-top:6px">字母表 {${esc(alpha.join(", "))}}</div>`;
  }
  if (ordOut) {
    $("#ordAlpha").addEventListener("input", renderOrder);
    $("#ordN").addEventListener("input", renderOrder);
    renderOrder();
  }
  const prefixOut = $("#prefixOut");
  if (prefixOut) {
    $("#prefixCheck").addEventListener("click", () => {
      const x = $("#prefixX").value.trim(), y = $("#prefixY").value.trim();
      let msg;
      if (x === y) msg = `x 与 y 相同：${x ? "x 是 y 的前缀，但不是真前缀" : "ε 是 ε 的前缀，但不是真前缀"}。`;
      else if (y.startsWith(x)) msg = `<b>是。</b>${x ? "x 是 y 的真前缀" : "空串 ε 是任何非空串的前缀"}。`;
      else msg = `<b>不是。</b>找不到 z 使 xz = y。`;
      prefixOut.innerHTML = msg;
    });
    $("#pfCheck").addEventListener("click", () => {
      const L = parseLang($("#pfLang").value);
      let bad = null;
      for (let i = 0; i < L.length && !bad; i++) {
        for (let j = 0; j < L.length; j++) {
          if (i !== j && L[i] !== L[j] && L[j].startsWith(L[i])) { bad = [L[i], L[j]]; break; }
        }
      }
      const fmt = L.map(t => t === "" ? "ε" : esc(t)).join(", ");
      pfOut.innerHTML = bad
        ? `<b>不是。</b>${esc(bad[0])} 是 ${esc(bad[1])} 的真前缀。`
        : `<b>是。</b>{${fmt}} 中没有任何成员是另一个成员的真正前缀。`;
    });
  }

  /* ---------- proof cards ---------- */
  const PROOFS = {
    construct: {
      h: "构造性证明 · 把对象造出来",
      p: "定理说「存在这样的对象」，就写出构造方法。构造过程本身就把存在性证完了。",
      ex: "例：每个大于 2 的偶数 n，都有含 n 个节点的 3-正则图。\n做法：把 0..n−1 连成一个圈，再给前一半节点各加一条「对径边」。",
      cite: "construction"
    },
    contradiction: {
      h: "反证法 · 假设为假，推出矛盾",
      p: "先假装命题是错的，一路推下去，撞到明显不可能的结论——那说明「假装」错了。",
      ex: "例：证 √2 是无理数。假设 √2=m/n 并可约到最简，推出 m、n 都是偶数，矛盾。",
      cite: "contradiction"
    },
    induction: {
      h: "数学归纳法 · 基础 + 归纳步",
      p: "像推多米诺：先推倒第一块，再保证任意一块倒了下一块一定倒。",
      ex: "基础：证 P(1)。\n归纳步：假设 P(i)，推出 P(i+1)。\n两步合起来覆盖所有自然数。",
      cite: "induction"
    },
    structural: {
      h: "结构归纳法 · 按递归定义分情形",
      p: "对象是递归定义的（小的拼成大的），就按定义里的每种构造方式各证一遍。",
      ex: "例：表达式的定义有「基础 / E+F、E*F、(E)」两类产生方式。\n归纳步就要分别检查这几种拼法，一个都不能漏。",
      cite: "structural"
    }
  };
  const proofPanel = $("#proofPanel");
  function showProof(k) {
    const d = PROOFS[k];
    if (!d || !proofPanel) return;
    proofPanel.innerHTML = `<h4>${d.h}</h4><p>${d.p}</p><div class="ex">${esc(d.ex)}</div>`;
    $$(".proof-card").forEach(b => b.classList.toggle("on", b.dataset.proof === k));
  }
  $$(".proof-card").forEach(b => b.addEventListener("click", () => showProof(b.dataset.proof)));
  showProof("construct");

  const proofCheck = $("#proofCheck");
  if (proofCheck) {
    proofCheck.addEventListener("click", () => {
      const rows = $$(".match-row");
      let ok = 0;
      rows.forEach(r => {
        const good = $("select", r).value === r.dataset.proofQ;
        r.classList.toggle("ok", good);
        r.classList.toggle("no", !good);
        if (good) ok++;
      });
      const rev = $("#proofReveal");
      rev.hidden = false;
      rev.innerHTML = `答对 <b>${ok} / ${rows.length}</b>。${ok === rows.length ? "四句话都对号入座了。" : "先判断命题是「存在」「不可能」「全体自然数」还是「递归定义」，再选工具。"}`;
    });
  }

  /* ---------- quiz ---------- */
  $$("[data-quiz] .q").forEach(q => {
    const opts = $$(".opt", q);
    let done = false;
    opts.forEach(o => o.addEventListener("click", () => {
      if (done) return;
      done = true;
      opts.forEach(x => {
        x.disabled = true;
        if (x.dataset.correct === "true") x.classList.add("correct");
      });
      if (o.dataset.correct !== "true") o.classList.add("wrong");
      const fb = $(".fb", q);
      fb.hidden = false;
      renderMath(fb);
      updateScore();
    }));
  });
  function updateScore() {
    const qs = $$("[data-quiz] .q");
    let answered = 0, correct = 0;
    qs.forEach(q => {
      const fb = $(".fb", q);
      if (fb && !fb.hidden) {
        answered++;
        if (!$(".opt.wrong", q)) correct++;
      }
    });
    const el = $("#quizScore");
    if (el) el.textContent = answered ? `已答 ${answered}/${qs.length}，答对 ${correct}` : "";
  }
})();
