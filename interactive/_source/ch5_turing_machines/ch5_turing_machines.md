# 第 5 章 邱奇-图灵论题

王 鑫

wangx@tju.edu.cn

天津大学 智能与计算学部

![](images/fa3204993b973c74cca39d2416e1f4d9c59b6d38e58bcda43079289d39b31664.jpg)

## Outline

![](images/24700ab37e628148500b8891ab992847f271c49120d26c8f82e4ca3160afeaf5.jpg)

Turing Machines

![](images/e6806c5ce3f4d3c2df7910a9db6a2104e8edd6db154ae1325daa5888b3afee77.jpg)

2 Variants of Turing Machines

![](images/d6731ab09c159503d6f0d81819617e81278deef902b9aad0835a26299f839626.jpg)

3 The Definition of Algorithm

![](images/583dcac96b4e66794df6ec01ee3dc4198bd1ce51ffaf53ff3a2ccf8a47dbb02a.jpg)

## Outline

## 1 Turing Machines

Formal Definition of a Turing Machine

Examples of Turing Machines

![](images/12a14282e87adf7d8e6b4dc1b50df6d5ef01fcf2d63d7416422e4eff9c98f7ba.jpg)

2 Variants of Turing Machines

![](images/7b3cf1d35b7d1dc7434a304a71b8145ad649dd560e49db7339391a51f8e8b519.jpg)

3 The Definition of Algorithm

## Turing Machines

## Turing machine 图灵机

first proposed by Alan Turing in 1936

## Turing Machines

## Turing machine 图灵机

first proposed by Alan Turing in 1936

a much more powerful model than DFA/NFA and PDA

## Turing Machines

## Turing machine 图灵机

first proposed by Alan Turing in 1936

a much more powerful model than DFA/NFA and PDA

with an unlimited and unrestricted memory

## Turing Machines

## Turing machine 图灵机

first proposed by Alan Turing in 1936

a much more powerful model than DFA/NFA and PDA

with an unlimited and unrestricted memory

a much more accurate model of a general purpose computer

## Turing Machines

## Turing machine 图灵机

first proposed by Alan Turing in 1936

a much more powerful model than DFA/NFA and PDA

with an unlimited and unrestricted memory

a much more accurate model of a general purpose computer

can do everything that a real computer can do

## Turing Machines

## Turing machine 图灵机

first proposed by Alan Turing in 1936

a much more powerful model than DFA/NFA and PDA

with an unlimited and unrestricted memory

a much more accurate model of a general purpose computer

can do everything that a real computer can do

Even a Turing machine cannot solve certain problems

these problems are beyond the theoretical limits of computation

## 艾伦·图灵（Alan Turing）

![](images/8812a66795acae23fff79e119eb161b1105b434b94b447540424464f899a583a.jpg)  
艾伦·图灵（Alan Turing）  
June 23, 1912 – June 7, 1954 (aged 41)  
英国数学家、逻辑学家

“计算机科学之父”

“人工智能之父”

## Turing Machines

The Turing machine model uses an infinite tape as its unlimited memory.

It has a tape head that can read and write symbols and move around on the tape.

Initially the tape contains only the input string and is blank everywhere else.

If the machine needs to store information, it may write this information on the tape.

![](images/d27b9a195e948876f8a7e092104273ca169d82ab2601f4ebed475d0d67ae99ee.jpg)

## Turing Machines

The Turing machine model uses an infinite tape as its unlimited memory.

To read the information that it has written, the machine can move its head back over it.

The machine continues computing until it decides to produce an output.

The outputs accept and reject are obtained by entering designated accepting and rejecting states.

If it doesn’t enter an accepting or a rejecting state, it will go on forever, never halting.

![](images/57136cd4cd4dfe8bb0960a3293faf3fe36a45c3dba4e2f3e6aa0ac6ce8fc39ad.jpg)

## Turing Machines

The diferences between finite automata and Turing machines

1 A Turing machine can both write on the tape and read from it.

2 The read–write head can move both to the left and to the right.

3 The tape is infinite.

4 The special states for rejecting and accepting take efect immediately.

## Turing Machines

## 例 (Turing machine M<sub>1</sub>)

Let’s introduce a Turing machine $M _ { 1 }$ for testing membership in the language

$$
B = \{w \# w \mid w \in \{0, 1 \} ^ {*} \}
$$

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
We want $M_1$ to accept if its input is a member of $B$ and to reject otherwise.
</div>

## Turing Machines

## 例 (Turing machine M<sub>1</sub>)

$$
B = \{w \# w \mid w \in \{0, 1 \} ^ {*} \}
$$

On input string w:

1 Zig-zag across the tape to corresponding positions on either side of the $\#$ symbol to check whether these positions contain the same symbol. If they do not, or if no $\#$ is found, reject. Cross of symbols as they are checked to keep track of which symbols correspond.

## Turing Machines

## 例 (Turing machine M<sub>1</sub>)

$$
B = \{w \# w \mid w \in \{0, 1 \} ^ {*} \}
$$

On input string w:

1 Zig-zag across the tape to corresponding positions on either side of the $\#$ symbol to check whether these positions contain the same symbol. If they do not, or if no $\#$ is found, reject. Cross of symbols as they are checked to keep track of which symbols correspond.

2 When all symbols to the left of the $\#$ have been crossed of, check for any remaining symbols to the right of the $\#$ If any symbols remain, reject; otherwise, accept.

## Turing Machines

## 例 (Turing machine M<sub>1</sub>)

several nonconsecutive snapshots of $M _ { 1 } { ' }$ ’s tape after it is started on input 011000#011000.

<table><tr><td>0 1 1 0 0 0 # 0 1 1 0 0 0 ∪ ...</td></tr><tr><td>x 1 1 0 0 0 # 0 1 1 0 0 0 ∪ ...</td></tr><tr><td>x 1 1 0 0 0 # x 1 1 0 0 0 ∪ ...</td></tr><tr><td>x 1 1 0 0 0 # x 1 1 0 0 0 ∪ ...</td></tr><tr><td>x x 1 0 0 0 # x 1 1 0 0 0 ∪ ...</td></tr><tr><td>x x x x x x # x x x x x x ∪ ...</td></tr><tr><td>accept</td></tr></table>

## Formal Definition of a Turing Machine

定义 (TM (图灵机))

## Formal Definition of a Turing Machine

## 定义 (TM (图灵机))

## A Turing machine 图灵机 (TM) is a 7-tuple

(Q, Σ, Γ, δ, q<sub>0</sub>, q<sub>accept</sub>, q<sub>reject</sub>), where Q, Σ, Γ are all finite sets and

## Formal Definition of a Turing Machine

## 定义 (TM (图灵机))

## A Turing machine 图灵机 (TM) is a 7-tuple

(Q, Σ, Γ, δ, q<sub>0</sub>, q<sub>accept</sub>, q<sub>reject</sub>), where Q, Σ, Γ are all finite sets and

1 Q is the set of states,

## Formal Definition of a Turing Machine

## 定义 (TM (图灵机))

## A Turing machine 图灵机 (TM) is a 7-tuple

(Q, Σ, Γ, δ, q<sub>0</sub>, q<sub>accept</sub>, q<sub>reject</sub>), where Q, Σ, Γ are all finite sets and

1 Q is the set of states,

2 Σ is the input alphabet not containing the blank symbol ⊔,

## Formal Definition of a Turing Machine

## 定义 (TM (图灵机))

## A Turing machine 图灵机 (TM) is a 7-tuple

(Q, Σ, Γ, δ, q<sub>0</sub>, q<sub>accept</sub>, q<sub>reject</sub>), where Q, Σ, Γ are all finite sets and

1 Q is the set of states,

2 Σ is the input alphabet not containing the blank symbol ⊔,

3 Γ is the tape alphabet, where $\sqcup \in \Gamma$ and $\Sigma \subseteq \Gamma$ ,

## Formal Definition of a Turing Machine

## 定义 (TM (图灵机))

## A Turing machine 图灵机 (TM) is a 7-tuple

(Q, Σ, Γ, δ, q<sub>0</sub>, q<sub>accept</sub>, q<sub>reject</sub>), where $Q , \Sigma , \Gamma$ are all finite sets and

1 Q is the set of states,

2 $\Sigma$ is the input alphabet not containing the blank symbol ⊔,

3 Γ is the tape alphabet, where $\sqcup \in \Gamma$ and $\Sigma \subseteq \Gamma$ ,

4 $\delta : Q \times \Gamma \to Q \times \Gamma \times \{ \mathsf { L } , \mathsf { R } \}$ is the transition function,

## Formal Definition of a Turing Machine

## 定义 (TM (图灵机))

## A Turing machine 图灵机 (TM) is a 7-tuple

(Q, Σ, Γ, δ, q<sub>0</sub>, q<sub>accept</sub>, q<sub>reject</sub>), where $Q , \Sigma , \Gamma$ are all finite sets and

1 Q is the set of states,

2 $\Sigma$ is the input alphabet not containing the blank symbol ⊔,

3 Γ is the tape alphabet, where $\sqcup \in \Gamma$ and $\Sigma \subseteq \Gamma$ ,

4 $\delta : Q \times \Gamma \to Q \times \Gamma \times \{ \mathsf { L } , \mathsf { R } \}$ is the transition function,

5 $q _ { 0 } \in Q$ is the start state

## Formal Definition of a Turing Machine

## 定义 (TM (图灵机))

## A Turing machine 图灵机 (TM) is a 7-tuple

(Q, Σ, Γ, δ, q<sub>0</sub>, q<sub>accept</sub>, q<sub>reject</sub>), where $Q , \Sigma , \Gamma$ are all finite sets and

1 Q is the set of states,

2 Σ is the input alphabet not containing the blank symbol ⊔,

3 Γ is the tape alphabet, where $\sqcup \in \Gamma$ and $\Sigma \subseteq \Gamma$ ,

4 $\delta : Q \times \Gamma \to Q \times \Gamma \times \{ \mathsf { L } , \mathsf { R } \}$ is the transition function,

5 $q _ { 0 } \in Q$ is the start state

6 $q _ { \mathsf { a c c e p t } } \in Q$ is the accept state, and

## Formal Definition of a Turing Machine

## 定义 (TM (图灵机))

## A Turing machine 图灵机 (TM) is a 7-tuple

(Q, Σ, Γ, δ, q<sub>0</sub>, q<sub>accept</sub>, q<sub>reject</sub>), where $Q , \Sigma , \Gamma$ are all finite sets and

1 Q is the set of states,

2 Σ is the input alphabet not containing the blank symbol ⊔,

3 Γ is the tape alphabet, where $\sqcup \in \Gamma$ and $\Sigma \subseteq \Gamma$ ,

4 $\delta : Q \times \Gamma \to Q \times \Gamma \times \{ \mathsf { L } , \mathsf { R } \}$ is the transition function,

5 $q _ { 0 } \in Q$ is the start state

6 $q _ { \mathsf { a c c e p t } } \in Q$ is the accept state, and

7 $q _ { \mathsf { r e j e c t } } \in Q$ is the reject state, where $q _ { \mathsf { a c c e p t } } \neq q _ { \mathsf { r e j e c t } } .$ .

## Configurations of a Turing Machine

A configuration of the Turing machine

## Configurations of a Turing Machine

A configuration of the Turing machine

the current state

## Configurations of a Turing Machine

A configuration of the Turing machine

the current state

the current tape contents

## Configurations of a Turing Machine

## A configuration of the Turing machine

the current state

the current tape contents

the current head location

## A configuration of the Turing machine

uqv

the current state is q

the current tape contents is uv

the current head location is the first symbol of v

The tape contains only blanks following the last symbol of v.

## Configurations of a Turing Machine

## A configuration of the Turing machine

the current state

the current tape contents

the current head location

## A configuration of the Turing machine

uqv

the current state is q

the current tape contents is uv

the current head location is the first symbol of v

The tape contains only blanks following the last symbol of v. 1011q 01111

## Configurations of a Turing Machine

## A configuration 格局 of the Turing machine

## A configuration of the Turing machine

the current state is q

the current tape contents is uv

the current head location is the first symbol of v

The tape contains only blanks following the last symbol of v. 1011q 01111

![](images/37375b915f93a2ca94053598a95cf309e222ce5c2deaef71dc32675c3267ceb9.jpg)

## How does a Turing machine compute

## Configuration $C _ { 1 }$ yields 产生 configuration $C _ { 2 }$

if the Turing machine can legally go from $C _ { 1 }$ to $C _ { 2 }$ in a single step.

## Formalization

Suppose that $a , b \in \Gamma , \ u , v \in \Gamma ^ { * } , \ q _ { i } , q _ { j } \in Q$

uaq bv yields uq acv

if $\delta ( q _ { i } , b ) = ( q _ { j } , c , \mathsf { L } )$

$u a q _ { i } b v$ yields uacq<sub>j</sub>v if $\delta ( q _ { i } , b ) = ( q _ { j } , c , \mathsf { R } )$

## How does a Turing machine compute

## Configuration $C _ { 1 }$ yields configuration $C _ { 2 }$

if the Turing machine can legally go from $C _ { 1 }$ to $C _ { 2 }$ in a single step.

## Formalization

Special cases occur when the head is at one of the ends.

For the left-hand end

left-moving: $q _ { i } b v$ yields $q _ { j } c v$

$\mathsf { r i g h t - m o v i n } _ { \mathsf { i } }$ g: $q _ { i } b v$ yields $c q _ { j } v$

For the right-hand end

● $u a q _ { i }$ is equivalent to $u a q _ { i } \sqcup$

## How does a Turing machine compute

## TM M on input w

start configuration: q w

accepting configuration: · · · q<sub>accept</sub> · · ·

rejecting configuration: · · · q<sub>reject</sub> · ·

Accepting and rejecting configurations are halting configurations and do not yield further configurations.

## How does a Turing machine compute

## TM M on input w

start configuration: q w

accepting configuration: · · · q<sub>accept</sub> · · ·

rejecting configuration: · · · q<sub>reject</sub> · · ·

Accepting and rejecting configurations are halting configurations and do not yield further configurations.

Because the machine is defined to halt when in q<sub>accept</sub> and q<sub>reject</sub>, we equivalently could have defined the transition function to have the more complicated form

δ : Q′ × Γ → Q × Γ × {L, R}, where Q′ = Q − {q<sub>accept</sub>, q<sub>reject</sub>}

## How does a Turing machine compute

A Turing machine M accepts input w if a sequence of configurations $C _ { 1 } , C _ { 2 } , \ldots , C _ { k }$ exists, where

● $C _ { 1 }$ is the start configuration of M on input $w$ ,

each $C _ { i }$ yields $C _ { i + 1 }$ , and

$C _ { k }$ is an accepting configuration.

The collection of strings that M accepts is the language of M, or the language recognized by M, denoted $L ( M )$

## Turing-recognizable

## 定义 (Turing-recognizable)

Call a language Turing-recognizable 图灵可识别的 if some Turing machine recognizes it.

## 定义 (Turing-recognizable)

Call a language Turing-recognizable 图灵可识别的 if some Turing machine recognizes it.

(It is called a recursively enumerable language 递归可枚举语言.) When we start a Turing machine on an input, three outcomes are possible.

1 accept

2 reject

3 loop

By loop we mean that the machine simply does not halt.

## Turing-decidable

A Turing machine M can fail to accept an input by entering the q<sub>reject</sub> state and rejecting, or by looping

## Turing-decidable

A Turing machine M can fail to accept an input by entering the q<sub>reject</sub> state and rejecting, or by looping

Sometimes distinguishing a machine that is looping from one that is merely taking a long time is dificult.

## Turing-decidable

A Turing machine M can fail to accept an input by entering the q<sub>reject</sub> state and rejecting, or by looping

Sometimes distinguishing a machine that is looping from one that is merely taking a long time is dificult.

For this reason, we prefer Turing machines that halt on all inputs; such machines never loop.

## Turing-decidable

A Turing machine M can fail to accept an input by entering the q<sub>reject</sub> state and rejecting, or by looping

Sometimes distinguishing a machine that is looping from one that is merely taking a long time is dificult.

For this reason, we prefer Turing machines that halt on all inputs; such machines never loop.

These machines are called deciders because they always make a decision to accept or reject.

## Turing-decidable

A Turing machine M can fail to accept an input by entering the q<sub>reject</sub> state and rejecting, or by looping

Sometimes distinguishing a machine that is looping from one that is merely taking a long time is dificult.

For this reason, we prefer Turing machines that halt on all inputs; such machines never loop.

These machines are called deciders because they always make a decision to accept or reject.

A decider that recognizes some language also is said to decide that language.

Turing-decidable

## Turing-decidable

These machines are called deciders because they always make a decision to accept or reject.

## Turing-decidable

These machines are called deciders because they always make a decision to accept or reject.

A decider that recognizes some language also is said to decide that language.

## Turing-decidable

These machines are called deciders because they always make a decision to accept or reject.

A decider that recognizes some language also is said to decide that language.

## 定义 (Turing-decidable)

Call a language Turing-decidable 图灵可判定的 or simply decidable 可 判定的 if some Turing machine decides it.

## Turing-decidable

These machines are called deciders because they always make a decision to accept or reject.

A decider that recognizes some language also is said to decide that language.

## 定义 (Turing-decidable)

Call a language Turing-decidable 图灵可判定的 or simply decidable 可 判定的 if some Turing machine decides it.

(It is called a recursively language 递归语言.)

## Turing-decidable

These machines are called deciders because they always make a decision to accept or reject.

A decider that recognizes some language also is said to decide that language.

## 定义 (Turing-decidable)

Call a language Turing-decidable 图灵可判定的 or simply decidable 可 判定的 if some Turing machine decides it.

(It is called a recursively language 递归语言.)

Every decidable language is Turing-recognizable.

## Relationship among the classes of languages

## 定理

Every context-free language is decidable.

## Relationship among the classes of languages

## 定理

Every context-free language is decidable.

![](images/e09135711e3e933449a30cf721f399510f18ee7eb7cdf6d2caa3abcde93fa820.jpg)

## 例 (TM M<sub>1</sub>)

![](images/42d8cb4824bb4475398b1dc8d9206e9e031b7f789d89e813492ae0ee8308ef14.jpg)

## Outline

## 2 Variants of Turing Machines

Multitape Turing Machines

Nondeterministic Turing Machines 非确定型图灵机

Enumerators

Equivalence With Other Models

## 3 The Definition of Algorithm

Multitape Turing Machines 多带图灵机

## 定理

Every multitape Turing machine has an equivalent single-tape Turing machine.

## Nondeterministic Turing Machines

$$
\bullet \delta : Q \times \Gamma \rightarrow \mathcal {P} (Q \times \Gamma \times \{\mathrm{L}, \mathrm{R} \})
$$

## 定理

Every nondeterministic Turing machine has an equivalent deterministic Turing machine.

## Enumerators 枚举器

## 定理

A language is Turing-recognizable if and only if some enumerator enumerates it.

## Outline

![](images/9a85116bae9373f996050126c4f574aad462680957c9f4c0b91569e3340c31bf.jpg)

Turing Machines

![](images/c282b76acc8b8d4b8769923b418b273b7a063cb72b430c6fa5bc98a2e3c545b1.jpg)

2 Variants of Turing Machines

![](images/3afbec729f42d5758bba61c9af067b28e8b511f1582b354573de9219c418ce33.jpg)

3 The Definition of Algorithm

Hilbert’s Problems

## Church–Turing thesis

![](images/428bdad5ca64b251a1ccd9aadc1f7736aa1967421420df2cc82f608315a2f0f3.jpg)

## The Church–Turing Thesis 邱奇-图灵论题