# 第 4 章 上下文无关语言

## (Part 2 of 2)

王 鑫

wangx@tju.edu.cn

天津大学 智能与计算学部

![](images/226fada931ee98824a5c72fb431d109107a5f09b2c731138c8f8879de14410ab.jpg)

## Outline

![](images/0412c9047f065a8875a0e69e5f5e1508faf18f2b60c5be21ad99ad02723d90eb.jpg)

1 Context-Free Grammars

![](images/46637204545aec321cf6dbce4042bbc795e2af0ae03b180b6bfe2b2fb2d647c1.jpg)

2 Pushdown Automata

![](images/6b59fa4532b7290c5e60d87a4adae778f886c37e831cec992d4c870ccc513bb4.jpg)

3 Non-Context-Free Languages

## Context-Free Languages

regular languages 正则语言

finite automata: DFA / NFA

regular expressions

some simple languages, such as $\{ 0 ^ { n } 1 ^ { n } \mid n \geq 0 \}$ , are not regular languages.

## Context-Free Languages

## regular languages 正则语言

finite automata: DFA / NFA

regular expressions

some simple languages, such as $\{ 0 ^ { n } 1 ^ { n } \mid n \geq 0 \}$ , are not regular languages.

## context-free languages 上下文无关语言

pushdown automata 下推自动机

first used in the study of human languages

in the specification and compilation of programming languages

parser

the construction of a parser from a context-free grammar

![](images/e0113d95998c531c8873b1c79708a85513b58d440211e672f050960ca6f5c58b.jpg)

## Outline

## 1 Context-Free Grammars

Formal Definition of a Context-Free Grammar

Examples of a Context-Free Grammar

Designing Context-Free Grammars

Ambiguity

Chomsky Normal Form

## 2 Pushdown Automata

3 Non-Context-Free Languages

![](images/3176afca70b431a98d852006032d25ee67537bb8343f402431f9781412596345.jpg)

## Outline

![](images/badde730dee4c161fde8677be1846373383f8597d68e04b5f455db7efd920967.jpg)

## Context-Free Grammars

## 2 Pushdown Automata

Formal Definition of a Pushdown Automaton

Examples of Pushdown Automata

Equivalence With Context-Free Grammars

![](images/67803ad817f597991c509b724a03c751ae865e15433a8466da49bec3975fb380.jpg)

## 3 Non-Context-Free Languages

## Pushdown Automata 下推自动机

Pushdown Automata (PDA): we introduce a new type of computationa model.

like NFA but have an extra component called a stack.

## Pushdown Automata 下推自动机

Pushdown Automata (PDA): we introduce a new type of computationa model.

like NFA but have an extra component called a stack.

the stack provides additional memory beyond the finite amount available in the control.

## Pushdown Automata 下推自动机

Pushdown Automata (PDA): we introduce a new type of computational model.

like NFA but have an extra component called a stack.

the stack provides additional memory beyond the finite amount available in the control.

the stack allows PDA to recognize some nonregular languages.

PDA are equivalent in power to CFG

two options for proving that a language is context free

give either a CFG generating it (generator)

or a PDA recognizing it (recognizer)

## Pushdown Automata 下推自动机

DFA/NFA vs. PDA

![](images/a910640a2b71fcb9458efebc7dc6007b0df8bf925bf0688b8ec430ba1ddc0c37.jpg)  
Schematic of DFA/NFA

## Pushdown Automata 下推自动机

![](images/ab978485b356a8454dbdeddc610eec36a0a0b73effa02e3e467561c5dfbdf93d.jpg)  
Schematic of DFA/NFA

![](images/7ff494f8cecf5e7fc3cfee39b4f5b39371dca040900df6db70fb85781c17e4ea.jpg)  
Schematic of PDA

## Pushdown Automata 下推自动机

PDA can write symbols on the stack and read them back later.

Writing a symbol “pushes down” all the other symbols on the stack.

all access to the stack may be done only at the top: “last in, first out”

pushing: writing a symbol on the top of the stack

popping: removing a symbol on the top of the stack

A stack can hold an unlimited amount of information.

the language $\{ 0 ^ { n } 1 ^ { n } \mid n \geq 0 \}$

a DFA/NFA is unable to recognize it.

A PDA is able to recognize it.

## Pushdown Automata 下推自动机

Deterministic and nondeterministic PDA are not equivalent in power.

Nondeterministic PDA recognize certain languages that no deterministic PDA can recognize.

Recall that DFA and NFA do recognize the same class of languages.

So the pushdown automata situation is diferent.

We focus on nondeterministic PDA because these automata are equivalent in power to CFG.

## Formal Definition of a Pushdown Automaton

定义 (PDA (下推自动机))

## Formal Definition of a Pushdown Automaton

## 定义 (PDA (下推自动机))

A pushdown automaton (PDA) is a 6-tuple (Q, Σ, Γ, δ, q , F), where

## Formal Definition of a Pushdown Automaton

## 定义 (PDA (下推自动机))

A pushdown automaton (PDA) is a 6-tuple (Q, Σ, Γ, δ, q , F), where

![](images/3dfc380943b4057ec50ec170481a381313db367932835f2582b10de471b01a1a.jpg)

1 Q is a finite set of states,

## Formal Definition of a Pushdown Automaton

## 定义 (PDA (下推自动机))

A pushdown automaton (PDA) is a 6-tuple (Q, Σ, Γ, δ, q , F), where

1 Q is a finite set of states,

2 Σ is a finite set called the input alphabet,

## Formal Definition of a Pushdown Automaton

## 定义 (PDA (下推自动机))

A pushdown automaton (PDA) is a 6-tuple (Q, Σ, Γ, δ, q , F), where

1 Q is a finite set of states,

2 Σ is a finite set called the input alphabet,

3 Γ is a finite set called the stack alphabet,

## Formal Definition of a Pushdown Automaton

## 定义 (PDA (下推自动机))

A pushdown automaton (PDA) is a 6-tuple (Q, Σ, Γ, δ, q , F), where

1 Q is a finite set of states,

2 Σ is a finite set called the input alphabet,

3 Γ is a finite set called the stack alphabet,

4 $\delta : Q \times \Sigma _ { \varepsilon } \times \Gamma _ { \varepsilon }  { \mathcal { P } } ( Q \times \Gamma _ { \varepsilon } )$ is the transition function,

## Formal Definition of a Pushdown Automaton

## 定义 (PDA (下推自动机))

A pushdown automaton (PDA) is a 6-tuple (Q, Σ, Γ, δ, q , F), where

1 Q is a finite set of states,

2 Σ is a finite set called the input alphabet,

3 Γ is a finite set called the stack alphabet,

4 $\delta : Q \times \Sigma _ { \varepsilon } \times \Gamma _ { \varepsilon }  { \mathcal { P } } ( Q \times \Gamma _ { \varepsilon } )$ is the transition function,

5 $q _ { 0 } \in Q$ is the start state, and

## Formal Definition of a Pushdown Automaton

## 定义 (PDA (下推自动机))

A pushdown automaton (PDA) is a 6-tuple (Q, Σ, Γ, δ, q , F), where

1 Q is a finite set of states,

2 Σ is a finite set called the input alphabet,

3 Γ is a finite set called the stack alphabet,

4 $\delta : Q \times \Sigma _ { \varepsilon } \times \Gamma _ { \varepsilon }  { \mathcal { P } } ( Q \times \Gamma _ { \varepsilon } )$ is the transition function,

5 $q _ { 0 } \in Q$ is the start state, and

6 $F \subseteq Q$ is the set of accept states.

## Formal Definition of Computation for a PDA

A PDA $M = ( Q , \Sigma , \Gamma , \delta , q _ { 0 } , F )$ computes as follows.

It accepts input w if w can be written as $w = a _ { 1 } a _ { 2 } \cdot \cdot \cdot a _ { m }$ , where $a _ { i } \in \Sigma _ { \varepsilon }$ and

## Formal Definition of Computation for a PDA

A PDA $M = ( Q , \Sigma , \Gamma , \delta , q _ { 0 } , F )$ computes as follows.

It accepts input w if w can be written as $w = a _ { 1 } a _ { 2 } \cdot \cdot \cdot a _ { m }$ , where $a _ { i } \in \Sigma _ { \varepsilon }$ and

sequences of states $r _ { 0 } , r _ { 1 } , \ldots , r _ { m } \in Q$ and strings $s _ { 0 } , s _ { 1 } , \ldots , s _ { m } \in \Gamma ^ { * }$ exist that satisfy the following three conditions.

## Formal Definition of Computation for a PDA

A PDA $M = ( Q , \Sigma , \Gamma , \delta , q _ { 0 } , F )$ computes as follows.

It accepts input w if w can be written as $w = a _ { 1 } a _ { 2 } \cdot \cdot \cdot a _ { m }$ , where $a _ { i } \in \Sigma _ { \varepsilon }$ and

sequences of states $r _ { 0 } , r _ { 1 } , \ldots , r _ { m } \in Q$ and strings $s _ { 0 } , s _ { 1 } , \ldots , s _ { m } \in \Gamma ^ { * }$ exist that satisfy the following three conditions.

The strings $s _ { i }$ represent the sequence of stack contents that M has on the accepting branch of the computation.

## Formal Definition of Computation for a PDA

A PDA $M = ( Q , \Sigma , \Gamma , \delta , q _ { 0 } , F )$ computes as follows.

It accepts input w if w can be written as $w = a _ { 1 } a _ { 2 } \cdot \cdot \cdot a _ { m }$ , where $a _ { i } \in \Sigma _ { \varepsilon }$ and

sequences of states $r _ { 0 } , r _ { 1 } , \ldots , r _ { m } \in Q$ and strings $s _ { 0 } , s _ { 1 } , \ldots , s _ { m } \in \Gamma ^ { * }$ exist that satisfy the following three conditions.

The strings $s _ { i }$ represent the sequence of stack contents that M has on the accepting branch of the computation.

1 $r _ { 0 } = q _ { 0 }$ and $s _ { 0 } = \varepsilon$

## Formal Definition of Computation for a PDA

A PDA $M = ( Q , \Sigma , \Gamma , \delta , q _ { 0 } , F )$ computes as follows.

It accepts input w if w can be written as $w = a _ { 1 } a _ { 2 } \cdot \cdot \cdot a _ { m }$ , where $a _ { i } \in \Sigma _ { \varepsilon }$ and

sequences of states $r _ { 0 } , r _ { 1 } , \ldots , r _ { m } \in Q$ and strings $s _ { 0 } , s _ { 1 } , \ldots , s _ { m } \in \Gamma ^ { * }$ exist that satisfy the following three conditions.

The strings $s _ { i }$ represent the sequence of stack contents that M has on the accepting branch of the computation.

1 $r _ { 0 } = q _ { 0 }$ and $s _ { 0 } = \varepsilon$

2 For $i = 0 , \ldots , m - 1$ , we have $( r _ { i + 1 } , b ) \in \delta ( r _ { i } , a _ { i + 1 } , a )$ , where $s _ { i } = a t$ and $s _ { i + 1 } = b t$ for some a, $b \in \Gamma _ { \varepsilon }$ and $t \in \Gamma ^ { * }$

## Formal Definition of Computation for a PDA

A PDA $M = ( Q , \Sigma , \Gamma , \delta , q _ { 0 } , F )$ computes as follows.

It accepts input w if w can be written as $w = a _ { 1 } a _ { 2 } \cdot \cdot \cdot a _ { m }$ , where $a _ { i } \in \Sigma _ { \varepsilon }$ and

sequences of states $r _ { 0 } , r _ { 1 } , \ldots , r _ { m } \in Q$ and strings $s _ { 0 } , s _ { 1 } , \ldots , s _ { m } \in \Gamma ^ { * }$ exist that satisfy the following three conditions.

The strings $s _ { i }$ represent the sequence of stack contents that M has on the accepting branch of the computation.

1 $r _ { 0 } = q _ { 0 }$ and $s _ { 0 } = \varepsilon$

2 For $i = 0 , \ldots , m - 1$ , we have $( r _ { i + 1 } , b ) \in \delta ( r _ { i } , a _ { i + 1 } , a )$ , where $s _ { i } = a t$ and $s _ { i + 1 } = b t$ for some a, $b \in \Gamma _ { \varepsilon }$ and $t \in \Gamma ^ { * }$

3 $r _ { m } \in F$

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
Let $M_1$ be $(Q, \Sigma, \Gamma, \delta, q_1, F)$, where
$Q = \{q_1, q_2, q_3, q_4\}$ $\Sigma = \{0, 1\}$ $\Gamma = \{0, \$\}$ $F = \{q_1, q_4\}$, and
$\delta$ is given by the following table, wherein blank entries signify $\emptyset$
</div>

## Examples of Pushdown Automata

## 例 (PDA M<sub>1</sub> recognizes the language $( 1 ) \angle A = \angle C = \angle C A$

## Examples of Pushdown Automata

## 例 (PDA M<sub>1</sub> recognizes the language $[ 1 0 , 1 0 , 1 ] \times 1 0 = 1 0 0$

Let $M _ { 1 }$ be $( Q , \Sigma , \Gamma , \delta , q _ { 1 } , F )$ , where

$$
Q = \{q _ {1}, q _ {2}, q _ {3}, q _ {4} \}
$$

$$
\Sigma = \{0, 1 \}
$$

$$
\Gamma = \{0, \}
$$

$$
F = \{q _ {1}, q _ {4} \}
$$

δ is given by the following table, wherein blank entries signify ∅

<table><tr><td rowspan="2">Input:Stack:</td><td colspan="3">0</td><td colspan="3">1</td><td colspan="3"> $\varepsilon$ </td></tr><tr><td>0</td><td>$</td><td> $\varepsilon$ </td><td>0</td><td>$</td><td> $\varepsilon$ </td><td>0</td><td>$</td><td> $\varepsilon$ </td></tr><tr><td> $q_{1}$ </td><td colspan="8"></td><td> $\{(q_{2}, \$)\}$ </td></tr><tr><td> $q_{2}$ </td><td colspan="2"></td><td> $\{(q_{2}, 0)\}$ </td><td colspan="6"> $\{(q_{3}, \varepsilon)\}$ </td></tr><tr><td> $q_{3}$ </td><td colspan="3"></td><td colspan="3"> $\{(q_{3}, \varepsilon)\}$ </td><td colspan="3"> $\{(q_{4}, \varepsilon)\}$ </td></tr><tr><td> $q_{4}$ </td><td colspan="9"></td></tr></table>

## Examples of Pushdown Automata

## 例 (PDA M<sub>1</sub> recognizes the language $[ 1 0 \times 1 0 0 ] \times 1 0 = 1 0 0 0$

Let $M _ { 1 }$ be $( Q , \Sigma , \Gamma , \delta , q _ { 1 } , F )$ , where

$$
Q = \{q _ {1}, q _ {2}, q _ {3}, q _ {4} \}
$$

$\Sigma = \{ 0 , 1 \} \ \Gamma = \{ 0 , \mathfrak { G } \} \ F = \{ q _ { 1 } , q _ { 4 } \}$ , and

State diagram for the PDA $M _ { 1 }$

## Examples of Pushdown Automata

## 例 (PDA M<sub>1</sub> recognizes the language $[ 1 0 \times 1 0 0 ] \times 1 0 = 1 0 0 0$

Let $M _ { 1 }$ be $( Q , \Sigma , \Gamma , \delta , q _ { 1 } , F )$ , where

$$
Q = \{q _ {1}, q _ {2}, q _ {3}, q _ {4} \}
$$

$\Sigma = \{ 0 , 1 \} \ \Gamma = \{ 0 , \mathfrak { G } \} \ F = \{ q _ { 1 } , q _ { 4 } \}$ , and

State diagram for the PDA $M _ { 1 }$

![](images/e2e0622cfe01711afe2d688e5a698dfc910e2a36a4118248359da86d69420223.jpg)

## Examples of Pushdown Automata

## 例 (PDA M<sub>2</sub>)

A pushdown automaton that recognizes the language

$$
\left\{a ^ {i} b ^ {j} c ^ {k} \mid i, j, k \geq 0 \text { and } i = j \text { or } i = k \right\}
$$

## Examples of Pushdown Automata

## 例 (PDA M<sub>2</sub>)

A pushdown automaton that recognizes the language

$$
\left\{a ^ {i} b ^ {j} c ^ {k} \mid i, j, k \geq 0 \text { and } i = j \text { or } i = k \right\}
$$

![](images/cb1e061dc8e300f86eccd121477419c9ac26c6b4e48b74a386a9db33b10f1c7b.jpg)

## Examples of Pushdown Automata

## 例 (PDA M<sub>3</sub>)

A pushdown automaton that recognizes the language

$$
\{w w ^ {\mathcal {R}} \mid w \in \{0, 1 \} ^ {*} \}
$$

## Examples of Pushdown Automata

## 例 (PDA M<sub>3</sub>)

A pushdown automaton that recognizes the language

$$
\{w w ^ {\mathcal {R}} \mid w \in \{0, 1 \} ^ {*} \}
$$

![](images/7dc3e634a7cf7c02ff03aabda3703a31171aa214bde0421470c77e4055bbf906.jpg)

## Equivalence With Context-Free Grammars

## 定理

A language is context free if and only if some pushdown automaton recognizes it.

## Equivalence With Context-Free Grammars

## 定理

A language is context free if and only if some pushdown automaton recognizes it.

## 引理

Ifa language is context free, then some pushdown automaton recognizes it.

## Equivalence With Context-Free Grammars

## 定理

A language is context free if and only if some pushdown automaton recognizes it.

## 引理

Ifa language is context free, then some pushdown automaton recognizes it.

## 引理

Ifa pushdown automaton recognizes some language, then it is context free.

## Equivalence With Context-Free Grammars

## 推论

Every regular language is context free.

## Equivalence With Context-Free Grammars

## 推论

Every regular language is context free.

![](images/0ab3b290c4f620d6a1e332200abbc44b0c45d062a288d5f7ae447add7b5424b2.jpg)

context-free languages

regular languages

![](images/1144ba6474f7852b2db72b3e279c6cc53fcc87516d62621d4dceafad0b46b997.jpg)

## Outline

1 Context-Free Grammars

![](images/1c7243523d873ca487e60b1a8c6ff760fb2163a46802833303782f6d9fc7e30f.jpg)

Pushdown Automata

![](images/5a872cc65a5d47d02e4fe7533f86f944f10e8013e63bb12e6e5d91eee1eafbc9.jpg)

## 3 Non-Context-Free Languages

The Pumping Lemma for Context-Free Languages

## The Pumping Lemma for Context-Free Languages

## 定理 (Pumping lemma for context-free languages 泵引理)

If A is a context-free language, then there is a number p (the pumping length) where, if s is any string in A of length at least p, then s may be divided into five pieces, s = uvxyz, satisfying the conditions:

## The Pumping Lemma for Context-Free Languages

## 定理 (Pumping lemma for context-free languages 泵引理)

If A is a context-free language, then there is a number p (the pumping length) where, if s is any string in A of length at least p, then s may be divided into five pieces, s = uvxyz, satisfying the conditions:

1 for each $i \geq 0 , \ u v ^ { i } x y ^ { i } z \in A$

## The Pumping Lemma for Context-Free Languages

## 定理 (Pumping lemma for context-free languages 泵引理)

If A is a context-free language, then there is a number p (the pumping length) where, if s is any string in A of length at least p, then s may be divided into five pieces, s = uvxyz, satisfying the conditions:

1 for each $i \geq 0$ , $u v ^ { i } x y ^ { i } z \in A$ ,

![](images/2c53661db3e43c1625ee88757a3dd207dd324a004174bb005961c9c250114a3f.jpg)

2 $| v y | > 0$ , and

## The Pumping Lemma for Context-Free Languages

## 定理 (Pumping lemma for context-free languages 泵引理)

```txt
If A is a context-free language, then there is a number p (the pumping length) where, if s is any string in A of length at least p, then s may be divided into five pieces, s = uvxyz, satisfying the conditions:
```

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
① for each  $i \geq 0$ ,  $uv^{i}xy^{i}z \in A$ ,
</div>

```txt
② |vy| > 0, and
```

```txt
③ |vxy| ≤ p.
```