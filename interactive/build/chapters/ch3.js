/* ============================================================
   Chapter 3 · 正则语言 · 交互
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const renderMath = el => { if (el && window.flaRenderMath) window.flaRenderMath(el); };
  const motionOK = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ============================================================
     事实账本
     ============================================================ */
  window.SOURCES = {
    dfaDef: { page: 21, deck: "第 3 章 Part 1", title: "DFA 的五元组", quote: `A deterministic finite automaton (DFA) is a 5-tuple (Q, Σ, δ, q0, F), where
1 Q is a finite set called the states,
2 Σ is a finite set called the alphabet,
3 δ : Q × Σ → Q is the transition function,
4 q0 ∈ Q is the start state, and
5 F ⊆ Q is the set of accept states.`, zh: `DFA = 状态集 Q、字母表 Σ、转移函数 δ、开始状态 q0、接受状态集 F。` },
    m1: { page: 10, deck: "第 3 章 Part 1", title: "例：有限自动机 M1", quote: `例 (A finite automaton M1)
三个状态：q1, q2, q3
开始状态：q1
接受状态：q2
转移：q1 --0--> q1, q1 --1--> q2, q2 --0--> q3, q2 --1--> q2, q3 --0,1--> q2`, zh: `M1 三个状态，q1 开始，q2 双圈接受；q3 读 0 或 1 都回 q2。` },
    m1def: { page: 32, deck: "第 3 章 Part 1", title: "M1 的转移函数", quote: `M1 = (Q, Σ, δ, q1, F), where
Q = {q1, q2, q3}
Σ = {0, 1}
δ(q1, 0) = q1, δ(q1, 1) = q2,
δ(q2, 0) = q3, δ(q2, 1) = q2,
δ(q3, 0) = q2, δ(q3, 1) = q2
q1 is the start state, and F = {q2}`, zh: `M1 的完整五元组：Q={q1,q2,q3}，Σ={0,1}，开始 q1，接受 {q2}。` },
    m1trace: { page: 18, deck: "第 3 章 Part 1", title: "把 1101 喂给 M1", quote: `Feed the input string 1101 to the machine M1
1 Start in state q1
2 Read 1, follow transition from q1 to q2
3 Read 1, follow transition from q2 to q2
4 Read 0, follow transition from q2 to q3
5 Read 1, follow transition from q3 to q2
6 Accept because M1 is in an accept state q2 at the end of the input`, zh: `1101 的轨迹：q1→q2→q2→q3→q2，最后停在接受态 q2。` },
    dfaLang: { page: 34, deck: "第 3 章 Part 1", title: "机器识别的语言", quote: `If A is the set of all strings that machine M accepts, we say that A is the language of machine M and write L(M) = A.
We say that M recognizes A.
A machine may accept several strings, but it always recognizes only one language.`, zh: `L(M) 是 M 接受的全部串；一台机器可以接受很多串，但只识别一个语言。` },
    m1lang: { page: 39, deck: "第 3 章 Part 1", title: "M1 的语言", quote: `L(M1) = {w | w contains at least one 1 and an even number of 0s follow the last 1}`, zh: `M1 认「至少一个 1，且最后一个 1 之后有偶数个 0」。` },
    m2lang: { page: 45, deck: "第 3 章 Part 1", title: "M2：以 1 结尾", quote: `M2 = ({q1, q2}, {0, 1}, δ, q1, {q2})
δ: q1 --0--> q1, q1 --1--> q2, q2 --0--> q1, q2 --1--> q2
L(M2) = {w | w ends in a 1}`, zh: `两个状态就够判断「以 1 结尾」：只需要记住上一个符号。` },
    nfaDef: { page: 129, deck: "第 3 章 Part 1", title: "NFA 的五元组", quote: `A nondeterministic finite automaton (NFA) is a 5-tuple (Q, Σ, δ, q0, F), where
1 Q is a finite set of states,
2 Σ is a finite alphabet,
3 δ : Q × Σε → P(Q) is the transition function,
4 q0 ∈ Q is the start state, and
5 F ⊆ Q is the set of accept states.
P(Q) is the power set of Q
Σε = Σ ∪ {ε}`, zh: `NFA 的转移函数返回状态集合；一个状态对一个符号可以有零条、一条或多条出边。` },
    nfaCompute: { page: 131, deck: "第 3 章 Part 1", title: "NFA 何时接受", quote: `Then N accepts w if we can write w = a1 a2 · · · an, where ai ∈ Σε and a sequence of states r0, r1, . . . , rn exists in Q with three conditions:
1 r0 = q0
2 ri+1 ∈ δ(ri, ai+1), for i = 0, . . . , n − 1
3 rn ∈ F`, zh: `只要存在一条从 q0 出发、读完 w 后停在接受态的计算路径，NFA 就接受。` },
    nfaN1: { page: 130, deck: "第 3 章 Part 1", title: "NFA N1 与 ε 边", quote: `N1 = (Q, Σ, δ, q1, F), where
Q = {q1, q2, q3, q4}
Σ = {0, 1}
δ: q1 on 0 -> {q1}, on 1 -> {q1, q2}, on ε -> ∅
q2 on 0 -> {q3}, on 1 -> ∅, on ε -> {q3}
q3 on 1 -> {q4}
q4 on 0,1 -> {q4}
q1 is the start state, F = {q4}`, zh: `N1 含 ε 边 q2→q3，语言是「含 101 或 11 作为子串」。` },
    nfaN2: { page: 121, deck: "第 3 章 Part 1", title: "NFA N2：倒数第 3 个符号是 1", quote: `The language A:
{the language consisting of all strings over {0, 1} containing a 1 in the third position from the end}
e.g., 000100 ∈ A, 0011 ∉ A
例 (NFA N2)
q1 on 0,1 -> q1; q1 on 1 -> q2; q2 on 0,1 -> q3; q3 on 0,1 -> q4; accept q4`, zh: `N2 在读到 1 时可以留在原地，也可以跳到下一条道，赌这个 1 是倒数第 3 个符号。` },
    nfaEquiv: { page: 136, deck: "第 3 章 Part 1", title: "NFA 与 DFA 等价", quote: `Every nondeterministic finite automaton has an equivalent deterministic finite automaton.
DFA and NFA recognize the same class of languages.
Useful: describing an NFA for a given language sometimes is much easier than describing a DFA for that language.`, zh: `每个 NFA 都有等价 DFA；两者识别同一类语言。NFA 只是写起来更方便。` },
    subsetProof: { page: 138, deck: "第 3 章 Part 1", title: "子集构造", quote: `Let N = (Q, Σ, δ, q0, F) be the NFA recognizing some language A.
We construct a DFA M = (Q′, Σ, δ′, q0′, F′) recognizing A.
1 Q′ = P(Q)
2 For R ∈ Q′ and a ∈ Σ,
δ′(R, a) = {q ∈ Q | q ∈ δ(r, a) for some r ∈ R}
3 q0′ = {q0}
4 F′ = {R ∈ Q′ | R contains an accept state of N}`, zh: `DFA 的状态是 NFA 状态集的子集；读 a 后把所有可能去向并起来；含接受态的子集是接受态。` },
    subsetEps: { page: 141, deck: "第 3 章 Part 1", title: "ε 闭包", quote: `E(R) = {q | q can be reached from R by traveling along 0 or more ε arrows}
δ′(R, a) = {q ∈ Q | q ∈ E(δ(r, a)) for some r ∈ R}
q0′ = E({q0})`, zh: `有 ε 边时，先做 ε 闭包 E(R)：不读符号就能到的状态也算进来。` },
    regexDef: { page: 27, deck: "第 3 章 Part 2", title: "正则表达式的定义", quote: `Say that R is a regular expression if R is
1 a for some a in the alphabet Σ,
2 ε,
3 ∅,
4 (R1 ∪ R2), where R1 and R2 are regular expressions,
5 (R1 ◦ R2), where R1 and R2 are regular expressions, or
6 (R1*), where R1 is a regular expression.`, zh: `六个来源：字母、ε、∅、并、连接、星号。` },
    regexExamples: { page: 44, deck: "第 3 章 Part 2", title: "常见正则表达式", quote: `2 Σ*1Σ* = {w | w has at least one 1}
3 Σ*001Σ* = {w | w contains the string 001 as a substring}
5 (ΣΣ)* = {w | w is a string of even length}
6 (ΣΣΣ)* = {w | the length of w is a multiple of 3}
7 01 ∪ 10 = {01, 10}
8 0Σ*0 ∪ 1Σ*1 ∪ 0 ∪ 1 = {w | w starts and ends with the same symbol}
10 (0 ∪ ε)(1 ∪ ε) = {ε, 0, 1, 01}`, zh: `同一套语法能写出「至少一个 1」「含 001」「偶数长度」「首尾相同」等语言。` },
    regexEmpty: { page: 63, deck: "第 3 章 Part 2", title: "ε 与 ∅ 的区别", quote: `1* ∅ = ∅
∅* = {ε}`, zh: `∅ 是不含任何串的空语言；∅* 是只含空串的语言 {ε}；两者不同。` },
    regexPrecedence: { page: 26, deck: "第 3 章 Part 2", title: "优先级", quote: `the star operation is done first, followed by concatenation, and finally union, unless parentheses change the usual order.`, zh: `星号最先，连接次之，并最后；括号可以改变顺序。` },
    regexPlus: { page: 37, deck: "第 3 章 Part 2", title: "R+ 与 R*", quote: `R+ : shorthand for RR*
R+ ∪ ε = R*
Rk : shorthand for the concatenation of k R's with each other
We write L(R) to be the language of R`, zh: `R+ = RR*；R* = R+ ∪ {ε}；R^k 是 k 个 R 连接。L(R) 表示 R 描述的语言。` },
    reToNfa: { page: 104, deck: "第 3 章 Part 2", title: "RE → NFA", quote: `Converting (ab∪a)* to an NFA
每个原子、并、连接、星号各搭一台小机器，再用 ε 边拼起来。`, zh: `按语法树自底向上构造：原子机器、并的分叉、连接的串联、星号的回边。` },
    gnfa: { page: 114, deck: "第 3 章 Part 2", title: "GNFA", quote: `A generalized nondeterministic finite automaton (GNFA) is a 5-tuple (Q, Σ, δ, qstart, qaccept), where
3 δ : (Q − {qaccept}) × (Q − {qstart}) → R is the transition function,
where R is the collection of all regular expressions over the alphabet Σ.`, zh: `GNFA 的边可以贴正则表达式，而不是单个符号；这是 DFA 转 RE 的中间站。` },
    stateElim: { page: 126, deck: "第 3 章 Part 2", title: "消去状态", quote: `δ′(qi, qj) = (R1)(R2)*(R3) ∪ (R4)
for R1 = δ(qi, qrip), R2 = δ(qrip, qrip), R3 = δ(qrip, qj), R4 = δ(qi, qj)`, zh: `经过 qrip 的路径合并成 R1R2*R3，再并上原本直达的 R4；消到只剩两个状态就得到 RE。` },
    pumping: { page: 152, deck: "第 3 章 Part 2", title: "泵引理", quote: `If A is a regular language, then there is a number p (the pumping length) where if s is any string in A of length at least p, then s may be divided into three pieces, s = xyz, satisfying:
1 for each i ≥ 0, xy^i z ∈ A,
2 |y| > 0, and
3 |xy| ≤ p.`, zh: `正则语言有泵长度 p：任何长度 ≥ p 的串都能拆成 xyz，y 非空、|xy|≤p，且泵任意次仍在语言里。` },
    pumpProof: { page: 158, deck: "第 3 章 Part 2", title: "证明思路", quote: `Let M = (Q, Σ, δ, q1, F) be a DFA that recognizes A.
We assign the pumping length p to be the number of states of M.`, zh: `取 p 为 DFA 状态数；读 p+1 个字符必有状态重复，重复之间的段就是 y。` },
    pumpUse: { page: 189, deck: "第 3 章 Part 2", title: "怎么用泵引理", quote: `To use the pumping lemma to prove that a language B is not regular,
first assume that B is regular in order to obtain a contradiction.
Then use the pumping lemma to guarantee the existence of a pumping length p such that all strings of length p or greater in B can be pumped.
Next, find a string s in B that has length p or greater.`, zh: `反证：假设正则拿到 p；挑一个长度 ≥ p 的 s；对任意合法拆分找到一个 i 泵出语言，矛盾。` },
    pumpExamples: { page: 143, deck: "第 3 章 Part 2", title: "五个反例", quote: `B = {0^n 1^n | n ≥ 0}
C = {w | w has an equal number of 0s and 1s}
F = {ww | w ∈ {0, 1}*}
D = {1^(n^2) | n ≥ 0}
E = {0^i 1^j | i > j}`, zh: `课件用泵引理证明这五个语言都不是正则语言。` },
    pumpB: { page: 202, deck: "第 3 章 Part 2", title: "B 为什么被泵坏", quote: `this case, the string xyyz may have the same number of 0s and 1s, but they will be out of order with some 1s before 0s. Hence it is not a member of B.`, zh: `对 B={0^n1^n}，合法拆分里 y 只能在前 p 个 0 中；泵一次 0 变多、1 不变，泵零次 0 变少，都不再是 0^n1^n。` },
    rgDef: { page: 4, deck: "第 3 章 Part 3", title: "正则文法与 FA", quote: `正则文法
有限自动机（DFA 和 NFA）
通过两个定理，证明 RG 和 FA 等价。`, zh: `正则文法与有限自动机通过两个方向的定理证明等价。` },
    rgToNfa: { page: 5, deck: "第 3 章 Part 3", title: "RG ⇒ NFA", quote: `定理 (RG ⇒ NFA)
设 L 被某个正则文法 G 产生，则 L 可被某个 NFA 接受。`, zh: `变元当状态：A→aB 是一条 A 读 a 到 B 的边；A→a 是读 a 进接受态。` },
    rgG1: { page: 7, deck: "第 3 章 Part 3", title: "例 G1", quote: `给出正则文法 G1 如下：
S → 0B
B → 0B | 1S | 0
根据定理给出的方法，构造对应的 FA。`, zh: `G1 对应 NFA：S→0B；B 读 0 可留在 B 或进接受态；B 读 1 回 S。` },
    rgG2: { page: 9, deck: "第 3 章 Part 3", title: "例 G2", quote: `给出正则文法 G2 如下：
S → 0A
A → 1A | B
B → 0 | ε
根据定理给出的方法，构造对应的 FA。`, zh: `G2 含单产生式 A→B 与 A→ε；本页把 A→B 画成 ε 边，B 因 B→ε 成为接受态。` },
    dfaToRg: { page: 11, deck: "第 3 章 Part 3", title: "DFA ⇒ RG", quote: `定理 (DFA ⇒ RG)
设 L 被某个 DFA M 接受，则 L 可被某个正则文法产生。`, zh: `状态当变元；q 读 a 到 r 写成 q→ar；r 接受时再补 q→a；开始状态接受则补 S→ε。` }
  };

  /* ============================================================
     通用自动机画布
     ============================================================ */
  const R = 22;

  function edgeGeometry(edge, from, to, hasReverse) {
    if (from.id === to.id) {
      const x = from.x, y = from.y;
      return {
        d: `M${x - 13} ${y - R + 4} C${x - 46} ${y - 74}, ${x + 46} ${y - 74}, ${x + 13} ${y - R + 4}`,
        lx: x, ly: y - 62
      };
    }
    const dx = to.x - from.x, dy = to.y - from.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const sx = from.x + ux * R, sy = from.y + uy * R;
    const ex = to.x - ux * R, ey = to.y - uy * R;
    if (hasReverse) {
      const mx = (sx + ex) / 2, my = (sy + ey) / 2;
      const px = -uy, py = ux, off = 25;
      return {
        d: `M${sx} ${sy} Q${mx + px * off} ${my + py * off} ${ex} ${ey}`,
        lx: mx + px * off * 0.72, ly: my + py * off * 0.72
      };
    }
    return {
      d: `M${sx} ${sy} L${ex} ${ey}`,
      lx: (sx + ex) / 2 - uy * 13,
      ly: (sy + ey) / 2 + ux * 13
    };
  }

  /* active: array of {from, symbol} */
  function drawMachine(svg, m, active) {
    if (!svg) return;
    const W = 560, H = m.h || 200;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const st = {};
    m.states.forEach(s => { st[s.id] = s; });
    const act = active || [];
    const mid = m.mid || "m";
    const accent = a => a > 0 ? "var(--accent)" : "var(--ink-2)";
    let html = `<defs>
      <marker id="${mid}N" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink-2)"/></marker>
      <marker id="${mid}A" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--accent)"/></marker>
    </defs>`;

    // start arrow
    const s0 = st[m.start];
    if (s0) {
      const sx = Math.max(8, s0.x - 58);
      html += `<path class="edge" d="M${sx} ${s0.y} H${s0.x - R - 3}" marker-end="url(#${mid}N)"/>`;
      html += `<text class="svg-sub" x="${(sx + s0.x - R) / 2}" y="${s0.y - 8}" text-anchor="middle">start</text>`;
    }

    // edges
    m.edges.forEach(e => {
      const from = st[e.from], to = st[e.to];
      if (!from || !to) return;
      const hasReverse = from.id !== to.id && m.edges.some(o => o.from === e.to && o.to === e.from);
      const g = edgeGeometry(e, from, to, hasReverse);
      const symbols = String(e.label || "").split(",").map(x => x.trim());
      const cur = act.some(a => a.from === e.from && symbols.includes(a.symbol));
      const cls = "edge" + (e.eps ? " eps" : "") + (cur ? " cur" : "");
      const marker = cur ? `${mid}A` : `${mid}N`;
      html += `<path class="${cls}" d="${g.d}" marker-end="url(#${marker})"/>`;
      html += `<text class="edge-label" x="${g.lx}" y="${g.ly}" style="fill:${accent(cur ? 1 : 0)}">${esc(e.label)}</text>`;
    });

    // nodes
    const curSet = m.currentSet || (m.current ? [m.current] : []);
    m.states.forEach(s => {
      const cur = curSet.includes(s.id);
      const acc = s.acc;
      const fs = s.id.length > 3 ? 10 : s.id.length > 2 ? 11.5 : 14;
      html += `<circle class="node-circle${acc ? " acc" : ""}${cur ? " cur" : ""}" cx="${s.x}" cy="${s.y}" r="${R}"/>`;
      if (acc) html += `<circle class="node-circle${cur ? " cur" : ""}" cx="${s.x}" cy="${s.y}" r="${R - 5}"/>`;
      html += `<text class="node-label" x="${s.x}" y="${s.y}" style="font-size:${fs}px">${esc(s.id)}</text>`;
    });

    svg.innerHTML = html;
  }

  /* ============================================================
     机器定义
     ============================================================ */
  const MACHINES = {
    m1: {
      key: "m1", mid: "dfa", start: "q1", alphabet: ["0", "1"],
      states: [
        { id: "q1", x: 90, y: 110 },
        { id: "q2", x: 280, y: 110, acc: true },
        { id: "q3", x: 470, y: 110 }
      ],
      edges: [
        { from: "q1", to: "q1", label: "0" },
        { from: "q1", to: "q2", label: "1" },
        { from: "q2", to: "q2", label: "1" },
        { from: "q2", to: "q3", label: "0" },
        { from: "q3", to: "q2", label: "0,1" }
      ],
      delta: { q1: { 0: "q1", 1: "q2" }, q2: { 0: "q3", 1: "q2" }, q3: { 0: "q2", 1: "q2" } },
      accept: ["q2"],
      hint: "M1：至少一个 1，且最后一个 1 之后有偶数个 0。"
    },
    ends1: {
      key: "ends1", mid: "dfa", start: "A", alphabet: ["0", "1"],
      states: [
        { id: "A", x: 160, y: 110 },
        { id: "B", x: 400, y: 110, acc: true }
      ],
      edges: [
        { from: "A", to: "A", label: "0" },
        { from: "A", to: "B", label: "1" },
        { from: "B", to: "A", label: "0" },
        { from: "B", to: "B", label: "1" }
      ],
      delta: { A: { 0: "A", 1: "B" }, B: { 0: "A", 1: "B" } },
      accept: ["B"],
      hint: "只记「上一个符号是不是 1」：A 表示不是，B 表示是。"
    },
    has001: {
      key: "has001", mid: "dfa", start: "S0", alphabet: ["0", "1"],
      states: [
        { id: "S0", x: 70, y: 110 },
        { id: "S1", x: 210, y: 110 },
        { id: "S2", x: 350, y: 110 },
        { id: "S3", x: 490, y: 110, acc: true }
      ],
      edges: [
        { from: "S0", to: "S0", label: "1" },
        { from: "S0", to: "S1", label: "0" },
        { from: "S1", to: "S2", label: "0" },
        { from: "S1", to: "S0", label: "1" },
        { from: "S2", to: "S2", label: "0" },
        { from: "S2", to: "S3", label: "1" },
        { from: "S3", to: "S3", label: "0,1" }
      ],
      delta: {
        S0: { 0: "S1", 1: "S0" }, S1: { 0: "S2", 1: "S0" },
        S2: { 0: "S2", 1: "S3" }, S3: { 0: "S3", 1: "S3" }
      },
      accept: ["S3"],
      hint: "S3 是陷阱接受态：一旦看到 001，后面读什么都留在 S3。"
    },
    odd1: {
      key: "odd1", mid: "dfa", start: "even", alphabet: ["0", "1"],
      states: [
        { id: "even", x: 160, y: 110 },
        { id: "odd", x: 400, y: 110, acc: true }
      ],
      edges: [
        { from: "even", to: "even", label: "0" },
        { from: "even", to: "odd", label: "1" },
        { from: "odd", to: "odd", label: "0" },
        { from: "odd", to: "even", label: "1" }
      ],
      delta: {
        even: { 0: "even", 1: "odd" }, odd: { 0: "odd", 1: "even" }
      },
      accept: ["odd"],
      hint: "只记「1 的个数奇偶」：每读一个 1 就翻转。"
    }
  };

  /* ============================================================
     1. DFA 运行台
     ============================================================ */
  (function initDFA() {
    const svg = $("#dfaGraph");
    if (!svg) return;
    const tape = $("#dfaTape");
    const status = $("#dfaStatus");
    const input = $("#dfaInput");
    const hint = $("#dfaHint");
    let machine = MACHINES.m1;
    let word = "1101";
    let pos = 0;
    let cur = machine.start;
    let last = null;
    let timer = 0;

    function clean(s) {
      return String(s || "").replace(/[^01]/g, "").slice(0, 12);
    }
    function renderTape() {
      if (!tape) return;
      let h = "";
      for (let i = 0; i < word.length; i++) {
        h += `<div class="cell${i < pos ? " empty" : ""}${i === pos && pos < word.length ? " head" : ""}">${word[i]}</div>`;
      }
      if (!word.length) h = `<div class="cell empty" style="flex:1 0 auto;min-width:120px">ε（空串）</div>`;
      tape.innerHTML = h;
    }
    function finish() {
      const accepted = machine.accept.includes(cur);
      const trail = `停在 <b>${esc(cur)}</b>`;
      status.innerHTML = pos >= word.length
        ? `读完 ${word.length ? esc(word) : "ε"}：${trail}。${accepted ? '<span class="ok">接受 ✓</span>' : '<span class="no">拒绝 ✗</span>'}（接受态：${machine.accept.join(", ")}）`
        : `准备读第 ${pos + 1} 个符号：当前 ${esc(cur)}`;
    }
    function paint() {
      machine.current = cur;
      drawMachine(svg, machine, last ? [last] : []);
      renderTape();
      finish();
    }
    function step() {
      if (pos >= word.length) {
        finish();
        return false;
      }
      const a = word[pos];
      const next = machine.delta[cur][a];
      last = { from: cur, symbol: a };
      const from = cur;
      cur = next;
      pos++;
      machine.current = cur;
      drawMachine(svg, machine, [last]);
      renderTape();
      if (pos >= word.length) {
        finish();
        status.innerHTML = `${esc(from)} <b>—${esc(a)}→</b> ${esc(cur)}。读完了：` + (machine.accept.includes(cur)
          ? `<span class="ok">停在接受态，接受 ✓</span>`
          : `<span class="no">停在非接受态，拒绝 ✗</span>`);
      } else {
        status.innerHTML = `${esc(from)} <b>—${esc(a)}→</b> ${esc(cur)}；还剩 ${word.length - pos} 个符号。`;
      }
      renderMath(status);
      return true;
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = 0; }
    }
    function reset() {
      stop();
      word = clean(input.value);
      pos = 0;
      cur = machine.start;
      last = null;
      machine.current = cur;
      drawMachine(svg, machine, []);
      renderTape();
      status.innerHTML = `起始状态 <b>${esc(cur)}</b>；输入 ${word ? `<b>${esc(word)}</b>` : "ε"}。` + (pos >= word.length
        ? ` 空串直接结算：${machine.accept.includes(cur) ? '<span class="ok">接受 ✓</span>' : '<span class="no">拒绝 ✗</span>'}`
        : "");
      renderMath(status);
    }
    function setMachine(key) {
      machine = MACHINES[key] || MACHINES.m1;
      $$("#dfaPresets .chip").forEach(c => c.classList.toggle("on", c.dataset.m === key));
      if (hint) hint.textContent = machine.hint;
      reset();
    }

    input.addEventListener("input", reset);
    $("#dfaStep").addEventListener("click", () => { stop(); step(); });
    $("#dfaRun").addEventListener("click", () => {
      stop();
      if (pos >= word.length) reset();
      timer = setInterval(() => {
        if (!step()) { stop(); }
        if (pos >= word.length) { stop(); }
      }, motionOK() ? 620 : 200);
    });
    $("#dfaReset").addEventListener("click", reset);
    $$("#dfaPresets .chip").forEach(c => c.addEventListener("click", () => setMachine(c.dataset.m)));
    setMachine("m1");
  })();

  /* ============================================================
     2. NFA 运行台 + 子集构造
     ============================================================ */
  const NFA = {
    mid: "nfa", start: "q0", alphabet: ["0", "1"],
    states: [
      { id: "q0", x: 80, y: 110 },
      { id: "q1", x: 220, y: 110 },
      { id: "q2", x: 360, y: 110 },
      { id: "q3", x: 500, y: 110, acc: true }
    ],
    edges: [
      { from: "q0", to: "q0", label: "0,1" },
      { from: "q0", to: "q1", label: "1" },
      { from: "q1", to: "q2", label: "0,1" },
      { from: "q2", to: "q3", label: "0,1" }
    ],
    delta: {
      q0: { 0: ["q0"], 1: ["q0", "q1"] },
      q1: { 0: ["q2"], 1: ["q2"] },
      q2: { 0: ["q3"], 1: ["q3"] },
      q3: { 0: [], 1: [] }
    },
    accept: ["q3"]
  };

  (function initNFA() {
    const svg = $("#nfaGraph");
    if (!svg) return;
    const tape = $("#nfaTape");
    const sets = $("#nfaSets");
    const status = $("#nfaStatus");
    const input = $("#nfaInput");
    let word = "0110";
    let pos = 0;
    let cur = new Set(["q0"]);
    let last = [];
    let timer = 0;

    function clean(s) { return String(s || "").replace(/[^01]/g, "").slice(0, 12); }
    function fmtSet(set) {
      const arr = Array.from(set).sort();
      return arr.length ? "{" + arr.join(", ") + "}" : "∅";
    }
    function renderTape() {
      let h = "";
      for (let i = 0; i < word.length; i++) {
        h += `<div class="cell${i < pos ? " empty" : ""}${i === pos && pos < word.length ? " head" : ""}">${word[i]}</div>`;
      }
      if (!word.length) h = `<div class="cell empty" style="flex:1 0 auto;min-width:120px">ε（空串）</div>`;
      tape.innerHTML = h;
    }
    function renderSets() {
      const arr = Array.from(cur).sort();
      sets.innerHTML = `<span>活动状态集合：</span>` + (arr.length
        ? arr.map(x => `<span class="state-chip${x === "q3" ? " acc" : ""}${last.some(a => a.to === x) ? " cur" : ""}">${esc(x)}</span>`).join("")
        : `<span class="state-chip dead">∅</span>`);
    }
    function finish(final) {
      const ok = Array.from(cur).some(x => NFA.accept.includes(x));
      if (final) {
        status.innerHTML = `读完了，活动集合 ${fmtSet(cur)}。${ok ? '<span class="ok">含接受态 q3，NFA 接受 ✓</span>' : '<span class="no">不含接受态，NFA 拒绝 ✗</span>'}`;
      } else {
        status.innerHTML = `当前活动集合 <b>${fmtSet(cur)}</b>；${pos < word.length ? `下一个读 <b>${esc(word[pos])}</b>` : "输入已读完"}`;
      }
    }
    function paint() {
      NFA.currentSet = Array.from(cur);
      drawMachine(svg, NFA, last);
      renderTape();
      renderSets();
      finish(pos >= word.length);
    }
    function step() {
      if (pos >= word.length) { finish(true); return false; }
      const a = word[pos];
      const from = new Set(cur);
      const next = new Set();
      const active = [];
      from.forEach(s => {
        (NFA.delta[s][a] || []).forEach(t => {
          next.add(t);
          active.push({ from: s, to: t, symbol: a });
        });
      });
      cur = next;
      last = active;
      pos++;
      NFA.currentSet = Array.from(cur);
      drawMachine(svg, NFA, active);
      renderTape();
      renderSets();
      if (pos >= word.length) {
        const ok = Array.from(cur).some(x => NFA.accept.includes(x));
        status.innerHTML = `读 <b>${esc(a)}</b>：${fmtSet(from)} → ${fmtSet(cur)}。读完了：${ok ? '<span class="ok">接受 ✓</span>' : '<span class="no">拒绝 ✗</span>'}`;
      } else {
        status.innerHTML = `读 <b>${esc(a)}</b>：${fmtSet(from)} → <b>${fmtSet(cur)}</b>` + (cur.size === 0 ? "（这一支全死了）" : "");
      }
      return true;
    }
    function stop() { if (timer) { clearInterval(timer); timer = 0; } }
    function reset() {
      stop();
      word = clean(input.value);
      pos = 0;
      cur = new Set(["q0"]);
      last = [];
      paint();
      status.innerHTML = `起始集合 <b>{q0}</b>；输入 ${word ? `<b>${esc(word)}</b>` : "ε"}。` + (pos >= word.length
        ? ` 空串直接结算：${Array.from(cur).some(x => NFA.accept.includes(x)) ? '<span class="ok">接受 ✓</span>' : '<span class="no">拒绝 ✗</span>'}`
        : "");
    }
    input.addEventListener("input", reset);
    $("#nfaStep").addEventListener("click", () => { stop(); step(); });
    $("#nfaRunBtn").addEventListener("click", () => {
      stop();
      if (pos >= word.length) reset();
      timer = setInterval(() => {
        if (!step() || pos >= word.length) stop();
      }, motionOK() ? 700 : 220);
    });
    $("#nfaReset").addEventListener("click", reset);
    reset();

    /* ---------- 2b. 子集构造 ---------- */
    const subBody = $("#subBody");
    if (!subBody) return;
    const subStatus = $("#subStatus");
    const key = set => Array.from(set).sort().join(",");
    const rows = [];
    (function build() {
      const seen = new Map();
      const q = [new Set([NFA.start])];
      seen.set(key(q[0]), true);
      while (q.length) {
        const setR = q.shift();
        const row = { R: Array.from(setR).sort(), tr: {} };
        NFA.alphabet.forEach(a => {
          const next = new Set();
          setR.forEach(s => (NFA.delta[s][a] || []).forEach(t => next.add(t)));
          row.tr[a] = next;
          if (!seen.has(key(next))) {
            seen.set(key(next), true);
            q.push(next);
          }
        });
        rows.push(row);
      }
    })();
    const fmt = set => {
      const arr = Array.from(set).sort();
      return arr.length ? "{" + arr.join(", ") + "}" : "∅";
    };
    let shown = 1;
    function renderSub() {
      subBody.innerHTML = rows.slice(0, shown).map((r, i) => {
        const accepted = r.R.some(x => NFA.accept.includes(x));
        const isNew = i === shown - 1;
        return `<tr class="${accepted ? "acc" : ""}${isNew ? " new" : ""}">
          <td><span class="sub">${esc(fmt(r.R))}</span></td>
          <td>${esc(fmt(r.tr["0"]))}</td>
          <td>${esc(fmt(r.tr["1"]))}</td>
          <td>${accepted ? "是（含 q3）" : "—"}</td>
        </tr>`;
      }).join("");
      const accCount = rows.filter(r => r.R.some(x => NFA.accept.includes(x))).length;
      subStatus.innerHTML = `已展开 <b>${shown}</b> / ${rows.length} 个子集；其中 <b>${accCount}</b> 个含接受态 q3。`;
      if (shown === rows.length) subStatus.innerHTML += " 没有新子集了，构造完成。";
    }
    $("#subStep").addEventListener("click", () => {
      if (shown < rows.length) shown++;
      renderSub();
    });
    $("#subAll").addEventListener("click", () => { shown = rows.length; renderSub(); });
    $("#subReset").addEventListener("click", () => { shown = 1; renderSub(); });
    renderSub();
  })();

  /* ============================================================
     3. 正则表达式实验室
     ============================================================ */
  (function initRegex() {
    const out = $("#reOut");
    if (!out) return;
    const input = $("#reInput");
    const PRESET_DESC = {
      "0*10*": "恰有一个 1，前后是任意多个 0。",
      "Σ*1Σ*": "至少含一个 1。",
      "Σ*001Σ*": "含子串 001。",
      "(ΣΣ)*": "长度为偶数（包括 0）。",
      "01∪10": "恰好是 01 或 10。",
      "(0∪1)*": "全部 01 串。",
      "(0∪ε)(1∪ε)": "只含 ε、0、1、01 四个串。"
    };

    function toJS(re) {
      let s = String(re || "").replace(/\s+/g, "").replace(/∪/g, "|").replace(/[·∘]/g, "");
      s = s.replace(/Σ/g, "[01]");
      s = s.replace(/∅\*/g, "(?:)");
      s = s.replace(/∅/g, "(?!)");
      s = s.replace(/ε\*/g, "(?:)");
      s = s.replace(/ε/g, "(?:)");
      return s;
    }
    function allStrings(maxLen) {
      const arr = [];
      for (let n = 0; n <= maxLen; n++) {
        for (let x = 0; x < (1 << n); x++) {
          let s = "";
          for (let j = n - 1; j >= 0; j--) s += (x >> j) & 1 ? "1" : "0";
          arr.push(s);
        }
      }
      return arr;
    }
    const pool = allStrings(6);
    function run() {
      const re = input.value.trim();
      const js = toJS(re);
      let rx;
      try {
        rx = new RegExp("^(?:" + js + ")$");
      } catch (e) {
        out.innerHTML = `<div class="re-err">这个写法没法解析。检查括号、并号或星号的位置。</div><div class="re-syntax">翻译成 JS 后：${esc(js)}</div>`;
        return;
      }
      const matches = pool.filter(s => rx.test(s));
      const desc = PRESET_DESC[re] || "自定义表达式：按上面的翻译规则枚举。";
      const show = matches.slice(0, 42);
      const no = pool.filter(s => !rx.test(s)).slice(0, 8);
      let html = `<div class="re-desc">${esc(desc)}</div>`;
      html += `<div class="re-count">长度 ≤ 6 的 01 串共 ${pool.length} 个，匹配 ${matches.length} 个。</div>`;
      html += `<div class="re-chips">` + (show.length
        ? show.map(s => `<span class="tok match">${s === "" ? "ε" : esc(s)}</span>`).join("")
        : `<span class="small muted">没有匹配（空语言 ∅）</span>`) + `</div>`;
      if (matches.length > show.length) html += `<div class="re-count">只列出前 ${show.length} 个。</div>`;
      if (no.length && matches.length) {
        html += `<div class="re-count" style="margin-top:8px">不匹配的例子：` +
          no.map(s => `<span class="tok">${s === "" ? "ε" : esc(s)}</span>`).join(" ") + `</div>`;
      }
      html += `<div class="re-syntax">翻译成 JS：${esc(js)}</div>`;
      out.innerHTML = html;
    }
    $("#reRun").addEventListener("click", run);
    input.addEventListener("keydown", e => { if (e.key === "Enter") run(); });
    $$("#rePresets .chip").forEach(c => c.addEventListener("click", () => {
      $$("#rePresets .chip").forEach(x => x.classList.toggle("on", x === c));
      input.value = c.dataset.re;
      run();
    }));
    run();
  })();

  /* ============================================================
     4. 泵引理挑战
     ============================================================ */
  (function initPump() {
    const strEl = $("#pumpString");
    if (!strEl) return;
    const pEl = $("#pumpP"), sEl = $("#pumpS"), lEl = $("#pumpL");
    const pOut = $("#pumpPOut"), sOut = $("#pumpSOut"), lOut = $("#pumpLOut");
    const checks = $("#pumpChecks"), result = $("#pumpResult");
    let lastI = 2;

    function inB(w) {
      if (!/^0*1*$/.test(w)) return false;
      const z = w.match(/^0*/)[0].length;
      const o = w.match(/1*$/)[0].length;
      return z === o;
    }
    function values() {
      const p = +pEl.value;
      const start = Math.min(+sEl.value, p - 1);
      const maxLen = p - start;
      const len = Math.min(+lEl.value, maxLen);
      return { p, start, len };
    }
    function syncLimits() {
      const p = +pEl.value;
      sEl.max = String(p - 1);
      if (+sEl.value > p - 1) sEl.value = String(p - 1);
      const maxLen = p - (+sEl.value);
      lEl.max = String(maxLen);
      if (+lEl.value > maxLen) lEl.value = String(maxLen);
    }
    function renderString(s, start, len) {
      let h = "";
      for (let i = 0; i < s.length; i++) {
        const c = esc(s[i]);
        if (i < start) h += `<span class="px">${c}</span>`;
        else if (i < start + len) h += `<span class="py">${c}</span>`;
        else h += `<span class="pz">${c}</span>`;
      }
      return h;
    }
    function paint() {
      syncLimits();
      const { p, start, len } = values();
      const s = "0".repeat(p) + "1".repeat(p);
      const x = s.slice(0, start), y = s.slice(start, start + len), z = s.slice(start + len);
      pOut.textContent = p; sOut.textContent = start; lOut.textContent = len;
      strEl.innerHTML = renderString(s, start, len) + `<span class="small muted" style="letter-spacing:0;font-family:var(--sans)">　（s = 0<sup>${p}</sup>1<sup>${p}</sup>）</span>`;
      checks.innerHTML =
        `<span class="badge good">|y| = ${len} &gt; 0 ✓</span>` +
        `<span class="badge good">|xy| = ${start + len} ≤ p = ${p} ✓</span>` +
        `<span class="badge good">y 全落在前 p 个 0 里 ✓</span>`;
      const w = x + y.repeat(lastI) + z;
      const ok = inB(w);
      const shown = w === "" ? "ε" : esc(w);
      result.className = "pump-result " + (ok ? "ok" : "no");
      result.innerHTML = `i = ${lastI}：xy<sup>${lastI}</sup>z = <b>${shown}</b>` +
        `<span class="verdict">${ok ? "在 B 中（0 与 1 仍然配对）" : "不在 B 中（0 与 1 的个数不再相等）"}</span>` +
        (lastI === 1 ? "" : `<span class="small muted" style="font-family:var(--sans)">y 只含 0：泵 ${lastI} 次后 0 的个数变了，1 的个数没变。</span>`);
      renderMath(result);
    }
    [pEl, sEl, lEl].forEach(el => el.addEventListener("input", paint));
    $$("[data-i]").forEach(b => b.addEventListener("click", () => {
      lastI = +b.dataset.i;
      $$("[data-i]").forEach(x => x.classList.toggle("btn-primary", x === b));
      paint();
    }));
    paint();
  })();

  /* ============================================================
     5. 正则文法 ↔ 自动机
     ============================================================ */
  (function initRG() {
    const textEl = $("#rgText");
    if (!textEl) return;
    const svg = $("#rgGraph");
    const status = $("#rgStatus");
    const RG = {
      g1: {
        lines: ["S → 0B", "B → 0B | 1S | 0"],
        note: "S 读 0 到 B；B 读 0 可留在 B，也可进接受态；B 读 1 回 S。"
      },
      g2: {
        lines: ["S → 0A", "A → 1A | B", "B → 0 | ε"],
        note: "A→B 画成 ε 边；B→ε 让 B 成为接受态。"
      }
    };
    let current = "g1";

    function escLine(line) {
      return esc(line).replace(/[A-Z]/g, c => `<span class="v">${c}</span>`);
    }
    function parse(lines) {
      const prods = [];
      lines.forEach(line => {
        const parts = line.split(/→|->/);
        if (parts.length < 2) return;
        const lhs = parts[0].trim();
        parts.slice(1).join("→").split("|").forEach(alt => {
          const rhs = alt.trim();
          if (rhs) prods.push({ lhs, rhs });
        });
      });
      return prods;
    }
    function buildNFA(prods) {
      const vars = [];
      prods.forEach(p => { if (!vars.includes(p.lhs)) vars.push(p.lhs); });
      const F = "F";
      if (!vars.includes(F)) vars.push(F);
      const n = vars.length;
      const pos = {};
      const xs = n === 2 ? [160, 400] : n === 3 ? [100, 280, 460] : n === 4 ? [70, 210, 350, 490] : [50, 170, 290, 410, 530];
      vars.forEach((v, i) => { pos[v] = { x: xs[i], y: 110 }; });
      const edges = [];
      const acc = new Set();
      prods.forEach(({ lhs, rhs }) => {
        if (rhs === "ε" || rhs === "epsilon") { acc.add(lhs); return; }
        if (/^[A-Z]$/.test(rhs)) { edges.push({ from: lhs, to: rhs, label: "ε", eps: true }); return; }
        const a = rhs[0];
        const rest = rhs.slice(1);
        if (/^[A-Z]$/.test(rest)) edges.push({ from: lhs, to: rest, label: a });
        else edges.push({ from: lhs, to: F, label: a });
      });
      acc.add(F);
      const states = vars.map(v => ({ id: v, x: pos[v].x, y: 110, acc: acc.has(v) }));
      return { mid: "rg", start: "S", alphabet: ["0", "1"], states, edges, accept: Array.from(acc), h: 240 };
    }
    function renderRG(key) {
      current = key;
      const g = RG[key];
      textEl.innerHTML = g.lines.map(escLine).join("<br>");
      const nfa = buildNFA(parse(g.lines));
      drawMachine(svg, nfa, []);
      status.innerHTML = `<b>${esc(key.toUpperCase())}</b>：${esc(g.note)} 变元 ${nfa.states.length - 1} 个 + 新接受态 F；共 ${nfa.states.length} 个状态、${nfa.edges.length} 条边。`;
      $$("#rgPresets .chip").forEach(c => c.classList.toggle("on", c.dataset.g === key));
    }

    function dfaToRG(m) {
      const lines = [];
      m.states.forEach(s => {
        const parts = [];
        m.alphabet.forEach(a => {
          const r = m.delta[s.id][a];
          parts.push(`${a}${r}`);
          if (m.accept.includes(r)) parts.push(a);
        });
        lines.push(`${s.id} → ${parts.join(" | ")}`);
      });
      if (m.accept.includes(m.start)) lines.push(`${m.start} → ε`);
      return lines;
    }
    function renderDfaRG(key) {
      const m = MACHINES[key] || MACHINES.m1;
      const lines = dfaToRG(m);
      $("#rgFromDfa").innerHTML = lines.map(l => esc(l).replace(/[A-Z]/g, c => `<span class="v">${c}</span>`)).join("<br>");
      $$("#dfaRgPresets .chip").forEach(c => c.classList.toggle("on", c.dataset.m === key));
    }

    $$("#rgPresets .chip").forEach(c => c.addEventListener("click", () => renderRG(c.dataset.g)));
    $$("#dfaRgPresets .chip").forEach(c => c.addEventListener("click", () => renderDfaRG(c.dataset.m)));
    renderRG(current);
    renderDfaRG("m1");
  })();

  /* ============================================================
     6. 页签：NFA / RG
     ============================================================ */
  $$(".seg").forEach(seg => {
    const btns = $$("button", seg);
    btns.forEach(btn => btn.addEventListener("click", () => {
      btns.forEach(b => {
        const on = b === btn;
        b.classList.toggle("on", on);
        b.setAttribute("aria-selected", String(on));
        const pane = document.getElementById(b.dataset.pane);
        if (pane) pane.hidden = !on;
      });
    }));
  });
})();
