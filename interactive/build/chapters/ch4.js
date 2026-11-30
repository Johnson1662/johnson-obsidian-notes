/* ============================================================
   Chapter 4 · 上下文无关语言 · 交互
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const motionOK = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ============================================================
     事实账本（page 在前，deck 在后）
     ============================================================ */
  window.SOURCES = {
    cfgDef: { page: 18, deck: "第 4 章 Part 1", title: "CFG 的四元组", quote: `A context-free grammar (CFG) is a 4-tuple (V, Σ, R, S), where
1 V is a finite set called the variables,
2 Σ is a finite set, disjoint from V, called the terminals,
3 R is the finite set of rules, with each rule being a variable and a string of variables and terminals, and
4 S ∈ V is the start variable.`, zh: `CFG 是四元组 (V, Σ, R, S)：变元集、终结符集、规则集、起始变元；每条规则左部是一个变元。` },
    g1: { page: 6, deck: "第 4 章 Part 1", title: "例：文法 G1", quote: `例 (context-free grammar: G1)
A → 0A1
A → B
B → #`, zh: `G1 的三条规则：A→0A1、A→B、B→#；A 是起始变元。` },
    g1deriv: { page: 7, deck: "第 4 章 Part 1", title: "G1 的推导", quote: `G1 generates the string 000#111
Derivation 推导
The sequence of substitutions to obtain a string is called a derivation
A ⇒ 0A1 ⇒ 00A11 ⇒ 000A111 ⇒ 000B111 ⇒ 000#111`, zh: `不断替换得到串的过程叫推导；G1 用五步推出 000#111。` },
    parseTree: { page: 9, deck: "第 4 章 Part 1", title: "语法分析树", quote: `Derivation 推导
A ⇒ 0A1 ⇒ 00A11 ⇒ 000A111 ⇒ 000B111 ⇒ 000#111
parse tree 语法分析树`, zh: `把推导画成树：内部结点是变元替换，叶子从左到右读出最终串。` },
    g1lang: { page: 13, deck: "第 4 章 Part 1", title: "G1 的语言", quote: `language of the grammar 文法的语言
L(G1): the language of grammar G1
What is L(G1)? {0^n # 1^n | n ≥ 0}`, zh: `G1 生成 n 个 0、一个 #、n 个 1，n 可以取 0。` },
    g3: { page: 30, deck: "第 4 章 Part 1", title: "例：文法 G3", quote: `例 (context-free grammar: G3)
G3 = ({S}, {a, b}, R, S)
S → aSb | SS | ε`, zh: `G3 用 aSb 配平、用 SS 拼接，生成「a 与 b 个数相等」的串。` },
    g4: { page: 31, deck: "第 4 章 Part 1", title: "例：文法 G4", quote: `例 (context-free grammar: G4)
V = {<EXPR>, <TERM>, <FACTOR>}
Σ = {a, +, ×, (, )}
<EXPR> → <EXPR>+<TERM> | <TERM>
<TERM> → <TERM>×<FACTOR> | <FACTOR>
<FACTOR> → (<EXPR>) | a`, zh: `G4 把表达式分成 EXPR / TERM / FACTOR 三层，优先级写进结构。` },
    designUnion: { page: 35, deck: "第 4 章 Part 1", title: "设计套路 1：并集", quote: `Designing Context-Free Grammars
1 Many CFLs are the union of simpler CFLs
例
{0^n 1^n | n ≥ 0} ∪ {1^n 0^n | n ≥ 0}
{0^n 1^n | n ≥ 0}: S1 → 0S1 1 | ε
{1^n 0^n | n ≥ 0}: S2 → 1S2 0 | ε`, zh: `并集语言：新起点 S→S1|S2，各块用各自的起始变元。` },
    dfaToCfg: { page: 38, deck: "第 4 章 Part 1", title: "设计套路 2：DFA 转 CFG", quote: `Convert any DFA into an equivalent CFG as follows
Make a variable Ri for each state qi of the DFA
Add the rule Ri → aRj to the CFG if δ(qi, a) = qj is a transition in the DFA
Add the rule Ri → ε if qi is an accept state of the DFA
Make R0 the start variable of the grammar, where q0 is the start state of the machine`, zh: `状态做变元，转移做规则，接受态补 ε，起始状态做起始变元。` },
    ambiguity: { page: 43, deck: "第 4 章 Part 1", title: "二义性：同一串多种生成方式", quote: `Sometimes a grammar can generate the same string in several different ways
Such a string will have several different parse trees and thus several different meanings
If a grammar generates the same string in several different ways, we say that the string is derived ambiguously in that grammar
If a grammar generates some string ambiguously, we say that the grammar is ambiguous`, zh: `同一个串有多棵语法树，就有多种意思；这样的串在该文法中二义。` },
    g5: { page: 44, deck: "第 4 章 Part 1", title: "例：文法 G5", quote: `例 (Grammar G5)
<EXPR> → <EXPR>+<EXPR> | <EXPR>×<EXPR> | (<EXPR>) | a`, zh: `G5 让 + 和 × 平起平坐，没有分层，所以结合顺序不唯一。` },
    g5amb: { page: 46, deck: "第 4 章 Part 1", title: "G5 对 a+a×a 二义", quote: `This grammar generates the string a+a×a ambiguously
The two parse trees for the string a+a×a in grammar G5`, zh: `G5 给 a+a×a 两棵不同的语法树：+ 在顶层，或 × 在顶层。` },
    g4unamb: { page: 48, deck: "第 4 章 Part 1", title: "G4 无二义，G5 二义", quote: `Grammar G4 generates exactly the same language, but every generated string has a unique parse tree.
G4 is unambiguous.
G5 is ambiguous.`, zh: `G4 与 G5 生成同一个语言，但 G4 每个串只有一棵树，因此 G4 无二义。` },
    leftmost: { page: 53, deck: "第 4 章 Part 1", title: "最左推导", quote: `定义 (leftmost derivation (最左推导))
A derivation of a string w in a grammar G is a leftmost derivation if at every step the leftmost remaining variable is the one replaced.`, zh: `最左推导：每一步都替换当前串中最左边的变元。` },
    ambiguityDef: { page: 54, deck: "第 4 章 Part 1", title: "二义性的定义", quote: `定义 (ambiguity (二义性))
A string w is derived ambiguously in context-free grammar G if it has two or more different leftmost derivations.
Grammar G is ambiguous if it generates some string ambiguously.`, zh: `串 w 有两条或更多不同的最左推导，就叫二义；文法生成这样的串，就叫二义文法。` },
    inherently: { page: 55, deck: "第 4 章 Part 1", title: "固有二义语言", quote: `Some context-free languages can be generated only by ambiguous grammars. Such languages are called inherently ambiguous (固有二义性). e.g., {a^i b^j c^k | i = j or j = k}`, zh: `只能由二义文法生成的 CFL 叫固有二义语言；例子是 i=j 或 j=k 的 a^i b^j c^k。` },
    cnfDef: { page: 56, deck: "第 4 章 Part 1", title: "乔姆斯基范式", quote: `定义 (Chomsky Normal Form (乔姆斯基范式))
A context-free grammar is in Chomsky normal form if every rule is of the form
A → BC
B → a
where a is any terminal and A, B, and C are any variables,
except that B and C may not be the start variable.
permit the rule S → ε, where S is the start variable.`, zh: `CNF 只允许 A→BC（两个变元）或 A→a（一个终结符），外加起始变元的 S→ε。` },
    cnfThm: { page: 57, deck: "第 4 章 Part 1", title: "CNF 定理", quote: `定理
Any context-free language is generated by a context-free grammar in Chomsky normal form.`, zh: `任何上下文无关语言都能由某个 CNF 文法生成。` },
    cnfSteps: { page: 62, deck: "第 4 章 Part 1", title: "CNF 转换四步", quote: `Proof idea:
Rules that violate the conditions are replaced with equivalent ones that are satisfactory
1 add a new start variable
2 eliminate all ε-rules of the form A → ε
3 eliminate all unit rules of the form A → B
4 convert the remaining rules into the proper form`, zh: `四步：加新起点、消 ε 规则、消单位规则、把剩余规则拆成规范形状。` },
    cnfG6: { page: 79, deck: "第 4 章 Part 1", title: "例：G6 的原始规则", quote: `Let G6 be the following CFG and convert it to Chomsky normal form by using the conversion procedure just given.
1 The original CFG G6 is shown on the left.
S → ASA | aB
A → B | S
B → b | ε`, zh: `G6 的原始规则含长规则、单位规则和 ε 规则，正好用来演示四步转换。` },
    cnfG6final: { page: 87, deck: "第 4 章 Part 1", title: "G6 的 CNF 结果", quote: `4 Convert the remaining rules into the proper form by adding additional variables and rules. The final grammar in Chomsky normal form is equivalent to G6.
S0 → AA1 | UB | a | SA | AS
S → AA1 | UB | a | SA | AS
A → b | AA1 | UB | a | SA | AS
A1 → SA
U → a
B → b`, zh: `最终每条规则都是两个变元或一个终结符；A1、U 是拆长规则时新加的变元。` },
    pdaIntro: { page: 12, deck: "第 4 章 Part 2", title: "PDA：NFA 加一个栈", quote: `PDA can write symbols on the stack and read them back later.
Writing a symbol “pushes down” all the other symbols on the stack.
all access to the stack may be done only at the top: “last in, first out”
pushing: writing a symbol on the top of the stack
popping: removing a symbol on the top of the stack
A stack can hold an unlimited amount of information.
the language {0^n 1^n | n ≥ 0}
a DFA/NFA is unable to recognize it.
A PDA is able to recognize it.`, zh: `栈只能在顶部压入/弹出，后进先出，但可以无限长；靠它 PDA 能认 0^n1^n。` },
    pdaDef: { page: 19, deck: "第 4 章 Part 2", title: "PDA 的六元组", quote: `定义 (PDA (下推自动机))
A pushdown automaton (PDA) is a 6-tuple (Q, Σ, Γ, δ, q0, F), where
1 Q is a finite set of states,
2 Σ is a finite set called the input alphabet,
3 Γ is a finite set called the stack alphabet,
4 δ : Q × Σε × Γε → P(Q × Γε) is the transition function,
5 q0 ∈ Q is the start state, and
6 F ⊆ Q is the set of accept states.`, zh: `PDA = 状态集、输入字母表、栈字母表、转移函数、起始状态、接受状态集。` },
    pdaCompute: { page: 22, deck: "第 4 章 Part 2", title: "PDA 何时接受", quote: `A PDA M = (Q, Σ, Γ, δ, q0, F) computes as follows.
It accepts input w if w can be written as w = a1 a2 · · · am, where ai ∈ Σε and
sequences of states r0, r1, . . . , rm ∈ Q and strings s0, s1, . . . , sm ∈ Γ* exist that satisfy the following three conditions.
1 r0 = q0 and s0 = ε
2 For i = 0, . . . , m − 1, we have (ri+1, b) ∈ δ(ri, ai+1, a), where si = at and si+1 = bt
3 rm ∈ F`, zh: `存在一条计算路径：从 q0、空栈出发，每步只动栈顶，最后停在接受态。` },
    pdaM1: { page: 30, deck: "第 4 章 Part 2", title: "M1 的状态图", quote: `例 (PDA M1 recognizes the language {0^n 1^n | n ≥ 0})
Q = {q1, q2, q3, q4}
Σ = {0, 1} Γ = {0, $} F = {q1, q4}
State diagram for the PDA M1`, zh: `M1 用 q1→q2 压 $，q2 读 0 压 0，q2/q3 读 1 弹 0，最后弹 $ 进 q4。` },
    pdaM1table: { page: 28, deck: "第 4 章 Part 2", title: "M1 的转移表", quote: `Let M1 be (Q, Σ, Γ, δ, q1, F), where
Q = {q1, q2, q3, q4}
Σ = {0, 1}
Γ = {0, $}
F = {q1, q4}, and
δ is given by the following table, wherein blank entries signify ∅`, zh: `M1 的转移表：q1 用 ε 压 $；q2 读 0 压 0、读 1 弹 0；q3 读 1 弹 0、用 ε 弹 $。` },
    pdaM2: { page: 32, deck: "第 4 章 Part 2", title: "M2：i=j 或 i=k", quote: `例 (PDA M2)
A pushdown automaton that recognizes the language
{a^i b^j c^k | i, j, k ≥ 0 and i = j or i = k}`, zh: `M2 在分岔处猜「用 i=j 还是 i=k」，体现 PDA 的非确定性。` },
    pdaM3: { page: 34, deck: "第 4 章 Part 2", title: "M3：回文 ww^R", quote: `例 (PDA M3)
A pushdown automaton that recognizes the language
{ww^R | w ∈ {0, 1}*}`, zh: `M3 把前半段压栈，猜中点后逐个弹出，与后半段比对。` },
    pdaEquiv: { page: 36, deck: "第 4 章 Part 2", title: "CFG 与 PDA 等价", quote: `Equivalence With Context-Free Grammars
定理
A language is context free if and only if some pushdown automaton recognizes it.`, zh: `一个语言是上下文无关的，当且仅当某个 PDA 识别它。` },
    regularSubset: { page: 39, deck: "第 4 章 Part 2", title: "正则语言是 CFL", quote: `Equivalence With Context-Free Grammars
推论
Every regular language is context free.`, zh: `每个正则语言都是上下文无关语言：DFA 是 PDA 的特例。` },
    cflPump: { page: 42, deck: "第 4 章 Part 2", title: "CFL 泵引理", quote: `定理 (Pumping lemma for context-free languages 泵引理)
If A is a context-free language, then there is a number p (the pumping length) where, if s is any string in A of length at least p, then s may be divided into five pieces, s = uvxyz, satisfying the conditions:
1 for each i ≥ 0, uv^i xy^i z ∈ A
2 |vy| > 0, and
3 |vxy| ≤ p.`, zh: `CFL 泵引理：长串切成五段 uvxyz，同时复制 v、y 任意次仍在 A；|vy|>0 且 |vxy|≤p。` }
  };

  /* ============================================================
     1. G1 推导台
     ============================================================ */
  (function derivLab() {
    const formEl = $("#derivForm");
    if (!formEl) return;
    const choicesEl = $("#derivChoices");
    const chainEl = $("#derivChain");
    const statusEl = $("#derivStatus");
    const goalEl = $("#derivGoal");
    const VARS = new Set(["A", "B"]);
    let forms = ["A"];
    let timers = [];

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function current() { return forms[forms.length - 1]; }
    function leftmostVar() {
      for (const ch of current()) if (VARS.has(ch)) return ch;
      return null;
    }
    function replaceLeftmost(s, lhs, rhs) {
      const i = s.indexOf(lhs);
      return i < 0 ? s : s.slice(0, i) + rhs + s.slice(i + 1);
    }

    function render() {
      const s = current();
      const lv = leftmostVar();
      let html = "";
      let marked = false;
      for (const ch of s) {
        if (VARS.has(ch)) {
          const live = !marked && ch === lv;
          if (live) marked = true;
          html += `<span class="v${live ? " live" : ""}">${esc(ch)}</span>`;
        } else {
          html += `<span class="${lv ? "" : "done"}">${esc(ch)}</span>`;
        }
      }
      formEl.innerHTML = html;

      if (lv) {
        const opts = lv === "A" ? [["A", "0A1"], ["A", "B"]] : [["B", "#"]];
        choicesEl.innerHTML = opts
          .map(([l, r]) => `<button class="prod-btn" data-l="${l}" data-r="${esc(r)}"><b>${l}</b> → ${esc(r)}</button>`)
          .join("");
      } else {
        choicesEl.innerHTML = `<span class="small muted">没有变元可替换了。</span>`;
      }

      chainEl.innerHTML = forms
        .map((f, i) => `<span class="step${i === forms.length - 1 ? " last" : ""}">${esc(f)}</span>`)
        .join(`<span class="arr">⇒</span>`);

      if (current() === "000#111") {
        goalEl.innerHTML = `<span class="goal-badge">✓ 到达 000#111</span>`;
        statusEl.innerHTML = `✓ 推导完成：<b>000#111</b> ∈ L(G1)。`;
      } else if (!lv) {
        goalEl.innerHTML = `<span class="goal-badge" style="border-color:var(--muted);color:var(--muted);background:var(--paper-2)">最终串 ${esc(current())}</span>`;
        statusEl.innerHTML = current() === "#"
          ? `这是 n=0 的串：<b>#</b> ∈ L(G1)，但不是目标 000#111。`
          : `推导停在 ${esc(current())}：没有变元，也没有到达目标。`;
      } else {
        goalEl.innerHTML = "";
        statusEl.innerHTML = `当前最左变元：<b>${lv}</b>。点一条规则替换它。`;
      }
    }

    choicesEl.addEventListener("click", e => {
      const b = e.target.closest(".prod-btn");
      if (!b) return;
      clearTimers();
      forms.push(replaceLeftmost(current(), b.dataset.l, b.dataset.r));
      render();
    });

    $("#derivUndo").addEventListener("click", () => {
      clearTimers();
      if (forms.length > 1) forms.pop();
      render();
    });
    $("#derivReset").addEventListener("click", () => {
      clearTimers();
      forms = ["A"];
      render();
    });

    const DEMO = [["A", "0A1"], ["A", "0A1"], ["A", "0A1"], ["A", "B"], ["B", "#"]];
    $("#derivDemo").addEventListener("click", () => {
      clearTimers();
      forms = ["A"];
      render();
      let k = 0;
      const tick = () => {
        if (k >= DEMO.length) return;
        const [l, r] = DEMO[k++];
        if (leftmostVar() !== l) { forms = ["A"]; k = 0; render(); return; }
        forms.push(replaceLeftmost(current(), l, r));
        render();
        timers.push(setTimeout(tick, motionOK() ? 620 : 0));
      };
      timers.push(setTimeout(tick, 280));
    });

    render();
  })();

  /* ============================================================
     2. 语法树切换
     ============================================================ */
  (function treeLab() {
    const sw = $("#treeSwitch");
    if (!sw) return;
    const verdict = $("#treeVerdict");
    const notes = {
      plus: ["G5 · 先加", "根是 +：先算右边的 a×a，再与左边的 a 相加，读作 a+(a×a)。这是 G5 的两棵树之一。", "bad"],
      times: ["G5 · 先乘", "根是 ×：先算左边的 a+a，再乘以右边的 a，读作 (a+a)×a。这是 G5 的另一棵树。", "bad"],
      g4: ["G4 · 唯一", "只有这一棵：× 比 + 先结合，结构被分层写死。G4 对每个串都无二义。", "good"]
    };
    function show(key) {
      $$("#treeSwitch .chip").forEach(b => b.classList.toggle("on", b.dataset.tree === key));
      $$("[data-tree-group]").forEach(g => { g.style.display = g.dataset.treeGroup === key ? "" : "none"; });
      const n = notes[key];
      verdict.className = "tree-verdict " + n[2];
      verdict.innerHTML = `<b>${n[0]}</b>：${n[1]}`;
    }
    sw.addEventListener("click", e => {
      const b = e.target.closest("[data-tree]");
      if (b) show(b.dataset.tree);
    });
    show("plus");
  })();

  /* ============================================================
     3. CNF 四步转换
     ============================================================ */
  (function cnfLab() {
    const grammarEl = $("#cnfGrammar");
    if (!grammarEl) return;
    const stages = [
      {
        label: "0 / 4", title: "原始 G6：三种违规规则混在一起",
        note: "先看原样：长规则、单位规则、ε 规则都在。",
        rules: [
          ["S", ["ASA", "aB"]],
          ["A", ["B", "S"]],
          ["B", ["b", "ε"]]
        ]
      },
      {
        label: "1 / 4", title: "① 加新起始变元 S0",
        note: "加 S0 → S，保证起始变元不再出现在任何规则右部。",
        rules: [
          ["S0", ["S"]],
          ["S", ["ASA", "aB"]],
          ["A", ["B", "S"]],
          ["B", ["b", "ε"]]
        ]
      },
      {
        label: "2 / 4", title: "② 消 ε 规则",
        note: "删 B→ε；右部每出现一次 B 就补一份「删掉 B」的版本。S→aB 因此多出 S→a；S→ASA 删 A 后多出 SA、AS、S。",
        rules: [
          ["S0", ["S"]],
          ["S", ["ASA", "aB", "a", "SA", "AS", "S"]],
          ["A", ["B", "S"]],
          ["B", ["b"]]
        ]
      },
      {
        label: "3 / 4", title: "③ 消单位规则",
        note: "删 A→B、A→S、S→S、S0→S：被指向的规则全部继承过来，S0 也获得 S 的全部非单位规则。",
        rules: [
          ["S0", ["ASA", "aB", "a", "SA", "AS"]],
          ["S", ["ASA", "aB", "a", "SA", "AS"]],
          ["A", ["b", "ASA", "aB", "a", "SA", "AS"]],
          ["B", ["b"]]
        ]
      },
      {
        label: "4 / 4", title: "④ 拆长规则、替换终结符",
        note: "ASA 拆成 A A1、A1→SA；aB 变成 UB、U→a。每条规则现在都是两个变元或一个终结符。",
        rules: [
          ["S0", ["AA1", "UB", "a", "SA", "AS"]],
          ["S", ["AA1", "UB", "a", "SA", "AS"]],
          ["A", ["b", "AA1", "UB", "a", "SA", "AS"]],
          ["A1", ["SA"]],
          ["U", ["a"]],
          ["B", ["b"]]
        ]
      }
    ];

    const VT = "(?:S0|A1|U|A|S|B)";
    const RE_UNIT = new RegExp("^" + VT + "$");
    const RE_TWO = new RegExp("^" + VT + VT + "$");
    const VAR_HL = /(S0|AA1|A1|ASA|UB|SA|AS|A|S|B|U)/g;

    function hl(text) {
      return esc(text).replace(VAR_HL, `<span class="v">$1</span>`);
    }
    function classify(alt) {
      if (alt === "ε") return { ok: false, label: "ε 规则" };
      if (/^[a-z]$/.test(alt)) return { ok: true, label: "终结符 ✓" };
      if (RE_UNIT.test(alt)) return { ok: false, label: "单位规则" };
      if (RE_TWO.test(alt)) return { ok: true, label: "两个变元 ✓" };
      if (/[a-z]/.test(alt) && /[A-Z]/.test(alt)) return { ok: false, label: "终结符+变元" };
      return { ok: false, label: "长规则" };
    }

    let ci = 0;
    function render() {
      const st = stages[ci];
      $("#cnfStage").textContent = st.label;
      $("#cnfTitle").textContent = st.title;

      grammarEl.innerHTML = st.rules.map(([lhs, alts]) => {
        const rhs = alts.map(a => {
          const c = classify(a);
          return `<span class="${c.ok ? "" : "bad"}">${hl(a)}</span>`;
        }).join(" | ");
        return `<span class="v">${lhs}</span> → ${rhs}`;
      }).join("\n");

      let ok = 0, bad = 0;
      const chips = [];
      st.rules.forEach(([lhs, alts]) => {
        alts.forEach(a => {
          const c = classify(a);
          if (c.ok) ok++; else bad++;
          chips.push(`<span class="rule ${c.ok ? "ok" : "bad"}">${lhs} → ${esc(a)} · ${c.label}</span>`);
        });
      });
      $("#cnfRules").innerHTML = chips.join("");

      $("#cnfStatus").innerHTML = `${esc(st.note)} 合规 <b>${ok}</b> 条，违规 <b>${bad}</b> 条。`;
      $("#cnfPrev").disabled = ci === 0;
      $("#cnfNext").disabled = ci === stages.length - 1;
    }

    $("#cnfNext").addEventListener("click", () => { if (ci < stages.length - 1) { ci++; render(); } });
    $("#cnfPrev").addEventListener("click", () => { if (ci > 0) { ci--; render(); } });
    $("#cnfReset").addEventListener("click", () => { ci = 0; render(); });
    render();
  })();

  /* ============================================================
     4. M1 下推自动机模拟器
     ============================================================ */
  (function pdaLab() {
    const inputEl = $("#pdaInput");
    if (!inputEl) return;
    const F = new Set(["q1", "q4"]);
    let pda;
    let runTimer = null;

    const stackTop = () => pda.stack[pda.stack.length - 1];
    const stackText = () => pda.stack.length ? pda.stack.slice().reverse().join("") : "ε";
    const remaining = () => pda.input.slice(pda.pos) || "ε";
    const acceptNow = () => pda.pos >= pda.input.length && F.has(pda.state);

    function render() {
      const tape = $("#pdaTape");
      let cells = "";
      for (let i = 0; i < pda.input.length; i++) {
        cells += `<div class="cell${i === pda.pos ? " head" : ""}">${esc(pda.input[i])}</div>`;
      }
      cells += `<div class="cell empty${pda.pos >= pda.input.length ? " head" : ""}">␣</div>`;
      tape.innerHTML = cells;

      const st = $("#pdaStack");
      if (!pda.stack.length) {
        st.innerHTML = `<div class="item" style="opacity:.45">∅</div>`;
      } else {
        st.innerHTML = pda.stack
          .map((x, i) => `<div class="item${i === pda.stack.length - 1 ? " top" : ""}">${esc(x)}</div>`)
          .join("");
      }

      $("#pdaConfig").innerHTML = `配置： (<b>${pda.state}</b>, 剩余 <b>${esc(remaining())}</b>, 栈 <b>${esc(stackText())}</b>)　<span class="muted">栈顶在左</span>`;

      const statusEl = $("#pdaStatus");
      if (pda.status === "accept") {
        statusEl.innerHTML = `<span class="ok">接受 ✓</span> ${esc(pda.message || "")}`;
      } else if (pda.status === "reject") {
        statusEl.innerHTML = `<span class="no">拒绝 ✗</span> ${esc(pda.message || "")}`;
      } else if (pda.status === "ready") {
        statusEl.textContent = "准备：q1，栈为空。空串会在 q1 直接接受；非空串先压栈底 $。";
      } else {
        statusEl.textContent = `运行中：(${pda.state}, ${remaining()}, ${stackText()})。继续单步。`;
      }

      const logEl = $("#pdaLog");
      logEl.innerHTML = pda.log
        .map((l, i) => `<div class="cfg${i === pda.log.length - 1 ? " last" : ""}">${esc(l)}</div>`)
        .join("");
      logEl.scrollTop = logEl.scrollHeight;
    }

    function finish(status, msg) {
      pda.status = status;
      pda.message = msg;
      pda.log.push((status === "accept" ? "接受 ✓：" : "拒绝 ✗：") + msg);
      render();
    }

    function step() {
      if (runTimer) { clearTimeout(runTimer); runTimer = null; }
      if (pda.status === "accept" || pda.status === "reject") return false;
      if (acceptNow()) {
        finish("accept", pda.state === "q1" ? "空串：q1 本身就是接受态。" : `读完输入，停在接受态 ${pda.state}。`);
        return true;
      }

      let desc = null;
      if (pda.state === "q1") {
        pda.stack.push("$");
        pda.state = "q2";
        desc = "q1 --ε, ε→$--> q2：先压栈底标记 $";
      } else if (pda.state === "q2" && pda.pos < pda.input.length && pda.input[pda.pos] === "0") {
        pda.stack.push("0");
        pda.pos++;
        desc = "q2 --0, ε→0--> q2：读 0，压入 0";
      } else if (pda.state === "q2" && pda.pos < pda.input.length && pda.input[pda.pos] === "1" && stackTop() === "0") {
        pda.stack.pop();
        pda.state = "q3";
        pda.pos++;
        desc = "q2 --1, 0→ε--> q3：读 1，弹出一个 0，转入弹栈段";
      } else if (pda.state === "q3" && pda.pos < pda.input.length && pda.input[pda.pos] === "1" && stackTop() === "0") {
        pda.stack.pop();
        pda.pos++;
        desc = "q3 --1, 0→ε--> q3：继续读 1、弹 0";
      } else if (pda.state === "q3" && pda.pos >= pda.input.length && stackTop() === "$") {
        pda.stack.pop();
        pda.state = "q4";
        desc = "q3 --ε, $→ε--> q4：弹出栈底 $，收尾";
      } else {
        finish("reject", `状态 ${pda.state} 下没有可用的转移。`);
        return true;
      }

      pda.log.push(`${desc}　⇒ (${pda.state}, ${remaining()}, ${stackText()})`);
      if (pda.status === "ready") pda.status = "running";
      if (acceptNow()) finish("accept", `读完输入，停在接受态 ${pda.state}。`);
      else render();
      return true;
    }

    function reset() {
      if (runTimer) { clearTimeout(runTimer); runTimer = null; }
      const v = (inputEl.value || "").replace(/[^01]/g, "").slice(0, 12);
      inputEl.value = v;
      pda = {
        input: v, pos: 0, state: "q1", stack: [],
        status: "ready", message: "",
        log: [`初始： (q1, ${v || "ε"}, ε)`]
      };
      $$("#pdaPresets .chip").forEach(c => c.classList.toggle("on", c.dataset.pda === (v || "ε")));
      render();
    }

    function run() {
      if (runTimer) return;
      let guard = 0;
      const tick = () => {
        runTimer = null;
        if (pda.status === "accept" || pda.status === "reject" || guard++ > 80) { render(); return; }
        step();
        if (pda.status === "accept" || pda.status === "reject") { render(); return; }
        runTimer = setTimeout(tick, motionOK() ? 420 : 0);
      };
      tick();
    }

    $("#pdaStep").addEventListener("click", step);
    $("#pdaRun").addEventListener("click", run);
    $("#pdaReset").addEventListener("click", reset);
    inputEl.addEventListener("input", reset);
    $("#pdaPresets").addEventListener("click", e => {
      const b = e.target.closest("[data-pda]");
      if (!b) return;
      inputEl.value = b.dataset.pda === "ε" ? "" : b.dataset.pda;
      reset();
    });

    reset();
  })();

  /* ============================================================
     5. CFL 泵引理：五段式挑战
     ============================================================ */
  (function pumpingLab() {
    const strEl = $("#p5String");
    if (!strEl) return;
    const p5 = { p: 3, sel: [0, 2], i: 2 };

    const resetSel = () => { p5.sel = [0, p5.p - 1]; };
    const segOf = (idx) => idx < p5.p ? "a 段" : idx < 2 * p5.p ? "b 段" : "c 段";

    function render() {
      const p = p5.p;
      const s = "a".repeat(p) + "b".repeat(p) + "c".repeat(p);
      const sel = p5.sel.slice().sort((a, b) => a - b);
      const valid = sel.length === 2 && (sel[1] - sel[0]) < p;
      const min = sel.length ? sel[0] : -1;
      const max = sel.length === 2 ? sel[1] : -1;
      const winStart = min >= 0 ? min : -1;
      const winEnd = min >= 0 ? min + p - 1 : -1;

      strEl.innerHTML = Array.from(s).map((ch, idx) => {
        const cls = ["pump5-token"];
        if (valid && idx === min) cls.push("v");
        if (valid && idx === max) cls.push("y");
        if (sel.length === 1 && idx === sel[0]) cls.push("v");
        if (valid && idx >= winStart && idx <= winEnd) cls.push("win");
        return `<button type="button" class="${cls.join(" ")}" data-pos="${idx}" aria-pressed="${sel.includes(idx)}" aria-label="位置 ${idx + 1}，字符 ${ch}">${ch}</button>`;
      }).join("");

      const winEl = $("#p5Window");
      if (sel.length < 2) {
        winEl.innerHTML = sel.length === 0
          ? `点两个字符当 <b>v</b> 和 <b>y</b>；两者必须装进长度 p=${p} 的窗口。`
          : `已选 <b>v</b>（位置 ${sel[0] + 1}）；再点一个 <b>y</b>，与 v 相距小于 p=${p}。`;
      } else if (!valid) {
        winEl.innerHTML = `<b style="color:var(--bad)">选不了</b>：两个位置相距 ${max - min}，超过窗口长度 p=${p}。换一个更近的 y。`;
      } else {
        winEl.innerHTML = `<b>v</b> = 第 ${min + 1} 个（${s[min]}），<b>y</b> = 第 ${max + 1} 个（${s[max]}）；窗口 vxy = 第 ${winStart + 1}–${winEnd + 1} 个，共 ${p} 个字符，满足 |vxy| = ${p} ≤ p。`;
      }

      const countsEl = $("#p5Counts");
      const verdictEl = $("#p5Verdict");
      if (!valid) {
        countsEl.innerHTML = "";
        verdictEl.className = "pump5-verdict";
        verdictEl.textContent = sel.length < 2 ? "选满 v 和 y 后，这里显示泵一次的结果。" : "窗口不合法，泵引理的前提不满足。";
        return;
      }

      const u = s.slice(0, min);
      const v = s[min];
      const x = s.slice(min + 1, max);
      const y = s[max];
      const z = s.slice(max + 1);
      const out = u + v.repeat(p5.i) + x + y.repeat(p5.i) + z;
      const ca = (out.match(/a/g) || []).length;
      const cb = (out.match(/b/g) || []).length;
      const cc = (out.match(/c/g) || []).length;

      countsEl.innerHTML = [
        `<span class="cnt">a × <b>${ca}</b></span>`,
        `<span class="cnt">b × <b>${cb}</b></span>`,
        `<span class="cnt">c × <b>${cc}</b></span>`,
        `<span class="cnt">|vy| = <b>2</b></span>`,
        `<span class="cnt">|vxy| = <b>${p}</b></span>`
      ].join("");

      const same = segOf(min) === segOf(max);
      const why = same
        ? `v 和 y 都在${segOf(min)}，这一段变了 2，另外两段仍是 p。`
        : `v 和 y 分在${segOf(min)}与${segOf(max)}，两段各变 1，第三段仍是 p。`;
      const action = p5.i === 0 ? "删掉 v、y 后" : "同时复制 v、y 后";
      verdictEl.className = "pump5-verdict no";
      verdictEl.innerHTML = `${out ? esc(out) : "ε"}<span class="why">a=${ca}, b=${cb}, c=${cc} → 不在 A。${action}${why}</span>`;
    }

    $("#p5P").addEventListener("input", e => {
      p5.p = parseInt(e.target.value, 10) || 3;
      $("#p5POut").textContent = String(p5.p);
      resetSel();
      render();
    });

    $$("[data-i5]").forEach(btn => btn.addEventListener("click", () => {
      p5.i = parseInt(btn.dataset.i5, 10);
      $$("[data-i5]").forEach(b => b.classList.toggle("btn-primary", b === btn));
      render();
    }));

    $("#p5Clear").addEventListener("click", () => { p5.sel = []; render(); });

    strEl.addEventListener("click", e => {
      const b = e.target.closest("[data-pos]");
      if (!b) return;
      const pos = parseInt(b.dataset.pos, 10);
      let sel = p5.sel.slice();
      if (sel.includes(pos)) {
        sel = sel.filter(x => x !== pos);
      } else if (sel.length < 2) {
        if (sel.length === 1 && Math.abs(pos - sel[0]) >= p5.p) {
          $("#p5Window").innerHTML = `<b style="color:var(--bad)">选不了</b>：位置 ${sel[0] + 1} 与 ${pos + 1} 相距 ${Math.abs(pos - sel[0])}，超过窗口长度 p=${p5.p}。`;
          return;
        }
        sel.push(pos);
      } else {
        sel = [pos];
      }
      p5.sel = sel.sort((a, b) => a - b);
      render();
    });

    $("#p5POut").textContent = String(p5.p);
    render();
  })();
})();
