/* ---------- course home: sources ---------- */
(function () {
  "use strict";

  window.SOURCES = {
    courseMap: {
      page: 15,
      title: "课程主线：4 类形式语言与 4 种自动机",
      quote: `课程内容
主线：4 类形式语言 和 4 种自动机
上下文有关语言 / 上下文有关文法 / 线性有界自动机
正则语言 / 正则文法 / 有限自动机 / 正则表达式 / 泵引理
上下文无关语言 / 上下文无关文法 / 下推自动机 / 泵引理
递归可枚举语言 / 短语结构文法 / 图灵机 / 邱奇-图灵论题`,
      zh: `整门课的主线是 4 类形式语言与 4 种自动机的对应：正则↔有限自动机，上下文无关↔下推自动机，上下文有关↔线性有界自动机，递归可枚举↔图灵机。`
    },
    chomsky: {
      page: 145,
      deck: "第 2 章",
      title: "乔姆斯基分类：0–3 型文法",
      quote: `本章总结
0 型文法 – 短语结构文法
1 型文法 – 上下文有关文法
2 型文法 – 上下文无关文法
3 型文法 – 正则文法`,
      zh: `乔姆斯基谱系把文法从宽到窄分成 0–3 型：0 型限制最少、能力最强，3 型限制最多、能力最窄。编号越小，管得越宽。`
    },
    dfaPump: {
      page: 143,
      deck: "第 3 章 Part 2",
      title: "为什么有限自动机认不出 0ⁿ1ⁿ",
      quote: `The language B = {0n 1n | n ≥ 0}
The machine seems to need to remember how many 0s have been seen so far as it reads the input.
Because the number of 0s isn't limited, the machine will have to keep track of an unlimited number of possibilities.
But it cannot do so with any finite number of states.`,
      zh: `要认 0ⁿ1ⁿ，机器得记住已经读了多少个 0；n 没有上限，而有限状态数固定，所以 DFA 做不到。`
    },
    pdaStack: {
      page: 12,
      deck: "第 4 章 Part 2",
      title: "栈给 PDA 额外的记忆",
      quote: `PDA can write symbols on the stack and read them back later.
Writing a symbol "pushes down" all the other symbols on the stack.
all access to the stack may be done only at the top: "last in, first out"
A stack can hold an unlimited amount of information.
the language {0n 1n | n ≥ 0}
    a DFA/NFA is unable to recognize it.
    A PDA is able to recognize it.`,
      zh: `PDA 在 NFA 之外多了一个栈；栈只能从顶端读写，后进先出，但容量不限。因此 PDA 能认 0ⁿ1ⁿ，DFA/NFA 不能。`
    },
    recognizer: {
      page: 44,
      deck: "第 5 章",
      title: "识别器可能循环，判定器一定停机",
      quote: `A Turing machine M can fail to accept an input by entering the qreject state and rejecting, or by looping
Sometimes distinguishing a machine that is looping from one that is merely taking a long time is difficult.
For this reason, we prefer Turing machines that halt on all inputs; such machines never loop.
These machines are called deciders because they always make a decision to accept or reject.`,
      zh: `图灵机不接受输入有两种方式：进入拒绝状态，或者一直循环。识别器允许循环；判定器保证在所有输入上都停机，并给出接受或拒绝。`
    },
    regexToNfa: {
      page: 76,
      deck: "第 3 章 Part 2",
      title: "正则表达式 → NFA",
      quote: `Equivalence With Finite Automata
引理
If a language is described by a regular expression, then it is regular.`,
      zh: `如果一个语言能由正则表达式描述，它就是正则语言；证明办法是把正则表达式转成 NFA。`
    },
    dfaToRegex: {
      page: 113,
      deck: "第 3 章 Part 2",
      title: "DFA → 正则表达式",
      quote: `Equivalence With Finite Automata
引理
If a language is regular, then it is described by a regular expression.
Proof idea
Because A is regular, it is accepted by a DFA.
A procedure for converting DFAs into equivalent regular expressions.`,
      zh: `反过来也成立：正则语言一定能用正则表达式描述；证明办法是把 DFA 转成等价的正则表达式。两个方向合起来，DFA、NFA、正则表达式、正则文法描述同一类语言。`
    }
  };
})();
