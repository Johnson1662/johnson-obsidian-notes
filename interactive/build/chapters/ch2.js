/* ============================================================
   Chapter 2 · 交互
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const renderMath = el => { if (el && window.flaRenderMath) window.flaRenderMath(el); };
  const isVar = c => /[A-Z]/.test(c);

  /* ---------- 事实账本 ---------- */
  window.SOURCES = {
    bnf: { page: 6, title: "BNF 与递归定义", quote: `巴科斯-瑙尔范式（Backus-Naur Form）\n<语句> 一种语法成分，需要定义\n::= “就是”\n| “或者”\n递归定义\n<语句>是<语句表>\n在<语句表>之前加上<语句>;，仍是<语句表>\n除此之外，<语句表>不再包含其他形式`, zh: `BNF 用尖括号写待定义成分，::= 读「就是」，| 读「或者」。递归定义三件套：基础、归纳、排他。` },
    englishGrammar: { page: 9, title: "简单英语句法", quote: `<Sentence> → <Noun phrase><Verb phrase>\n<Noun phrase> → <Article><Noun>\n<Article> → the | a\n<Noun> → apple | cat | man\n<Verb phrase> → <Verb><Noun phrase> | <Verb>\n<Verb> → eats | sings | runs`, zh: `六条规则就能生成无穷多简单英语句子；语法对，语义不管。` },
    grammarDef: { page: 12, title: "文法的四元组", quote: `一个文法 G 是一个四元组 G = (V, T, P, S)\n1 V 是变元的有限集。\n2 T 是终结符的有限集。\n3 P 是产生式的有限集，其中每个产生式都是 α → β 的形式，α ∈ (V ∪ T)+，且至少有一个 V 中的符号，β ∈ (V ∪ T)*。\n4 S ∈ V，称为文法 G 的开始符号。`, zh: `文法 = 变元集 V、终结符集 T、产生式集 P、开始符号 S。左部至少含一个变元。` },
    grammarExample: { page: 15, title: "只写产生式就够了", quote: `S → 0A1 | 10\n0A → 00A1\nA → ε`, zh: `写文法时只写产生式集合即可；V、T、S 可以从产生式看出来。` },
    derivation: { page: 16, title: "直接推导", quote: `若 α = α1 α2 α3，γ = α1 β α3，并且 α2 → β 是 P 中的一条产生式，则有 α ⇒ γ。`, zh: `一步推导：找到左部 α2，换成右部 β，前后 α1、α3 原样不动。` },
    derivationStar: { page: 17, title: "推导 ⇒*", quote: `⇒ 是 (V ∪ T)* 上的二元关系。根据关系闭包的定义，可将 ⇒ 扩充为 ⇒*，α ⇒* γ 称为由 α 推导出 γ。`, zh: `⇒* 是 ⇒ 的自反传递闭包，也就是走 0 步或多步。` },
    sentential: { page: 18, title: "句型与句子", quote: `若有 S ⇒* γ，则称 γ 为句型，当 γ ∈ T* 时，称 γ 为句子。`, zh: `从 S 能推出的都叫句型；其中全是终结符的才叫句子。` },
    derivationExample: { page: 19, title: "推导例子", quote: `S ⇒ 0A1 ⇒ 00A11 ⇒ 000A111 ⇒ 000111\nS ⇒* 000111`, zh: `同一条推导链里，前面含变元的是句型，最后的 000111 是句子。` },
    language: { page: 21, title: "文法产生的语言", quote: `L(G) = {w | S ⇒* w ∧ w ∈ T*}\n文法 G 产生的语言 L(G)，就是由 G 中开始符号 S 推导出来的全体终结符串的集合，即句子的集合。`, zh: `L(G) 是从 S 能推出的全部句子（不含中间句型）。` },
    anbn: { page: 23, title: "a^n b^n", quote: `S → aSb\nS → ab\nL(G) = {a^n b^n | n ≥ 1}`, zh: `aSb 像夹心饼干，左右同时长一层；ab 收口。` },
    anbncn: { page: 102, title: "a^n b^n c^n 的完整文法", quote: `(1) S → aBc\n(2) S → aSBc\n(3) cB → Bc\n(4) aB → ab\n(5) bB → bb\nL(G) = {a^n b^n c^n | n ≥ 1}`, zh: `用带上下文的搬运工把 B 一路左移，到 a 或 b 前面再变成 b；这是 1 型文法。` },
    a2k: { page: 119, title: "a^(2^k)", quote: `要证明：L(G) = {a^(2^k) | k ≥ 1}`, zh: `这个语言用 0 型文法产生：光标来回走，一趟把 a 的个数翻倍。` },
    grammarEquiv: { page: 104, title: "文法等价", quote: `对于两个不同的文法 G1、G2，如果 L(G1) = L(G2)，则称文法 G1 与 G2 等价。`, zh: `两个文法只要产生的语言相同就等价，不看规则长什么样。` },
    chomsky0: { page: 110, title: "0 型文法", quote: `每个产生式都是 α → β 的形式，其中 α ∈ (V ∪ T)+，且至少有一个 V 中的符号，β ∈ (V ∪ T)*，则称 G 为 0 型文法或无限制文法。`, zh: `0 型不加额外限制，只要求左部至少含一个变元。` },
    chomsky1: { page: 111, title: "1 型文法", quote: `αAβ → αγβ，其中 A ∈ V，α, β ∈ (V ∪ T)*，γ ∈ (V ∪ T)+；且产生式 S → ε 允许出现，只要 S 不出现在任何产生式的右部。`, zh: `1 型：把变元 A 换成非空的 γ，左右邻居 α、β 必须原样保留。` },
    chomsky2: { page: 112, title: "2 型文法", quote: `A → β，其中 β ∈ (V ∪ T)*，A ∈ V，则称 G 为 2 型文法或上下文无关文法。`, zh: `2 型：左部只能是一个变元，右边随便。` },
    chomsky3: { page: 113, title: "3 型文法", quote: `A → a\nA → aB\n其中 a ∈ T ∪ {ε}，A, B ∈ V，则称 G 为 3 型文法或正则文法。`, zh: `3 型：右边是一个终结符，或者「一个终结符 + 一个变元」。` },
    langClasses: { page: 114, title: "语言分类", quote: `1 由无限制文法产生的语言称为递归可枚举语言 REL\n2 由上下文有关文法产生的语言称为上下文有关语言 CSL\n3 由上下文无关文法产生的语言称为上下文无关语言 CFL\n4 由正则文法产生的语言称为正则语言 RL`, zh: `0→REL，1→CSL，2→CFL，3→RL，一一对应。` },
    contextG: { page: 136, title: "G：看邻居", quote: `S → 0A1 | 1A0\n0A1 → 0a1\n1A0 → 1b0\n根据定义，G 为 1 型文法\nL(G) = {0a1, 1b0}`, zh: `G 的 A 只有在特定左右邻居之间才能换成 a 或 b，所以只产生两个串。` },
    contextGprime: { page: 140, title: "G′：不看邻居", quote: `S → 0A1 | 1A0\nA → a\nA → b\nL(G′) = {0a1, 0b1, 1a0, 1b0}\nG′ 是 2 型文法，上下文无关文法`, zh: `G′ 的 A 在哪儿都能换成 a 或 b，所以多产生两个串。` },
    contextWhy: { page: 142, title: "上下文的含义", quote: `在 α1 A α2 → α1 β α2 中，α1, α2 就是变元 A 的上下文；A 只有在这样的上下文中才能换成 β。`, zh: `左右邻居 α1、α2 就是上下文；1 型要看它，2 型不看。` }
  };

  /* ---------- 1. BNF 展开器 ---------- */
  const EN = {
    "<Sentence>": ["<Noun phrase><Verb phrase>"],
    "<Noun phrase>": ["<Article><Noun>"],
    "<Article>": ["the", "a"],
    "<Noun>": ["apple", "cat", "man"],
    "<Verb phrase>": ["<Verb><Noun phrase>", "<Verb>"],
    "<Verb>": ["eats", "sings", "runs"]
  };
  let bnfForm = "<Sentence>";
  let bnfSteps = 0;
  const bnfAlt = {};
  const NT_RE = /<[^>]+>/g;

  function bnfRender() {
    const el = $("#bnfForm");
    if (!el) return;
    let html = "", last = 0, m;
    NT_RE.lastIndex = 0;
    while ((m = NT_RE.exec(bnfForm))) {
      html += esc(bnfForm.slice(last, m.index));
      html += `<button class="nt" data-nt="${esc(m[0])}" data-pos="${m.index}">${esc(m[0])}</button>`;
      last = m.index + m[0].length;
    }
    html += esc(bnfForm.slice(last));
    el.innerHTML = html || '<span class="muted">（空）</span>';
    const status = $("#bnfStatus");
    if (status) {
      NT_RE.lastIndex = 0;
      const hasNT = NT_RE.test(bnfForm);
      status.textContent = hasNT ? `第 ${bnfSteps} 步 · 还有待展开` : `句子 · ${bnfSteps} 步`;
    }
  }
  function bnfExpand(nt, pos) {
    if (bnfForm.slice(pos, pos + nt.length) !== nt) return;
    const alts = EN[nt];
    if (!alts) return;
    const i = (bnfAlt[nt] || 0) % alts.length;
    bnfAlt[nt] = i + 1;
    bnfForm = bnfForm.slice(0, pos) + alts[i] + bnfForm.slice(pos + nt.length);
    bnfSteps++;
  }
  const bnfEl = $("#bnfForm");
  if (bnfEl) {
    bnfEl.addEventListener("click", e => {
      const b = e.target.closest(".nt");
      if (!b) return;
      bnfExpand(b.dataset.nt, +b.dataset.pos);
      bnfRender();
    });
    $("#bnfRandom").addEventListener("click", () => {
      let guard = 0;
      while (guard++ < 14) {
        const ms = Array.from(bnfForm.matchAll(/<[^>]+>/g));
        if (!ms.length) break;
        const m = ms[Math.floor(Math.random() * ms.length)];
        const alts = EN[m[0]];
        const rhs = alts[Math.floor(Math.random() * alts.length)];
        bnfForm = bnfForm.slice(0, m.index) + rhs + bnfForm.slice(m.index + m[0].length);
        bnfSteps++;
      }
      bnfRender();
    });
    $("#bnfReset").addEventListener("click", () => {
      bnfForm = "<Sentence>"; bnfSteps = 0;
      Object.keys(bnfAlt).forEach(k => delete bnfAlt[k]);
      bnfRender();
    });
    bnfRender();
  }

  /* ---------- 2. 产生式体检 ---------- */
  function prodCheck(alpha, beta) {
    const A = Array.from(alpha), B = Array.from(beta);
    if (!A.length) return { ok: false, msg: "左部不能为空：必须至少有一个符号。" };
    const vars = A.filter(isVar);
    if (!vars.length) return { ok: false, msg: "左部全是终结符，没有可以替换的占位符——不是合法产生式。" };
    return { ok: true, msg: `合法：左部含变元 ${vars.join("、")}；右部 ${B.length ? B.length + " 个符号" : "为空（ε）"}。` };
  }
  function runProdCheck() {
    const alpha = $("#lhsIn").value.trim();
    const beta = $("#rhsIn").value.trim();
    const r = prodCheck(alpha, beta);
    const out = $("#prodOut");
    out.innerHTML = (r.ok ? '<span class="badge good">合法</span> ' : '<span class="badge bad">不合法</span> ') + esc(r.msg);
  }
  if ($("#prodCheck")) {
    $("#prodCheck").addEventListener("click", runProdCheck);
    $$("[data-prod]").forEach(b => b.addEventListener("click", () => {
      const [a, c] = b.dataset.prod.split("|");
      $("#lhsIn").value = a;
      $("#rhsIn").value = c;
      runProdCheck();
    }));
    runProdCheck();
  }

  /* ---------- 3. 推导实验台 ---------- */
  const G3 = { V: ["S", "A"], P: [["S", "0A1"], ["S", "10"], ["0A", "00A1"], ["A", ""]] };
  let dForm = "S", dHistory = ["S"];
  const dHasVar = f => Array.from(f).some(c => G3.V.includes(c));
  function dMoves(f) {
    const out = [];
    for (const [lhs, rhs] of G3.P) {
      let i = f.indexOf(lhs);
      while (i >= 0) {
        out.push({ lhs, rhs, i });
        i = f.indexOf(lhs, i + 1);
      }
    }
    return out.slice(0, 12);
  }
  function dApply(m) {
    dForm = dForm.slice(0, m.i) + m.rhs + dForm.slice(m.i + m.lhs.length);
    dHistory.push(dForm);
    dRender();
  }
  function dRender() {
    const tape = $("#dTape");
    if (!tape) return;
    tape.innerHTML = Array.from(dForm).map(c =>
      `<div class="cell${G3.V.includes(c) ? " var-cell" : ""}">${c === "" ? "ε" : esc(c)}</div>`
    ).join("") || '<div class="cell empty">ε</div>';
    const status = $("#dStatus");
    if (status) status.textContent = dHasVar(dForm) ? "句型 · 还含变元" : "句子 · 全是终结符";
    const moves = dMoves(dForm);
    const mv = $("#dMoves");
    mv._moves = moves;
    mv.innerHTML = moves.length
      ? moves.map((m, k) => `<button class="move-btn" data-move="${k}">${esc(m.lhs || "ε")}→${esc(m.rhs || "ε")} <small>@${m.i + 1}</small></button>`).join("")
      : '<span class="small muted">没有可用的产生式了。</span>';
    const chain = $("#dChain");
    if (chain) chain.innerHTML = dHistory.map((s, i) =>
      `<span class="step${i === dHistory.length - 1 ? " last" : ""}">${esc(s || "ε")}</span>`
    ).join('<span class="arr">⇒</span>');
  }
  function dReset() {
    dForm = "S"; dHistory = ["S"]; dRender();
  }
  if ($("#dTape")) {
    $("#dMoves").addEventListener("click", e => {
      const b = e.target.closest(".move-btn");
      if (!b) return;
      const m = $("#dMoves")._moves[+b.dataset.move];
      if (m) dApply(m);
    });
    $("#dReset").addEventListener("click", dReset);
    $("#dSlide").addEventListener("click", () => {
      dReset();
      const seq = [["S", "0A1"], ["0A", "00A1"], ["0A", "00A1"], ["A", ""]];
      for (const [lhs, rhs] of seq) {
        const i = dForm.indexOf(lhs);
        if (i < 0) break;
        dForm = dForm.slice(0, i) + rhs + dForm.slice(i + lhs.length);
        dHistory.push(dForm);
      }
      dRender();
    });
    $("#dAuto").addEventListener("click", () => {
      const q = [{ f: dForm, path: [] }];
      const seen = new Set([dForm]);
      let sol = null;
      while (q.length) {
        const { f, path } = q.shift();
        if (!dHasVar(f)) { sol = path; break; }
        if (path.length >= 18) continue;
        for (const m of dMoves(f)) {
          const nf = f.slice(0, m.i) + m.rhs + f.slice(m.i + m.lhs.length);
          if (nf.length > 28 || seen.has(nf)) continue;
          seen.add(nf);
          q.push({ f: nf, path: [...path, m] });
        }
      }
      if (sol) sol.forEach(m => {
        dForm = dForm.slice(0, m.i) + m.rhs + dForm.slice(m.i + m.lhs.length);
        dHistory.push(dForm);
      });
      dRender();
    });
    dRender();
  }

  /* ---------- 4. 文法工坊 ---------- */
  const PRESETS = {
    anbn: {
      name: "L = $\\{a^{n}b^{n}\\mid n\\geqslant1\\}$",
      grammar: "S → aSb | ab",
      note: "左右同时长一层；ab 收口。",
      test(s) {
        if (!/^a+b+$/.test(s)) return [false, "形状不对：应该是若干个 a，后面跟若干个 b。"];
        const a = (s.match(/a/g) || []).length, b = (s.match(/b/g) || []).length;
        return a === b ? [true, `a、b 各 ${a} 个，接受。`] : [false, `a 有 ${a} 个、b 有 ${b} 个，不相等。`];
      },
      sample(n) { return "a".repeat(n) + "b".repeat(n); }
    },
    pal: {
      name: "L = $\\{ww^{R}\\mid w\\in\\{a,b\\}^{+}\\}$",
      grammar: "S → aa | bb | aSa | bSb",
      note: "外壳相同、往里套；w 至少一个字符，所以最短是 2。",
      test(s) {
        if (!/^[ab]+$/.test(s)) return [false, "只含 a、b。"];
        if (s.length < 2 || s.length % 2) return [false, "长度必须是正偶数。"];
        return s === Array.from(s).reverse().join("") ? [true, "正读反读一样，接受。"] : [false, "不是回文。"];
      },
      sample(n) { const w = n <= 1 ? "a" : n === 2 ? "ab" : "aab"; return w + Array.from(w).reverse().join(""); }
    },
    anbncn: {
      name: "L = $\\{a^{n}b^{n}c^{n}\\mid n\\geqslant1\\}$",
      grammar: "S → aBc | aSBc\ncB → Bc\naB → ab\nbB → bb",
      note: "带上下文的搬运工：B 一路左移，到 a 或 b 前面才变成 b。",
      test(s) {
        if (!/^a+b+c+$/.test(s)) return [false, "形状不对：应该是 a…b…c…。"];
        const a = (s.match(/a/g) || []).length, b = (s.match(/b/g) || []).length, c = (s.match(/c/g) || []).length;
        return (a === b && b === c) ? [true, `a、b、c 各 ${a} 个，接受。`] : [false, `a=${a}, b=${b}, c=${c}，不相等。`];
      },
      sample(n) { return "a".repeat(n) + "b".repeat(n) + "c".repeat(n); }
    },
    dec: {
      name: "L = 全部十进制整数",
      grammar: "N → D | DN\nD → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9",
      note: "允许前导 0；长度不限。",
      test(s) { return /^[0-9]+$/.test(s) ? [true, "全是数字，接受。"] : [false, "含有非数字字符。"]; },
      sample(n) { return String(1024 * Math.max(1, n)); }
    },
    a2k: {
      name: "L = $\\{a^{2^{k}}\\mid k\\geqslant1\\}$",
      grammar: "S → ACaB\nCa → aaC\nCB → DB | E\naD → Da\nAD → AC\naE → Ea\nAE → ε",
      note: "0 型文法：光标 C 从左走到右，一趟把 a 的个数翻倍；D 再走回来，如此循环。",
      test(s) {
        if (!/^a+$/.test(s)) return [false, "只含 a。"];
        const n = s.length;
        if (n < 2 || (n & (n - 1)) !== 0) return [false, `长度 ${n} 不是 2 的幂。`];
        return [true, `长度 ${n} = 2^${Math.log2(n)}，接受。`];
      },
      sample(n) { return "a".repeat(2 ** Math.max(1, Math.min(4, n))); }
    }
  };
  let curPreset = "anbn";
  function renderPreset() {
    const p = PRESETS[curPreset];
    if (!p) return;
    const name = $("#presetName");
    name.innerHTML = p.name;
    renderMath(name);
    $("#presetGrammar").innerHTML = p.grammar.split("\n").map(line => `<span class="prod">${esc(line)}</span>`).join("");
    $("#presetNote").textContent = p.note;
    $("#memberInput").value = p.sample(2);
    $("#memberOut").textContent = "";
    $("#memberOut").className = "test-result";
  }
  if ($("#presetName")) {
    $$("[data-preset]").forEach(b => b.addEventListener("click", () => {
      $$("[data-preset]").forEach(x => x.classList.toggle("on", x === b));
      curPreset = b.dataset.preset;
      renderPreset();
    }));
    $("#memberTest").addEventListener("click", () => {
      const p = PRESETS[curPreset];
      const s = $("#memberInput").value.trim();
      const [ok, msg] = p.test(s);
      const out = $("#memberOut");
      out.textContent = (ok ? "✓ 接受：" : "✗ 拒绝：") + msg;
      out.className = "test-result " + (ok ? "ok" : "no");
    });
    $("#sampleBtn").addEventListener("click", () => {
      const n = 1 + Math.floor(Math.random() * 3);
      $("#memberInput").value = PRESETS[curPreset].sample(n);
      $("#memberOut").textContent = "已生成一个合法例子，点「判定」验证。";
      $("#memberOut").className = "test-result";
    });
    renderPreset();
  }

  /* ---------- 5. 乔姆斯基分类器 ---------- */
  function classify(alpha, beta) {
    const A = Array.from(alpha), B = Array.from(beta);
    if (!A.length) return { type: "无效", why: "左部不能为空。" };
    if (!A.some(isVar)) return { type: "无效", why: "左部全是终结符，没有可替换的变元。" };
    if (A.length === 1 && isVar(A[0])) {
      if (B.length === 0) return { type: "3 型", why: "A→ε；课件把 ε 也算作 a 的取值，所以属 3 型。" };
      if (B.length === 1 && !isVar(B[0])) return { type: "3 型", why: "A→a：右边一个终结符。" };
      if (B.length === 2 && !isVar(B[0]) && isVar(B[1])) return { type: "3 型", why: "A→aB：右边「一个终结符 + 一个变元」。" };
      return { type: "2 型", why: "左部是单个变元，但右边不是 a 或 aB（例如 A→Ba 或 A→aSb）。" };
    }
    if (B.length >= A.length) return { type: "1 型", why: "左部含变元，且推导不缩短（|β| ≥ |α|）；课件也写作 αAβ→αγβ。" };
    return { type: "0 型", why: "左部含变元，但推导会缩短，超出 1 型的「不缩短」范围。" };
  }
  function runClassify() {
    const a = $("#cLhs").value.trim(), b = $("#cRhs").value.trim();
    const r = classify(a, b);
    const out = $("#cOut");
    out.innerHTML = `<span class="big">${r.type}</span><span class="why">${esc(r.why)}</span>`;
  }
  if ($("#cCheck")) {
    $("#cCheck").addEventListener("click", runClassify);
    $$("[data-class]").forEach(b => b.addEventListener("click", () => {
      const [a, c] = b.dataset.class.split("|");
      $("#cLhs").value = a;
      $("#cRhs").value = c;
      $$("[data-class]").forEach(x => x.classList.toggle("on", x === b));
      runClassify();
    }));
    runClassify();
  }

  /* ---------- 6. G vs G′ ---------- */
  const PG = [["S", "0A1"], ["S", "1A0"], ["0A1", "0a1"], ["1A0", "1b0"]];
  const PGp = [["S", "0A1"], ["S", "1A0"], ["A", "a"], ["A", "b"]];
  const VARS = ["S", "A", "B"];
  function enumerate(P, maxLen, maxSteps) {
    const results = new Map();
    const seen = new Set(["S"]);
    const q = [{ f: "S", path: ["S"], steps: 0 }];
    while (q.length) {
      const { f, path, steps } = q.shift();
      if (!Array.from(f).some(c => VARS.includes(c))) {
        if (!results.has(f)) results.set(f, path);
        continue;
      }
      if (steps >= maxSteps) continue;
      for (const [lhs, rhs] of P) {
        let i = f.indexOf(lhs);
        while (i >= 0) {
          const nf = f.slice(0, i) + rhs + f.slice(i + lhs.length);
          if (nf.length <= maxLen && !seen.has(nf)) {
            seen.add(nf);
            q.push({ f: nf, path: [...path, nf], steps: steps + 1 });
          }
          i = f.indexOf(lhs, i + 1);
        }
      }
    }
    return results;
  }
  function renderCmp() {
    const g = enumerate(PG, 3, 6), gp = enumerate(PGp, 3, 6);
    const fmt = (m, extra) => {
      const keys = Array.from(m.keys()).sort();
      if (!keys.length) return '<span class="small muted">（无）</span>';
      return keys.map(s => `<span class="tok${extra && extra.has(s) ? " extra" : ""}" title="${esc(m.get(s).join(" ⇒ "))}">${esc(s)}</span>`).join("");
    };
    const inG = new Set(g.keys());
    $("#cmpG").innerHTML = `<div class="cmp-set">${fmt(g)}</div><div class="cmp-note">共 ${g.size} 个</div>`;
    $("#cmpGp").innerHTML = `<div class="cmp-set">${fmt(gp, inG)}</div><div class="cmp-note">共 ${gp.size} 个；高亮的是 G 没有的</div>`;
  }
  if ($("#cmpRun")) {
    $("#cmpRun").addEventListener("click", renderCmp);
    $("#cmpReset").addEventListener("click", () => {
      $("#cmpG").innerHTML = "";
      $("#cmpGp").innerHTML = "";
    });
  }
})();
