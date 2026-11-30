/* ============================================================
   Chapter 5 · 图灵机 · 交互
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
    tape: { page: 11, deck: "第 5 章", title: "纸带与读写头", quote: `The Turing machine model uses an infinite tape as its unlimited memory.
It has a tape head that can read and write symbols and move around on the tape.
Initially the tape contains only the input string and is blank everywhere else.
If the machine needs to store information, it may write this information on the tape.`, zh: `图灵机用无限长纸带做记忆；头能读能写能移动；初始只有输入串，其余空白。` },
    turingIntro: { page: 8, deck: "第 5 章", title: "图灵机是什么", quote: `Turing machine 图灵机
first proposed by Alan Turing in 1936
a much more powerful model than DFA/NFA and PDA
with an unlimited and unrestricted memory
a much more accurate model of a general purpose computer
can do everything that a real computer can do`, zh: `图灵机 1936 年由图灵提出，比 DFA/NFA/PDA 强得多，有无限记忆，是通用计算机的准确模型。` },
    turingLimit: { page: 9, deck: "第 5 章", title: "图灵机也有极限", quote: `Even a Turing machine cannot solve certain problems
these problems are beyond the theoretical limits of computation`, zh: `即使是图灵机，也有解不了的问题；这些问题超出计算的理论极限。` },
    differences: { page: 13, deck: "第 5 章", title: "与有限自动机的四条差别", quote: `The differences between finite automata and Turing machines
1 A Turing machine can both write on the tape and read from it.
2 The read–write head can move both to the left and to the right.
3 The tape is infinite.
4 The special states for rejecting and accepting take effect immediately.`, zh: `能写也能读；头可左可右；纸带无限；接受/拒绝状态一进入立即生效。` },
    m1def: { page: 14, deck: "第 5 章", title: "M1 要判定什么", quote: `例 (Turing machine M1)
Let’s introduce a Turing machine M1 for testing membership in the language
B = {w#w | w ∈ {0, 1}*}
We want M1 to accept if its input is a member of B and to reject otherwise.`, zh: `M1 判定 B={w#w}：输入属于 B 就接受，否则拒绝。` },
    m1algo: { page: 16, deck: "第 5 章", title: "M1 的两步算法", quote: `例 (Turing machine M1)
B = {w#w | w ∈ {0, 1}*}
On input string w:
1 Zig-zag across the tape to corresponding positions on either side of the # symbol to check whether these positions contain the same symbol. If they do not, or if no # is found, reject. Cross off symbols as they are checked to keep track of which symbols correspond.
2 When all symbols to the left of the # have been crossed off, check for any remaining symbols to the right of the #. If any symbols remain, reject; otherwise, accept.`, zh: `锯齿状核对 # 两侧；不同或没找到 # 就拒绝；左边划完后，右边有剩余也拒绝，否则接受。` },
    m1snap: { page: 17, deck: "第 5 章", title: "M1 的纸带快照", quote: `several nonconsecutive snapshots of M1’s tape after it is started on input 011000#011000.
0 1 1 0 0 0 # 0 1 1 0 0 0
x 1 1 0 0 0 # 0 1 1 0 0 0
x 1 1 0 0 0 # x 1 1 0 0 0
x x 1 0 0 0 # x 1 1 0 0 0
x x x x x x # x x x x x x
accept`, zh: `011000#011000 的快照：两段从外向内逐格划掉，最后全部成 x，接受。` },
    tm7: { page: 26, deck: "第 5 章", title: "图灵机的 7 元组", quote: `定义 (TM (图灵机))
A Turing machine (TM) is a 7-tuple
(Q, Σ, Γ, δ, q0, qaccept, qreject), where Q, Σ, Γ are all finite sets and
1 Q is the set of states,
2 Σ is the input alphabet not containing the blank symbol ⊔,
3 Γ is the tape alphabet, where ⊔ ∈ Γ and Σ ⊆ Γ,
4 δ : Q × Γ → Q × Γ × {L, R} is the transition function,
5 q0 ∈ Q is the start state
6 qaccept ∈ Q is the accept state, and
7 qreject ∈ Q is the reject state, where qaccept ≠ qreject.`, zh: `TM = 状态集 Q、输入字母表 Σ（不含 ⊔）、纸带字母表 Γ（⊔∈Γ, Σ⊆Γ）、转移 δ、起始 q0、接受 qaccept、拒绝 qreject。` },
    tmGamma: { page: 22, deck: "第 5 章", title: "纸带字母表 Γ", quote: `3 Γ is the tape alphabet, where ⊔ ∈ Γ and Σ ⊆ Γ,`, zh: `纸带字母表 Γ 含空白 ⊔，且包含整个输入字母表 Σ。` },
    tmDelta: { page: 23, deck: "第 5 章", title: "转移函数 δ", quote: `4 δ : Q × Γ → Q × Γ × {L, R} is the transition function,`, zh: `δ 读「状态 + 纸带符号」，返回「新状态 + 写什么 + 左/右」三件套；定义域是 Q×Γ。` },
    config: { page: 31, deck: "第 5 章", title: "格局 uqv", quote: `A configuration of the Turing machine
uqv
the current state is q
the current tape contents is uv
the current head location is the first symbol of v
The tape contains only blanks following the last symbol of v. 1011q7 01111`, zh: `格局 uqv：状态 q，纸带 uv，头在 v 的第一格；v 之后全是空白。例子 1011q7 01111。` },
    yield: { page: 33, deck: "第 5 章", title: "一步：产生", quote: `Conﬁguration C1 yields 产生 conﬁguration C2
if the Turing machine can legally go from C1 to C2 in a single step.
Formalization
Suppose that a, b ∈ Γ, u, v ∈ Γ*, qi, qj ∈ Q
uaqi bv yields uqj acv
if δ(qi, b) = (qj, c, L)
uaqi bv yields uacqj v if δ(qi, b) = (qj, c, R)`, zh: `左移：uaqibv 产生 uqjacv；右移：uaqibv 产生 uacqjv。` },
    ends: { page: 34, deck: "第 5 章", title: "端点特例", quote: `Special cases occur when the head is at one of the ends.
For the left-hand end
left-moving: qi bv yields qj cv
right-moving: qi bv yields cqj v
For the right-hand end
uaqi is equivalent to uaqi ⊔`, zh: `左端左移：头原地不动；左端右移：写 c 后进第二格；右端等价于右边补一个 ⊔。` },
    halting: { page: 35, deck: "第 5 章", title: "停机配置", quote: `TM M on input w
start configuration: q0 w
accepting configuration: · · · qaccept · · ·
rejecting configuration: · · · qreject · · ·
Accepting and rejecting configurations are halting configurations and do not yield further configurations.`, zh: `起始配置 q0w；接受/拒绝配置都是停机配置，不再产生新配置。` },
    acceptDef: { page: 37, deck: "第 5 章", title: "接受的定义", quote: `A Turing machine M accepts input w if a sequence of configurations C1, C2, . . . , Ck exists, where
C1 is the start configuration of M on input w,
each Ci yields Ci+1, and
Ck is an accepting configuration.
The collection of strings that M accepts is the language of M, or the language recognized by M, denoted L(M)`, zh: `存在从起始配置到接受配置的配置链，每步合法产生；M 接受的全部串组成 L(M)。` },
    recognizable: { page: 38, deck: "第 5 章", title: "Turing-recognizable", quote: `定义 (Turing-recognizable)
Call a language Turing-recognizable 图灵可识别的 if some Turing machine recognizes it.`, zh: `若某台图灵机识别这个语言，就叫图灵可识别；别名递归可枚举语言。` },
    loop: { page: 39, deck: "第 5 章", title: "三种结局", quote: `(It is called a recursively enumerable language 递归可枚举语言.) When we start a Turing machine on an input, three outcomes are possible.
1 accept
2 reject
3 loop
By loop we mean that the machine simply does not halt.`, zh: `启动图灵机，三种结局：accept、reject、loop；loop 就是单纯不停机。` },
    decider: { page: 43, deck: "第 5 章", title: "decider", quote: `For this reason, we prefer Turing machines that halt on all inputs; such machines never loop.
These machines are called deciders because they always make a decision to accept or reject.`, zh: `在所有输入上都停机、从不 loop 的机器叫 decider，因为它们总能做出接受或拒绝的决定。` },
    decidableDef: { page: 48, deck: "第 5 章", title: "Turing-decidable", quote: `定义 (Turing-decidable)
Call a language Turing-decidable 图灵可判定的 or simply decidable 可判定的 if some Turing machine decides it.`, zh: `若某台图灵机决定这个语言，就叫图灵可判定（可判定）；别名递归语言。` },
    decSubset: { page: 50, deck: "第 5 章", title: "可判定 ⊆ 可识别", quote: `Every decidable language is Turing-recognizable.`, zh: `每个可判定语言都是图灵可识别的。` },
    cflDec: { page: 51, deck: "第 5 章", title: "CFL 都可判定", quote: `Relationship among the classes of languages
定理
Every context-free language is decidable.`, zh: `每个上下文无关语言都是可判定的。` },
    variantsOutline: { page: 54, deck: "第 5 章", title: "变形的提纲", quote: `2 Variants of Turing Machines
Multitape Turing Machines
Nondeterministic Turing Machines 非确定型图灵机
Enumerators
Equivalence With Other Models`, zh: `三种变形：多带、非确定、枚举器；外加「与其他模型等价」。` },
    multitape: { page: 55, deck: "第 5 章", title: "多带等价单带", quote: `Multitape Turing Machines 多带图灵机
定理
Every multitape Turing machine has an equivalent single-tape Turing machine.`, zh: `每台多带图灵机都有等价的单带图灵机。` },
    ntm: { page: 56, deck: "第 5 章", title: "非确定等价确定", quote: `Nondeterministic Turing Machines
δ : Q × Γ → P(Q × Γ × {L, R})
定理
Every nondeterministic Turing machine has an equivalent deterministic Turing machine.`, zh: `非确定型 TM 的 δ 返回状态集合；每台非确定型 TM 都有等价的确定型 TM。` },
    enum: { page: 57, deck: "第 5 章", title: "枚举器", quote: `Enumerators 枚举器
定理
A language is Turing-recognizable if and only if some enumerator enumerates it.`, zh: `一个语言可识别，当且仅当某台枚举器能枚举它。` },
    hilbert: { page: 58, deck: "第 5 章", title: "希尔伯特问题", quote: `The Definition of Algorithm
Hilbert’s Problems`, zh: `课件在论题前放了「希尔伯特问题」一页，只给标题，没有展开。` },
    church: { page: 59, deck: "第 5 章", title: "邱奇-图灵论题", quote: `The Definition of Algorithm
Church–Turing thesis
The Church–Turing Thesis 邱奇-图灵论题`, zh: `课件只给出论题标题，没有写出等式；页面里的等号「直观的算法概念 = 图灵机意义上的算法」是按教材补出的示意。` }
  };

  /* ============================================================
     0. 静态图：纸带与 M1 快照
     ============================================================ */
  (function figures() {
    function cellRow(el, chars, y, x0, w, h, crossed) {
      if (!el) return;
      el.innerHTML = chars.map((ch, i) => {
        const x = x0 + i * w;
        const isX = crossed && crossed.has(i);
        const isHash = ch === "#";
        const cls = isHash ? "mach-box hot" : "mach-box";
        const fill = isX ? ' style="fill:var(--blue-soft);stroke:var(--line)"' : "";
        const tfill = isX ? ";fill:var(--muted)" : "";
        return `<rect class="${cls}" x="${x}" y="${y}" width="${w - 2}" height="${h}" rx="4"${fill}/>` +
          `<text class="svg-label" x="${x + (w - 2) / 2}" y="${y + h / 2}" text-anchor="middle" style="font-family:var(--mono);font-size:12px${tfill}">${esc(ch)}</text>`;
      }).join("");
    }

    const topChars = ["0", "1", "1", "0", "0", "0", "#", "0", "1", "1", "0", "0", "0", "⊔"];
    const bottomChars = ["x", "x", "x", "x", "x", "x", "#", "x", "x", "x", "x", "x", "x", "⊔"];
    cellRow($("#heroTapeTop"), topChars, 52, 28, 36, 38, null);
    cellRow($("#heroTapeBottom"), bottomChars, 178, 28, 36, 38, new Set([0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12]));

    const m1chars = ["0", "1", "1", "0", "0", "0", "#", "0", "1", "1", "0", "0", "0", "⊔"];
    cellRow($("#m1FigCells"), m1chars, 74, 39, 34, 34, new Set([0, 1, 7, 8]));
  })();

  /* ============================================================
     1. 格局步进器
     ============================================================ */
  (function yieldLab() {
    const cellsEl = $("#ytmCells");
    if (!cellsEl) return;
    const DELTA = {
      q2: { "1": ["q3", "0", "L"], "0": ["q4", "0", "R"] },
      q3: { "0": ["q4", "1", "R"] },
      q4: { "0": ["q2", "0", "L"], "1": ["q2", "1", "R"] }
    };
    const PRESETS = {
      basic: { tape: "00110", head: 2, state: "q2", note: "从 00q2 110 开始；两步分别演示左移改写与右移改写。" },
      left: { tape: "10", head: 0, state: "q2", note: "头已经在最左格；再左移不会退到纸带外，而是原地不动。" },
      right: { tape: "1", head: 0, state: "q4", note: "头在最右格；右移等价于右边补一个空白 ⊔。" }
    };
    let t = null;
    let timer = null;

    function stop() { if (timer) { clearTimeout(timer); timer = null; } }
    function cfg() {
      const u = t.tape.slice(0, t.head).join("");
      const v = t.tape.slice(t.head).join("") || "⊔";
      return u + t.state + v;
    }
    function render() {
      $("#ytmHeadRow").innerHTML = t.tape.map((_, i) =>
        i === t.head ? `<span class="tm-q">${esc(t.state)}</span>` : `<span class="tm-sp"></span>`
      ).join("");
      cellsEl.innerHTML = t.tape.map((ch, i) =>
        `<div class="tm-cell${i === t.head ? " current" : ""}${ch === "⊔" ? " blank" : ""}" data-i="${i}" title="点击把这格设为头位">${esc(ch)}</div>`
      ).join("");

      const u = t.tape.slice(0, t.head).join("");
      const v = t.tape.slice(t.head).join("") || "⊔";
      $("#ytmConfig").innerHTML = `格局：<b>${esc(u || "ε")}</b><span style="color:var(--accent);font-weight:700">${esc(t.state)}</span><b>${esc(v)}</b>　<span class="muted">（q 不在纸带上，只是头位标记）</span>`;
      $("#ytmStatus").innerHTML = t.last || "选一个例子，点「单步」。";
      $("#ytmLog").innerHTML = t.log
        .map((c, i) => `<span class="cfg${i === t.log.length - 1 ? " last" : ""}">${esc(c)}</span>`)
        .join(" ⇒ ");
    }
    function setPreset(k) {
      stop();
      const p = PRESETS[k];
      t = { tape: p.tape.split(""), head: p.head, state: p.state, halted: false, log: [], last: "" };
      t.log.push(cfg());
      t.last = p.note + ` 起始配置：${cfg()}。`;
      $$("#ytmPresets .chip").forEach(c => c.classList.toggle("on", c.dataset.y === k));
      render();
    }
    function step() {
      if (timer) { clearTimeout(timer); timer = null; }
      if (!t || t.halted) return false;
      const sym = t.tape[t.head] || "⊔";
      const rule = DELTA[t.state] && DELTA[t.state][sym];
      if (!rule) {
        t.halted = true;
        t.last = `δ(${t.state}, ${sym}) 没有定义：机器停住，没有进入接受或拒绝态。`;
        render();
        return true;
      }
      const [ns, wr, mv] = rule;
      const old = t.state;
      const atLeft = t.head === 0 && mv === "L";
      const atRight = t.head === t.tape.length - 1 && mv === "R";
      t.tape[t.head] = wr;
      t.state = ns;
      if (mv === "L") {
        if (t.head > 0) t.head--;
      } else {
        t.head++;
        if (t.head >= t.tape.length) t.tape.push("⊔");
      }
      t.log.push(cfg());
      t.last = `δ(${old}, ${sym}) = (${ns}, ${wr}, ${mv})：读 ${sym}，写 ${wr}，${mv === "L" ? "左移" : "右移"}${atLeft ? "（左端：头留在原地）" : ""}${atRight ? "（右端：右边补空白 ⊔）" : ""}。`;
      render();
      return true;
    }
    function run() {
      if (timer) return;
      const tick = () => {
        timer = null;
        if (!t || t.halted) return;
        step();
        if (t && !t.halted) timer = setTimeout(tick, motionOK() ? 620 : 0);
      };
      tick();
    }

    $("#ytmStep").addEventListener("click", step);
    $("#ytmRun").addEventListener("click", run);
    $("#ytmReset").addEventListener("click", () => setPreset($("#ytmPresets .chip.on")?.dataset.y || "basic"));
    $("#ytmPresets").addEventListener("click", e => {
      const b = e.target.closest("[data-y]");
      if (b) setPreset(b.dataset.y);
    });
    cellsEl.addEventListener("click", e => {
      const c = e.target.closest("[data-i]");
      if (!c) return;
      stop();
      t.head = parseInt(c.dataset.i, 10);
      t.last = `手动把头移到第 ${t.head + 1} 格（这不是一次计算步）。`;
      render();
    });

    setPreset("basic");
  })();

  /* ============================================================
     2. M1 核对器
     ============================================================ */
  (function m1Lab() {
    const strip = $("#m1Strip");
    if (!strip) return;
    let m = null;
    let timer = null;

    function stop() { if (timer) { clearTimeout(timer); timer = null; } }
    function reset() {
      stop();
      const v = ($("#m1Input").value || "").replace(/[^01#]/g, "").slice(0, 16);
      $("#m1Input").value = v;
      const chars = v.split("");
      const hashes = [];
      chars.forEach((c, i) => { if (c === "#") hashes.push(i); });
      m = {
        chars, hashes, hash: hashes.length ? hashes[0] : -1,
        leftLen: hashes.length ? hashes[0] : 0,
        rightLen: hashes.length ? chars.length - hashes[0] - 1 : 0,
        i: 0, crossedL: new Set(), crossedR: new Set(),
        halted: false, dead: false, status: ""
      };
      if (hashes.length === 0) m.status = "准备：从左往右扫，先找 #。";
      else if (hashes.length > 1) m.status = "准备：输入里有多个 #，不是 w#w；走一步就会拒绝。";
      else m.status = `准备：左段 ${m.leftLen} 格，右段 ${m.rightLen} 格；逐对比对。`;
      $$("#m1Presets .chip").forEach(c => c.classList.toggle("on", c.dataset.m1 === v));
      render();
    }
    function render() {
      strip.innerHTML = m.chars.map((ch, idx) => {
        const li = idx < m.hash ? idx : -1;
        const ri = idx > m.hash ? idx - m.hash - 1 : -1;
        const crossed = (li >= 0 && m.crossedL.has(li)) || (ri >= 0 && m.crossedR.has(ri));
        let cls = "m1-cell";
        if (idx === m.hash) cls += " hash";
        if (crossed) cls += " crossed";
        if (!m.halted && m.hash >= 0 && m.i < m.leftLen && m.i < m.rightLen && (li === m.i || ri === m.i)) cls += " pair";
        if (m.dead && (li === m.i || ri === m.i)) cls += " dead";
        return `<div class="${cls}" title="原字符 ${esc(ch)}">${esc(crossed ? "x" : ch)}</div>`;
      }).join("");
      $("#m1Meta").innerHTML = `<span>左段 <b>${m.leftLen}</b> 格</span><span>右段 <b>${m.rightLen}</b> 格</span><span>已核对 <b>${m.i}</b> 对</span>`;
      $("#m1Status").innerHTML = m.status;
    }
    function step() {
      if (timer) { clearTimeout(timer); timer = null; }
      if (!m || m.halted) return false;
      if (m.hashes.length !== 1) {
        m.halted = true;
        m.status = m.hashes.length === 0
          ? "拒绝 ✗：一路扫到空白也没找到 #。"
          : "拒绝 ✗：输入里有多个 #，不是 w#w。";
        render();
        return true;
      }
      if (m.i >= m.leftLen && m.i >= m.rightLen) {
        m.halted = true;
        m.status = "接受 ✓：全部配对，右边也没有剩余。";
        render();
        return true;
      }
      if (m.i >= m.rightLen) {
        m.halted = true;
        m.status = `拒绝 ✗：右段先没了，左段还剩 ${m.leftLen - m.i} 个符号。`;
        render();
        return true;
      }
      if (m.i >= m.leftLen) {
        m.halted = true;
        m.status = `拒绝 ✗：左段已划完，右段还剩 ${m.rightLen - m.i} 个符号。`;
        render();
        return true;
      }

      const l = m.chars[m.i];
      const r = m.chars[m.hash + 1 + m.i];
      if (l !== r) {
        m.halted = true;
        m.dead = true;
        m.status = `拒绝 ✗：第 ${m.i + 1} 对，左 ${l} ≠ 右 ${r}。`;
        render();
        return true;
      }

      m.crossedL.add(m.i);
      m.crossedR.add(m.i);
      m.i++;
      m.status = `第 ${m.i} 对：左 ${l} 与右 ${r} 相同 → 两边划掉。`;

      if (m.i >= m.rightLen && m.i >= m.leftLen) {
        m.halted = true;
        m.status = "接受 ✓：全部配对，右边也没有剩余。";
      } else if (m.i >= m.rightLen) {
        m.halted = true;
        m.status = `拒绝 ✗：右段先没了，左段还剩 ${m.leftLen - m.i} 个符号。`;
      } else if (m.i >= m.leftLen) {
        m.halted = true;
        m.status = `拒绝 ✗：左段已划完，右段还剩 ${m.rightLen - m.i} 个符号。`;
      }
      render();
      return true;
    }
    function run() {
      if (timer) return;
      const tick = () => {
        timer = null;
        if (!m || m.halted) return;
        step();
        if (m && !m.halted) timer = setTimeout(tick, motionOK() ? 620 : 0);
      };
      tick();
    }

    $("#m1Step").addEventListener("click", step);
    $("#m1Run").addEventListener("click", run);
    $("#m1Reset").addEventListener("click", reset);
    $("#m1Input").addEventListener("input", reset);
    $("#m1Presets").addEventListener("click", e => {
      const b = e.target.closest("[data-m1]");
      if (!b) return;
      $("#m1Input").value = b.dataset.m1;
      reset();
    });

    reset();
  })();

  /* ============================================================
     3. 三种结局演示
     ============================================================ */
  (function outcomeLab() {
    const clock = $("#tmClock");
    if (!clock) return;
    const verdict = $("#tmVerdict");
    let mode = "rec";
    let tcase = "in";
    let timer = null;
    let gen = 0;
    let steps = 0;
    let lastOutcome = "";

    function stopTimer() { gen++; if (timer) { clearTimeout(timer); timer = null; } }
    function idle(msg) {
      lastOutcome = "";
      clock.className = "tm-clock";
      clock.innerHTML = `<span class="big">待机</span><span class="small muted">${esc(msg)}</span>`;
      verdict.textContent = "";
    }
    function outcome(kind, big, why) {
      lastOutcome = kind;
      clock.className = "tm-clock " + kind;
      clock.innerHTML = `<span class="big">${big}</span><span class="small muted">${esc(why)}</span>`;
      verdict.innerHTML = esc(why);
    }

    $$("#tmMode .chip").forEach(b => b.addEventListener("click", () => {
      stopTimer();
      mode = b.dataset.mode;
      $$("#tmMode .chip").forEach(x => x.classList.toggle("on", x === b));
      idle("机器已切换。选输入，再点运行。");
    }));
    $$("#tmCase .chip").forEach(b => b.addEventListener("click", () => {
      stopTimer();
      tcase = b.dataset.case;
      $$("#tmCase .chip").forEach(x => x.classList.toggle("on", x === b));
      idle("输入已切换。选机器，再点运行。");
    }));

    $("#tmRun").addEventListener("click", () => {
      stopTimer();
      const my = gen;
      steps = 0;
      lastOutcome = "";
      if (mode === "dec") {
        clock.className = "tm-clock";
        clock.innerHTML = `<span class="big"><span class="spin"></span>判定中</span><span class="small muted">decider 对每个输入都会停机。</span>`;
        timer = setTimeout(() => {
          if (my !== gen) return;
          if (tcase === "in") outcome("good", "接受 ✓", "decider 对所有输入都停机：这个串在语言里，进入 q_accept。");
          else outcome("bad", "拒绝 ✗", "decider 对所有输入都停机：这个串不在语言里，进入 q_reject。");
        }, motionOK() ? 700 : 0);
      } else if (mode === "rec" && tcase === "in") {
        clock.className = "tm-clock";
        clock.innerHTML = `<span class="big"><span class="spin"></span>运行中</span><span class="small muted">识别器保证语言内的串会被接受。</span>`;
        timer = setTimeout(() => {
          if (my !== gen) return;
          outcome("good", "接受 ✓", "这个串在语言里；识别器迟早会接受它。");
        }, motionOK() ? 700 : 0);
      } else {
        const why = mode === "loop"
          ? "这台坏机器对任何输入都不停机。"
          : "识别器只保证语言内的串被接受；语言外的串可以 reject，也可以永远 loop。";
        clock.className = "tm-clock loop";
        const tick = () => {
          if (my !== gen) return;
          steps++;
          clock.innerHTML = `<span class="big"><span class="spin"></span>已跑 ${steps} 步</span><span class="small muted">仍在运行…没有 accept / reject</span>`;
          verdict.innerHTML = esc(why) + (steps > 6 ? " 你等得再久，也无法仅凭等待判断它是死循环还是只是慢。" : "");
          timer = setTimeout(tick, motionOK() ? 220 : 60);
        };
        tick();
      }
    });

    $("#tmStop").addEventListener("click", () => {
      const wasRunning = lastOutcome === "";
      stopTimer();
      if (wasRunning) {
        clock.className = "tm-clock";
        clock.innerHTML = `<span class="big">停在这里</span><span class="small muted">它没有给出 accept / reject。</span>`;
        verdict.innerHTML = "你把它停了，但真实图灵机可能永远不停；「还没停」本身不是答案。";
      }
    });

    idle("选一种机器和一个输入，再点运行。");
  })();

  /* ============================================================
     4. 变形实验室
     ============================================================ */
  (function variantsLab() {
    const tabs = $("#vTabs");
    if (!tabs) return;

    tabs.addEventListener("click", e => {
      const b = e.target.closest("[data-vtab]");
      if (!b) return;
      const key = b.dataset.vtab;
      $$("#vTabs .chip").forEach(x => x.classList.toggle("on", x === b));
      $$("[data-vpanel]").forEach(p => { p.hidden = p.dataset.vpanel !== key; });
    });

    let merged = false;
    $("#mergeTapes").addEventListener("click", () => {
      merged = !merged;
      $("#multiTapes").hidden = merged;
      $("#singleTape").hidden = !merged;
      $("#mergeTapes").textContent = merged ? "拆回三条带" : "合并成一条带";
      $("#multiNote").textContent = merged
        ? "单带机用一个新分隔符 | 分区，把每个虚拟头所在格写成带点符号；扫一遍就能读到所有虚拟头。"
        : "每条虚拟带各有一个头（带点的格子）。单带机用一个新分隔符 | 分区，再用带点符号记住每个虚拟头的位置。";
    });

    let expanded = false;
    $("#ntmExpand").addEventListener("click", () => {
      expanded = !expanded;
      $(".ntree").classList.toggle("show2", expanded);
      $("#ntmExpand").textContent = expanded ? "收起下一层" : "展开下一层";
      $("#ntmNote").textContent = expanded
        ? "第二层已经加入待访问队列。广度优先逐层访问，不会因为某一条分支无穷而错过别的接受配置。"
        : "非确定型 TM 的计算是一棵树；确定型 TM 用广度优先搜索逐层找接受配置。";
    });

    const SEQ = ["0", "1", "00", "01", "01", "10", "11", "000", "001", "010"];
    let ei = 0;
    const seen = [];
    function renderEnum() {
      const out = $("#enumOut");
      if (!seen.length) { out.innerHTML = `<span class="muted">还没有输出</span>`; return; }
      out.innerHTML = seen.map((s, i) =>
        `<span class="enum-chip${seen.slice(0, i).includes(s) ? " dup" : ""}" title="枚举器允许重复打印">${esc(s)}</span>`
      ).join("");
    }
    $("#enumNext").addEventListener("click", () => {
      seen.push(SEQ[ei % SEQ.length]);
      ei++;
      renderEnum();
    });
    $("#enumReset").addEventListener("click", () => { seen.length = 0; ei = 0; renderEnum(); });
    renderEnum();
  })();
})();
