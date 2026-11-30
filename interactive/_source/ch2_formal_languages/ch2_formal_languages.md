# 第 2 章 形式语言基础

王 鑫

wangx AT tju.edu.cn

天津大学 智能与计算学部<sub>A1.1 Seal</sub>

![](images/0706c2bfcc2368a4fc52a12d7e92a5b7247f89e9872c95bdeedba55f9ea33099.jpg)

Colorless green ideas sleep furiously.

— Noam Chomsky

## 内容提要

![](images/df2eb48d9a6b766c019f614d3d4367ec31489d032397026f56b1bc975e64a22f.jpg)

问题的提出

![](images/7e3690991c29ee37525ba3f8e32b7b47dcb86317169646f59d15ece658ce8558.jpg)

2 形式文法与形式语言

![](images/bbd04b552aa1db980a3401c48f51186a3cef6378e399c0b329f5f98338f74785.jpg)

3 乔姆斯基分类

![](images/146cc085d6f13d625eebb28529a2dc9207fcddb4723083e8e5afe8c9a6a363e3.jpg)

## 内容提要

![](images/31fdeed9f5fa1758c2e2ab163e526b058ae2d1983c0b11f75dc59cf70065ce89.jpg)

问题的提出

2 形式文法与形式语言

3 乔姆斯基分类

## 例 (类 Pascal 语言的语句)

```txt
<语句> ::= <条件语句> | <当语句> | <复合语句> | <赋值语句>
<条件语句> ::= if <布尔表达式> then <语句> else <语句>
<当语句> ::= while <布尔表达式> do <语句>
<复合语句> ::= begin <语句表> end
<语句表> ::= <语句> | <语句> ; <语句表>
<赋值语句> ::= <变量> := <算术表达式>
<布尔表达式> ::= <算术表达式> <关系运算符> <算术表达式>
<关系运算符> ::= <| > | <= | >= | = | !=
<算术表达式> ::= <常量> | <变量> |
( <算术表达式> <算术运算符> <算术表达式> )
<算数运算符> ::= + | - | * | /
<常量> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
<变量> ::= a | b | c | d | e | f | g | h | i | g | k | l | m |
n | o | p | q | r | s | t | u | v | w | x | y | z
```

## BNF：巴科斯-瑙尔范式

巴科斯-瑙尔范式（Backus-Naur Form）

<语句> 一种语法成分，需要定义

::= “就是”

| “或者”

![](images/f41d9c1c480c8d400d1e4fb639809827c0f4f3baa6e8fc6d37735b34e0be69f9.jpg)  
John Backus

![](images/a3de3420bb8e3d0ea54c4b03ee1204881b9dc7544c562d9c20ed3b4e0d608217.jpg)  
Peter Naur

## 递归定义

<语句>是<语句表>

在<语句表>之前加上<语句>;，仍是<语句表>

除此之外，<语句表>不再包含其他形式

while $\texttt { x } < = \texttt { 5 }$ do $\textbf { x } : = \textbf { ( x + 2 ) }$

## 例

while $\texttt { x } < = \texttt { 5 }$ do $\textbf { x } : = \textbf { ( x + 2 ) }$

![](images/72a3ee47a737ffb9db88b7187fe056ccc2bf3d2574cb1f0d49564919aba286cc.jpg)

## 举例：简单英语句子的语法规则

## 例

```txt
<Sentence> → <Noun phrase><Verb phrase>
<Noun phrase> → <Article><Noun>
<Article> → the | a
<Noun> → apple | cat | man
<Verb phrase> → <Verb><Noun phrase>|<Verb>
<Verb> → eats | sings | runs
```

## 举例：简单英语句子的语法规则

## 例

```txt
<Sentence> → <Noun phrase><Verb phrase>
<Noun phrase> → <Article><Noun>
<Article> → the | a
<Noun> → apple | cat | man
<Verb phrase> → <Verb><Noun phrase>|<Verb>
<Verb> → eats | sings | runs
```

![](images/f7dc799e99bde920c228a69abf2a5e668174feb5303d056a95006b671e7b6b45.jpg)

## 内容提要

![](images/7ebe28e528c26c4c2f9b64752462d84cdf6c085bd1d5cf5916a11b1d0608d028.jpg)

问题的提出

![](images/66d86325dec842b32a51a717de0b37dfb03d9f63a143e9331bbd5328c711f647.jpg)

2 形式文法与形式语言

![](images/96673cb0a222267048ceb74d64059502a51bb84b091038535994fa20274a7f1a.jpg)

3 乔姆斯基分类

## 文法

## 定义

## 一个文法G 是一个四元组

$$
G = (V, T, P, S)
$$

其中

1 V是变元的有限集。

2 T是终结符的有限集。

3 P 是产生式的有限集，其中每个产生式都是 $\alpha  \beta$ 的形式，$\alpha \in ( V \cup T ) ^ { + }$ ，且至少有一个 V中的符号，

$\beta \in ( V \cup T ) ^ { * }$ 。α 称为产生式的左部，β 称为产生式的右部。

4 $S \in V$ ，称为文法 G 的开始符号。

## 约定

1 变元：大写拉丁字母 A，B，C，D，E 和 S，S 开始符号（除非另作说明）。

2 终结符：小写拉丁字母 $a , ~ b , ~ c , ~ d , ~ e .$ ，数字。

3 终结符串：小写拉丁字母 $u , ~ v , ~ w , ~ x , ~ y , ~ z$ 等。

4 变元和终结符共同组成的串：小写希腊字母 $\alpha , ~ \beta , ~ \gamma$ 等。

## 约定

1 变元：大写拉丁字母 $A , \ B , \ C , \ D , \ E$ 和 S，S 开始符号（除非另作说明）。

2 终结符：小写拉丁字母 $a , ~ b , ~ c , ~ d , ~ e .$ ，数字。

3 终结符串：小写拉丁字母 $u , ~ v , ~ w , ~ x , ~ y , ~ z$ 等。

4 变元和终结符共同组成的串：小写希腊字母 $\alpha , ~ \beta , ~ \gamma$ 等。

## 约定

$$
\alpha \rightarrow \beta_ {1}, \alpha \rightarrow \beta_ {2}, \dots , \alpha \rightarrow \beta_ {n}
$$

$$
\text { 缩写为: } \alpha \rightarrow \beta_ {1} \mid \beta_ {2} \mid \dots \mid \beta_ {n}
$$

<table><tr><td>例</td></tr><tr><td> $S \rightarrow 0A1 \mid 10$ </td></tr><tr><td> $0A \rightarrow 00A1$ </td></tr><tr><td> $A \rightarrow \varepsilon$ </td></tr></table>

## 例

## 写一个文法，只写出产生式集合便可

## 推导

## 定义 (直接推导)

给定文法 $G = ( V , T , P , S )$ ，定义两个字符串之间的关系 ⇒：

若 $\alpha = \alpha _ { 1 } \alpha _ { 2 } \alpha _ { 3 } , \ \gamma = \alpha _ { 1 } \beta \alpha _ { 3 }$ ，并且 $\alpha _ { 2 }  \beta$ 是 P 中的一条产生式，则有$\alpha \Rightarrow \gamma$ ，此时称由 α直接推导出 γ

## 推导

## 定义 (直接推导)

给定文法 $G = ( V , T , P , S )$ ，定义两个字符串之间的关系 ⇒：

若 $\alpha = \alpha _ { 1 } \alpha _ { 2 } \alpha _ { 3 } , \ \gamma = \alpha _ { 1 } \beta \alpha _ { 3 }$ ，并且 $\alpha _ { 2 }  \beta$ 是 P 中的一条产生式，则有$\alpha \Rightarrow \gamma$ ，此时称由 α直接推导出 γ

## 定义 (推导)

⇒ 是 (V∪T)∗ 上的二元关系。根据关系闭包的定义，可将 ⇒ 扩充为$\stackrel { * } { \Rightarrow } , \alpha \stackrel { * } { \Rightarrow } \gamma$ 称为由 α推导出 γ。

## 推导

## 定义 (直接推导)

给定文法 $G = ( V , T , P , S )$ ，定义两个字符串之间的关系 ⇒：

若 $\alpha = \alpha _ { 1 } \alpha _ { 2 } \alpha _ { 3 } , \ \gamma = \alpha _ { 1 } \beta \alpha _ { 3 }$ ，并且 $\alpha _ { 2 }  \beta$ 是 P 中的一条产生式，则有$\alpha \Rightarrow \gamma$ ，此时称由 α直接推导出 γ

## 定义 (推导)

⇒ 是 (V∪T)∗ 上的二元关系。根据关系闭包的定义，可将 ⇒ 扩充为$\stackrel { * } { \Rightarrow } , \alpha \stackrel { * } { \Rightarrow } \gamma$ 称为由 α推导出 γ。

## 定义 (句型、句子)

若有 $S \stackrel { * } { \Rightarrow } \gamma$ ，则称 γ 为句型，当 $\gamma \in \textit { T } ^ { * }$ 时，称 γ 为句子。

## 例

## 文法

例

$$
S \to 0 A 1 \mid 1 0
$$

$$
0 A \rightarrow 0 0 A 1
$$

$$
A \to \varepsilon
$$

## 有推导

例

$$
S \Rightarrow 0 A 1 \Rightarrow 0 0 A 1 1 \Rightarrow 0 0 0 A 1 1 1 \Rightarrow 0 0 0 1 1 1
$$

<sub>S</sub> ∗<sub>⇒ 000111</sub>

其中哪些是句型？哪些是句子？

## 归约

## 定义 (归约)

如果 α ⇒ γ 是由 α 到 γ 的推导，则反过来称 γ归约到 α，记作 $\gamma \Leftarrow \alpha$

## 语言

## 定义 (语言)

文法 $G = ( V , T , P , S )$ 所产生的语言记作 $L ( G )$ ，定义为：

$$
L (G) = \{w \mid S \stackrel {*} {\Rightarrow} w \quad \land \quad w \in T ^ {*} \}
$$

文法 G 产生的语言 $L ( G )$ ，就是由 G 中开始符号 S 推导出来的全体终结符串的集合，即句子的集合。

## 举例：由文法到语言

## 例

## 举例：由文法到语言

## 例

$$
S \rightarrow a S b
$$

$$
S \to a b
$$

$$
L (G)
$$

$$
L (G) = \left\{a ^ {n} b ^ {n} \mid n \geqslant 1 \right\}
$$

## 举例：由文法到语言

## 例

给定文法 $G ,$ ，它的产生式为：

$$
S \to a B \mid b A
$$

$$
A \rightarrow a \mid b A A \mid a S
$$

$$
B \rightarrow b \mid a B B \mid b S
$$

求该文法产生的语言 $L ( G )$

## 举例：由文法到语言

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
给定文法 $G$ ，它的产生式为：$S\to aB\mid bA$ $A\to a\mid bAA\mid aS$ $B\to b\mid aBB\mid bS$ 求该文法产生的语言 $L(G)$
</div>

L(G) 是由个数相等的 a 和 b（次序不限）组成的所有串的集合。

证明：板书

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
给定文法 $G$ ，它的产生式为：$S\to aB\mid bA$ $A\rightarrow a\mid bAA\mid aS$ $B\rightarrow b\mid aBB\mid bS$ 求该文法产生的语言 $L(G)$
</div>

## 举例：由文法到语言

例

## L(G) 是由个数相等的 a 和 b（次序不限）组成的所有串的集合。

证明：板书

为了证明最终的结论，我们要证明以下三个互相关联的命题：

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## 举例：由文法到语言

为了证明最终的结论，我们要证明以下三个互相关联的命题：

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳基础：

## 举例：由文法到语言

为了证明最终的结论，我们要证明以下三个互相关联的命题：

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳基础：

当 $| w | = 1$ 时，

对于命题 (1)，一方面，根据产生式，不可能有 $S \stackrel { * } { \Rightarrow } w$

另一方面，w 中不可能包含相等个数的 a 和 b

即“当且仅当”的两个方面条件都是假的，故命题 (1) 成立。

## 举例：由文法到语言

为了证明最终的结论，我们要证明以下三个互相关联的命题：

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳基础：

当 $| w | = 1$ 时，

对于命题 (1)，一方面，根据产生式，不可能有 $S \stackrel { * } { \Rightarrow } w$

另一方面，w 中不可能包含相等个数的 a 和 b

即“当且仅当”的两个方面条件都是假的，故命题 (1) 成立。为什么？

## 举例：由文法到语言

为了证明最终的结论，我们要证明以下三个互相关联的命题：

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳基础：

当 $| w | = 1$ 时，

对于命题 (1)，一方面，根据产生式，不可能有 $S \stackrel { * } { \Rightarrow } w$

另一方面，w 中不可能包含相等个数的 a 和 b

即“当且仅当”的两个方面条件都是假的，故命题 (1) 成立。为什么？对于命题 (2)(3)，只能有 $A \Rightarrow a$ 和 B⇒ b，用其他产生式都将推导出长度大于 1 的串，故命题 (2)(3) 成立。

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 |w| 进行归纳。

归纳步骤：

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

先证命题 (1)

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题（1）  
“仅当”：“$S\stackrel{*}{\Rightarrow}w$ $\Longrightarrow$ “$w$ 中包含相等个数的 $a$ 和 $b$ ”
</div>

$S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

先证命题 (1)

“仅当”： $^ { * } S \stackrel { * } { \Rightarrow } w ^ { \gg } \implies ^ { \ \ast } w$ 中包含相等个数的 a 和 $b ^ { \prime }$

由 $S \stackrel { * } { \Rightarrow } w$ ，第 1 步推导必然是 $S \Rightarrow a B$ 或 $S \Rightarrow b A$

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题（1）  
“仅当”：“$S\stackrel{*}{\Rightarrow}w\implies w$ 中包含相等个数的 $a$ 和 $b$ ”  
由 $S\stackrel{*}{\Rightarrow}w$ ，第1步推导必然是 $S\Rightarrow aB$ 或 $S\Rightarrow bA$   
若第1步推导是 $S\Rightarrow aB$ ；必然有 $w = aw_{1}$
</div>

$S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题（1）  
“仅当”：“$S\stackrel{*}{\Rightarrow}w\implies w$ 中包含相等个数的 $a$ 和 $b$ ”  
由 $S\stackrel{*}{\Rightarrow}w$ ，第1步推导必然是 $S\Rightarrow aB$ 或 $S\Rightarrow bA$   
若第1步推导是 $S\Rightarrow aB$；必然有 $w = aw_{1}$ 且 $B\stackrel{*}{\Rightarrow}w_{1}$；
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题（1）  
“仅当”：“$S\stackrel {*}{\Rightarrow}w\stackrel {*}{} \Longrightarrow$ “$w$ 中包含相等个数的 $a$ 和 $b$ ”  
由 $S\stackrel {*}{\Rightarrow}w$ ，第1步推导必然是 $S\Rightarrow aB$ 或 $S\Rightarrow bA$  
若第1步推导是 $S\Rightarrow aB$；必然有 $w = aw_{1}$ 且 $B\stackrel {*}{\Rightarrow}w_{1}$；因为 $|w_1| = k - 1$，根据归纳假设（命题(3))，$w_{1}$ 中 $b$ 的个数比 $a$ 的个数多1，
</div>

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
①  $S \stackrel{*}{\Rightarrow} w$  当且仅当 w 中包含相等个数的 a 和 b
②  $A \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 a 的个数比 b 的个数多 1
③  $B \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 b 的个数比 a 的个数多 1
</div>

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题（1）  
“仅当”：“$S\stackrel{*}{\Rightarrow}w\implies w$ 中包含相等个数的 $a$ 和 $b$ ”  
由 $S\stackrel{*}{\Rightarrow}w$ ，第1步推导必然是 $S\Rightarrow aB$ 或 $S\Rightarrow bA$  
若第1步推导是 $S\Rightarrow aB$；必然有 $w = aw_{1}$ 且 $B\stackrel{*}{\Rightarrow}w_{1}$；因为 $|w_1| = k - 1$，根据归纳假设（命题(3))，$w_{1}$ 中 $b$ 的个数比 $a$ 的个数多1，因此，$w$ 中包含相等个数的 $a$ 和 $b$  
若第1步推导是 $S\Rightarrow bA$；必然有 $w = bw_{1}$
</div>

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
①  $S \stackrel{*}{\Rightarrow} w$  当且仅当 w 中包含相等个数的 a 和 b
②  $A \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 a 的个数比 b 的个数多 1
③  $B \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 b 的个数比 a 的个数多 1
</div>

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题（1）  
“仅当”：“$S\stackrel{*}{\Rightarrow}w\implies w$ 中包含相等个数的 $a$ 和 $b$ ”由 $S\stackrel{*}{\Rightarrow}w$ ，第1步推导必然是 $S\Rightarrow aB$ 或 $S\Rightarrow bA$ 若第1步推导是 $S\Rightarrow aB$ ；必然有 $w = aw_{1}$ 且 $B\stackrel{*}{\Rightarrow}w_{1}$ 因为 $|w_1| = k - 1$ ，根据归纳假设（命题(3))，$w_{1}$ 中 $b$ 的个数比 $a$ 的个数多1，因此，$w$ 中包含相等个数的 $a$ 和 $b$ 若第1步推导是 $S\Rightarrow bA$ ；必然有 $w = bw_{1}$ 且 $A\stackrel{*}{\Rightarrow}w_{1}$
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题（1）  
“仅当”：“$S\stackrel{*}{\Rightarrow}w\implies w$ 中包含相等个数的 $a$ 和 $b$ ”  
由 $S\stackrel{*}{\Rightarrow}w$ ，第1步推导必然是 $S\Rightarrow aB$ 或 $S\Rightarrow bA$   
若第1步推导是 $S\Rightarrow aB$ ；必然有 $w = aw_{1}$ 且 $B\stackrel{*}{\Rightarrow}w_{1}$ ；因为 $|w_1| = k - 1$ ，根据归纳假设（命题(3))，$w_{1}$ 中 $b$ 的个数比 $a$ 的个数多1，因此，$w$ 中包含相等个数的 $a$ 和 $b$   
若第1步推导是 $S\Rightarrow bA$ ；必然有 $w = bw_{1}$ 且 $A\stackrel{*}{\Rightarrow}w_{1}$ ；因为 $|w_1| = k - 1$ ，根据归纳假设（命题(2))，$w_{1}$ 中 $a$ 的个数比 $b$ 的个数多1，
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题（1）  
“仅当”：“$S\stackrel {*}{\Rightarrow}w\implies w$ 中包含相等个数的 $a$ 和 $b$ ”  
由 $S\stackrel {*}{\Rightarrow}w$ ，第1步推导必然是 $S\Rightarrow aB$ 或 $S\Rightarrow bA$  
若第1步推导是 $S\Rightarrow aB$；必然有 $w = aw_{1}$ 且 $B\stackrel {*}{\Rightarrow}w_{1}$；因为 $|w_1| = k - 1$，根据归纳假设（命题(3))，$w_{1}$ 中 $b$ 的个数比 $a$ 的个数多1，因此，$w$ 中包含相等个数的 $a$ 和 $b$  
若第1步推导是 $S\Rightarrow bA$；必然有 $w = bw_{1}$ 且 $A\stackrel {*}{\Rightarrow}w_{1}$；因为 $|w_1| = k - 1$，根据归纳假设（命题(2))，$w_{1}$ 中 $a$ 的个数比 $b$ 的个数多1，因此，$w$ 中包含相等个数的 $a$ 和 $b$
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）
</div>

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

先证命题 (1)

$S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w| \leq k - 1$ 时，命题(1)(2)(3)成立。(归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题（1）  
“当”：“$w$ 中包含相等个数的 $a$ 和 $b" \Longrightarrow "S \stackrel{*}{\Rightarrow} w"$
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

先证命题 (1)

“当”： $^ { 6 6 } w$ 中包含相等个数的 a 和 $b ^ { \prime \prime } \implies \ ^ { \ast } S \stackrel { \ast } { \Rightarrow } w ^ { \prime \prime }$ ”

$w$ 的第 1 个符号只有 a 或 b 两种情况 $( | w | = k )$

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题(1)  
“当”：“$w$ 中包含相等个数的 $a$ 和 $b" \Longrightarrow "S \Rightarrow w"$ $\overline{w}$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_1$
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

先证命题 (1)

“当 $\mathit { \Pi } ^ { 5 9 } : \mathit { \Pi } ^ { 6 6 } w$ 中包含相等个数的 a 和 $b ^ { \prime \prime } \implies \ ^ { \ast } S \stackrel { \ast } { \Rightarrow } w ^ { \prime \prime }$

w 的第 1 个符号只有 $a$ 或 b 两种情况 $( | w | = k )$ ）

若 w 的第 1 个符号是 a；则 $w = a w _ { 1 }$ 且 $| w _ { 1 } | = k - 1$ ；

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

## 先证命题 (1)

“当”： $^ { 6 6 } w$ 中包含相等个数的 a 和 $b ^ { \prime \prime } \implies \ ^ { \ast } S \stackrel { \ast } { \Rightarrow } w ^ { \prime \prime }$

w 的第 1 个符号只有 $a$ 或 b 两种情况 $( | w | = k )$ ）

若 w 的第 1 个符号是 $^ { a ; }$ ；则 $w = a w _ { 1 }$ 且 $| w _ { 1 } | = k - 1$ ；因为 $w _ { 1 }$ 中包含 b 的个数比 a 的个数多 1，根据归纳假设（命题(3)），有 $B \stackrel { * } { \Rightarrow } w _ { 1 }$ ，

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w| \leq k - 1$ 时，命题(1)(2)(3)成立。(归纳假设)  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题(1)  
“当”：“$w$ 中包含相等个数的 $a$ 和 $b" \Longrightarrow "S \stackrel{*}{\Rightarrow} w"$ $\frac{w}{w}$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_1$ 且 $|w_1| = k - 1$；因为 $w_1$ 中包含 $b$ 的个数比 $a$ 的个数多1，根据归纳假设（命题(3))，有 $B \stackrel{*}{\Rightarrow} w_1$，因此，有 $S \Rightarrow aB \stackrel{*}{\Rightarrow} aw_1 = w$，即 $S \stackrel{*}{\Rightarrow} w$  
若 $w$ 的第1个符号是 $b$；则 $w = bw_1$
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

先证命题 (1)

“当 $\mathit { \Pi } ^ { 5 9 } : \mathit { \Pi } ^ { 6 6 } w$ 中包含相等个数的 a 和 $b ^ { \prime \prime } \implies \ ^ { \ast } S \stackrel { \ast } { \Rightarrow } w ^ { \prime \prime }$

w 的第 1 个符号只有 a 或 b 两种情况 $( | w | = k )$

若 w 的第 1 个符号是 $^ { a ; }$ ；则 $w = a w _ { 1 }$ 且 $| w _ { 1 } | = k - 1$ ；因为 $w _ { 1 }$ 中包含 b 的个数比 a 的个数多 1，根据归纳假设（命题(3)），有 $B \stackrel { * } { \Rightarrow } w _ { 1 }$ ，因此，有 $S \Rightarrow a B \stackrel { * } { \Rightarrow } a w _ { 1 } = w$ ，即 $S \stackrel { * } { \Rightarrow } w$

若 w 的第 1 个符号是 b；则 $w = b w _ { 1 }$ 且 $| w _ { 1 } | = k - 1$ ；

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
先证命题(1)  
“当”：“$w$ 中包含相等个数的 $a$ 和 $b" \Longrightarrow "S \stackrel{*}{\Rightarrow} w"$ $\frac{w}{w}$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_1$ 且 $|w_1| = k - 1$；因为 $w_1$ 中包含 $b$ 的个数比 $a$ 的个数多1，根据归纳假设（命题(3))，有 $B \stackrel{*}{\Rightarrow} w_1$，因此，有 $S \Rightarrow aB \stackrel{*}{\Rightarrow} aw_1 = w$，即 $S \stackrel{*}{\Rightarrow} w$  
若 $w$ 的第1个符号是 $b$；则 $w = bw_1$ 且 $|w_1| = k - 1$；因为 $w_1$ 中包含 $a$ 的个数比 $b$ 的个数多1，根据归纳假设（命题(2))，有 $A \stackrel{*}{\Rightarrow} w_1$，
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

$S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

## 先证命题 (1)

“当”：“w 中包含相等个数的 a 和 $b ^ { \prime \prime } \implies \ ^ { \ast } S \stackrel { \ast } { \Rightarrow } w ^ { \prime \prime }$ ”

w 的第 1 个符号只有 a 或 b 两种情况 $( | w | = k )$ ）

若 w 的第 1 个符号是 $^ { a ; }$ ；则 $w = a w _ { 1 }$ 且 $| w _ { 1 } | = k - 1$ ；因为 $w _ { 1 }$ 中包含 b 的个数比 a 的个数多 1，根据归纳假设（命题(3)），有 $B \stackrel { * } { \Rightarrow } w _ { 1 }$ ，因此，有 $S \Rightarrow a B \stackrel { * } { \Rightarrow } a w _ { 1 } = w$ ，即 $S \stackrel { * } { \Rightarrow } w$

若 w 的第 1 个符号是 b；则 $w = b w _ { 1 }$ 且 $| w _ { 1 } | = k - 1$ 因为 $w _ { 1 }$ 中包含 a 的个数比 b 的个数多 1，根据归纳假设（命题(2)），有 $A \stackrel { * } { \Rightarrow } w _ { 1 }$ ，因此，有 $S \Rightarrow b A \ { \stackrel { * } { \Rightarrow } } \ b w _ { 1 } = w$ ，即 $S \stackrel { * } { \Rightarrow } w$

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

再证命题 (2)

$S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b$A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

再证命题 (2)

“仅当”： $^ { * } A \stackrel { * } { \Rightarrow } w ^ { , * } \Longrightarrow ^ { } { } ^ { * } w$ 中 a 的个数比 b 的个数多 1”

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

再证命题 (2)

“仅当”： $^ { * } A \stackrel { * } { \Rightarrow } w ^ { , * } \Longrightarrow ^ { } { } ^ { * } w$ 中 a 的个数比 b 的个数多 $1 ^ { \mathfrak { s } }$ 由 $A \stackrel { * } { \Rightarrow } w$ ，第 1 步推导必然是 $A \Rightarrow a S$ 或 $A \Rightarrow b A A$

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“仅当”：“$A\stackrel{*}{\Rightarrow}w\implies w$ 中 $a$ 的个数比 $b$ 的个数多1”由 $A\stackrel{*}{\Rightarrow}w$ ，第1步推导必然是 $A\Rightarrow aS$ 或 $A\Rightarrow bAA$ 若第1步推导是 $A\Rightarrow aS$；必然有 $w = aw_{1}$
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

$S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

## 再证命题 (2)

“仅当”： $^ { * } A \stackrel { * } { \Rightarrow } w ^ { , * } \Longrightarrow ^ { } { } ^ { * } w$ 中 a 的个数比 b 的个数多 $1 ^ { \mathfrak { s } }$ 由 $A \stackrel { * } { \Rightarrow } w$ ，第 1 步推导必然是 $A \Rightarrow a S$ 或 $A \Rightarrow b A A$

若第 1 步推导是 $A \Rightarrow a S$ ；必然有 $w = a w _ { 1 }$ 且 $S \stackrel { * } { \Rightarrow } w _ { 1 }$ ；

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“仅当”：“$A\stackrel {*}{\Rightarrow}w\implies w$ 中 $a$ 的个数比 $b$ 的个数多1”由 $A\stackrel {*}{\Rightarrow}w$ ，第1步推导必然是 $A\Rightarrow aS$ 或 $A\Rightarrow bAA$ 若第1步推导是 $A\Rightarrow aS$ ；必然有 $w = aw_{1}$ 且 $S\stackrel {*}{\Rightarrow}w_{1}$ 因为 $|w_1| = k - 1$ ，根据归纳假设（命题(1))，$w_{1}$ 中包含相等个数的 $a$ 和 $b$
</div>

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
①  $S \stackrel{*}{\Rightarrow} w$  当且仅当 w 中包含相等个数的 a 和 b
②  $A \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 a 的个数比 b 的个数多 1
③  $B \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 b 的个数比 a 的个数多 1
</div>

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题（2）  
“仅当”：“$A\stackrel {*}{\Rightarrow}w\implies w$ 中 $a$ 的个数比 $b$ 的个数多1”由 $A\stackrel {*}{\Rightarrow}w$ ，第1步推导必然是 $A\Rightarrow aS$ 或 $A\Rightarrow bAA$ 若第1步推导是 $A\Rightarrow aS$ ；必然有 $w = aw_{1}$ 且 $S\stackrel {*}{\Rightarrow}w_{1}$ 因为 $|w_1| = k - 1$ ，根据归纳假设（命题(1))，$w_{1}$ 中包含相等个数的 $a$ 和 $b$ ，因此，$w$ 中 $a$ 的个数比 $b$ 的个数多1若第1步推导是 $A\Rightarrow bAA$ ；必然有 $w = bw_{1}w_{2}$
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“仅当”：“$A\stackrel {*}{\Rightarrow}w\implies w$ 中 $a$ 的个数比 $b$ 的个数多1”由 $A\stackrel {*}{\Rightarrow}w$ ，第1步推导必然是 $A\Rightarrow aS$ 或 $A\Rightarrow bAA$ 若第1步推导是 $A\Rightarrow aS$ ；必然有 $w = aw_{1}$ 且 $S\stackrel {*}{\Rightarrow}w_{1}$ 因为 $|w_1| = k - 1$ ，根据归纳假设（命题(1))，$w_{1}$ 中包含相等个数的 $a$ 和 $b$ ，因此，$w$ 中 $a$ 的个数比 $b$ 的个数多1若第1步推导是 $A\Rightarrow bAA$ ；必然有 $w = bw_{1}w_{2}$ 且 $A\stackrel {*}{\Rightarrow}w_{1}$ 和$A\stackrel {*}{\Rightarrow}w_{2}$
</div>

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
①  $S \stackrel{*}{\Rightarrow} w$  当且仅当 w 中包含相等个数的 a 和 b
②  $A \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 a 的个数比 b 的个数多 1
③  $B \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 b 的个数比 a 的个数多 1
</div>

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“仅当”：“$A\stackrel {*}{\Rightarrow}w\implies w$ 中 $a$ 的个数比 $b$ 的个数多1”由 $A\stackrel {*}{\Rightarrow}w$ ，第1步推导必然是 $A\Rightarrow aS$ 或 $A\Rightarrow bAA$ 若第1步推导是 $A\Rightarrow aS$ ；必然有 $w = aw_{1}$ 且 $S\stackrel {*}{\Rightarrow}w_{1}$ 因为 $|w_1| = k - 1$ ，根据归纳假设（命题(1))，$w_{1}$ 中包含相等个数的 $a$ 和 $b$ ，因此，$w$ 中 $a$ 的个数比 $b$ 的个数多1若第1步推导是 $A\Rightarrow bAA$ ；必然有 $w = bw_{1}w_{2}$ 且 $A\stackrel {*}{\Rightarrow}w_{1}$ 和$A\stackrel {*}{\Rightarrow}w_{2}$ ；因为 $|w_1| &lt; k - 1$ 且 $|w_2| &lt; k - 1$ ，根据归纳假设（命题(2))，$w_{1}$ 和 $w_{2}$ 中 $a$ 的个数比 $b$ 的个数多1，
</div>

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
①  $S \stackrel{*}{\Rightarrow} w$  当且仅当 w 中包含相等个数的 a 和 b
②  $A \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 a 的个数比 b 的个数多 1
③  $B \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 b 的个数比 a 的个数多 1
</div>

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“仅当”：“$A\stackrel {*}{\Rightarrow}w\implies w$ 中 $a$ 的个数比 $b$ 的个数多1”由 $A\stackrel {*}{\Rightarrow}w$ ，第1步推导必然是 $A\Rightarrow aS$ 或 $A\Rightarrow bAA$ 若第1步推导是 $A\Rightarrow aS$ ；必然有 $w = aw_{1}$ 且 $S\stackrel {*}{\Rightarrow}w_{1}$ 因为 $|w_1| = k - 1$ ，根据归纳假设（命题(1))，$w_{1}$ 中包含相等个数的 $a$ 和 $b$ ，因此，$w$ 中 $a$ 的个数比 $b$ 的个数多1若第1步推导是 $A\Rightarrow bAA$ ；必然有 $w = bw_{1}w_{2}$ 且 $A\stackrel {*}{\Rightarrow}w_{1}$ 和$A\stackrel {*}{\Rightarrow}w_{2}$ ；因为 $|w_1| &lt; k - 1$ 且 $|w_{2}| &lt; k - 1$ ，根据归纳假设（命题(2))，$w_{1}$ 和 $w_{2}$ 中 $a$ 的个数比 $b$ 的个数多1，因此，$w$ 中 $a$ 的个数比 $b$ 的个数多1
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

再证命题 (2)

$S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b$A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

$$
| w | = k
$$

## 再证命题 (2)

“当”： $^ { 6 6 } w$ 中 a 的个数比 b 的个数多 $1 ^ { \mathfrak { w } } \implies { } ^ { \mathfrak { w } } A \overset { * } { \Rightarrow } w ^ { \mathfrak { w } }$

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

## 再证命题 (2)

“当”： $^ { 6 6 } w$ 中 a 的个数比 b 的个数多 $1 ^ { \mathfrak { w } } \implies { } ^ { \mathfrak { w } } A \overset { * } { \Rightarrow } w ^ { \mathfrak { w } }$ $w$ 的第 1 个符号只有 a 或 b 两种情况 $( | w | = k )$

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

## 再证命题 (2)

“当”： $^ { 6 6 } w$ 中 a 的个数比 b 的个数多 $1 ^ { \mathfrak { w } } \implies { } ^ { \mathfrak { w } } A \overset { * } { \Rightarrow } w ^ { \mathfrak { w } }$ ”

w 的第 1 个符号只有 a 或 b 两种情况 $( | w | = k )$

若 w 的第 1 个符号是 a；则 $w = a w _ { 1 }$

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“当”：“$w$ 中 $a$ 的个数比 $b$ 的个数多 $1$ ” $\Longrightarrow$ “$A\stackrel{*}{\Rightarrow}w$ ”  
$\overline{w}$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_{1}$ 且 $|w_{1}| = k - 1$；
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“当”：“$w$ 中 $a$ 的个数比 $b$ 的个数多 $1" \Longrightarrow "A \stackrel{*}{\Rightarrow} w"$ $\overline{w}$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_1$ 且 $|w_1| = k - 1$；因为 $w_1$ 中包含相等个数的 $a$ 和 $b$，根据归纳假设（命题(1))，有 $S \stackrel{*}{\Rightarrow} w_1$，
</div>

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
①  $S \stackrel{*}{\Rightarrow} w$  当且仅当 w 中包含相等个数的 a 和 b
②  $A \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 a 的个数比 b 的个数多 1
③  $B \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 b 的个数比 a 的个数多 1
</div>

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“当”：“$w$ 中 $a$ 的个数比 $b$ 的个数多 $1" \Longrightarrow "A \Rightarrow w"$ $\overline{w}$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_1$ 且 $|w_1| = k - 1$；因为 $w_1$ 中包含相等个数的 $a$ 和 $b$，根据归纳假设（命题(1))，有 $S \Rightarrow w_1$，因此，有 $A \Rightarrow aS \Rightarrow aw_1 = w$，即 $A \Rightarrow w$  
若 $w$ 的第1个符号是 $b$；则 $w = bw_1$
</div>

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
①  $S \stackrel{*}{\Rightarrow} w$  当且仅当 w 中包含相等个数的 a 和 b
②  $A \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 a 的个数比 b 的个数多 1
③  $B \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 b 的个数比 a 的个数多 1
</div>

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题（2）  
“当”：“$w$ 中 $a$ 的个数比 $b$ 的个数多 $1" \Longrightarrow "A \Rightarrow w"$ $\overline{w}$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_1$ 且 $|w_1| = k - 1$；因为 $w_1$ 中包含相等个数的 $a$ 和 $b$，根据归纳假设（命题(1))，有 $S \Rightarrow w_1$，因此，有 $A \Rightarrow aS \Rightarrow aw_1 = w$，即 $A \Rightarrow w$  
若 $w$ 的第1个符号是 $b$；则 $w = bw_1$ 且 $|w_1| = k - 1$；
</div>

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
①  $S \stackrel{*}{\Rightarrow} w$  当且仅当 w 中包含相等个数的 a 和 b
②  $A \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 a 的个数比 b 的个数多 1
③  $B \stackrel{*}{\Rightarrow} w$  当且仅当 w 中 b 的个数比 a 的个数多 1
</div>

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“当”：“$w$ 中 $a$ 的个数比 $b$ 的个数多 $1" \Longrightarrow "A \Rightarrow w"$ $\overline{w}$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_1$ 且 $|w_1| = k - 1$；因为 $w_1$ 中包含相等个数的 $a$ 和 $b$，根据归纳假设（命题(1))，有 $S \Rightarrow w_1$，因此，有 $A \Rightarrow aS \Rightarrow aw_1 = w$，即 $A \Rightarrow w$  
若 $w$ 的第1个符号是 $b$；则 $w = bw_1$ 且 $|w_1| = k - 1$；这时 $w_1$ 中 $a$ 的个数比 $b$ 的个数多2，
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“当”：“$w$ 中 $a$ 的个数比 $b$ 的个数多 $1" \Longrightarrow "A \Rightarrow w"$ $\overline{w}$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_{1}$ 且 $|w_{1}| = k - 1$；因为 $w_{1}$ 中包含相等个数的 $a$ 和 $b$，根据归纳假设（命题(1))，有 $S \Rightarrow w_{1}$，因此，有 $A \Rightarrow aS \Rightarrow aw_{1} = w$，即 $A \Rightarrow w$  
若 $w$ 的第1个符号是 $b$；则 $w = bw_{1}$ 且 $|w_{1}| = k - 1$；这时 $w_{1}$ 中 $a$ 的个数比 $b$ 的个数多2，可将 $w_{1}$ 分为两部分，
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“当”：“$w$ 中 $a$ 的个数比 $b$ 的个数多 $1" \Longrightarrow "A \stackrel{*}{\Rightarrow} w"$ $w$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_1$ 且 $|w_1| = k - 1$；因为 $w_1$ 中包含相等个数的 $a$ 和 $b$，根据归纳假设（命题(1))，有 $S \stackrel{*}{\Rightarrow} w_1$，因此，有 $A \Rightarrow aS \stackrel{*}{\Rightarrow} aw_1 = w$，即 $A \stackrel{*}{\Rightarrow} w$  
若 $w$ 的第1个符号是 $b$；则 $w = bw_1$ 且 $|w_1| = k - 1$；这时 $w_1$ 中 $a$ 的个数比 $b$ 的个数多2，可将 $w_1$ 分为两部分，即 $w_1 = w_{11}w_{12}$，使 $w_{11}$ 和 $w_{12}$ 中 $a$ 的个数都比 $b$ 的个数多1因为 $|w_{11}| &lt; k - 1$ 且 $|w_{12}| &lt; k - 1$，根据归纳假设（命题(2))，有 $A \stackrel{*}{\Rightarrow} w_{11}$ 和 $A \stackrel{*}{\Rightarrow} w_{12}$，
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 13 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
用归纳法证明，对 $|w|$ 进行归纳。  
归纳步骤：  
假设当 $|w|\leq k - 1$ 时，命题(1)(2)(3)成立。（归纳假设）  
要证当 $|w| = k$ 时，命题(1)(2)(3)也成立。  
再证命题(2)  
“当”：“$w$ 中 $a$ 的个数比 $b$ 的个数多 $1''\Longrightarrow A\stackrel {*}{\Rightarrow}w''$ $\overline{w}$ 的第1个符号只有 $a$ 或 $b$ 两种情况（$|w| = k)$  
若 $w$ 的第1个符号是 $a$；则 $w = aw_1$ 且 $|w_1| = k - 1$；因为 $w_{1}$ 中包含相等个数的 $a$ 和 $b$，根据归纳假设（命题(1))，有 $S\stackrel {*}{\Rightarrow}w_{1}$，因此，有 $A\Rightarrow aS\stackrel {*}{\Rightarrow}aw_{1} = w$，即 $A\stackrel {*}{\Rightarrow}w$  
若 $w$ 的第1个符号是 $b$；则 $w = bw_{1}$ 且 $|w_{1}| = k - 1$；这时 $w_{1}$ 中 $a$ 的个数比 $b$ 的个数多2，可将 $w_{1}$ 分为两部分，即 $w_{1} = w_{11}w_{12}$，使 $w_{11}$ 和 $w_{12}$ 中 $a$ 的个数都比 $b$ 的个数多1因为 $|w_{11}| &lt; k - 1$ 且 $|w_{12}| &lt; k - 1$，根据归纳假设（命题(2))，有 $A\stackrel {*}{\Rightarrow}w_{11}$ 和 $A\stackrel {*}{\Rightarrow}w_{12}$，因此，有 $A\Rightarrow bAA\stackrel {*}{\Rightarrow}bw_{11}w_{12} = bw_{1} = w$，即 $S\stackrel {*}{\Rightarrow}w$
</div>

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

再证命题 (3)

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

再证命题 (3)

与命题 (2) 的证明类似，留做作业

1 $S \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中包含相等个数的 a 和 b

2 $A \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 a 的个数比 b 的个数多 1

3 $B \stackrel { * } { \Rightarrow } w$ 当且仅当 w 中 b 的个数比 a 的个数多 1

## Proof.

用归纳法证明，对 $| w |$ 进行归纳。

归纳步骤：

假设当 $| w | \leq k - 1$ 时，命题 (1)(2)(3) 成立。（归纳假设）

要证当 $| w | = k$ 时，命题 (1)(2)(3) 也成立。

再证命题 (3)

与命题 (2) 的证明类似，留做作业 命题 (1)(2)(3) 成立。

## 举例：由语言到文法

## 例

给定语言 $L = \{ a ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

## 举例：由语言到文法

## 例

给定语言 $L = \{ a ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

$$
S \rightarrow a
$$

## 举例：由语言到文法

## 例

给定语言 $L = \{ a ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

$$
S \rightarrow a
$$

$$
S \to a S
$$

<table><tr><td>例</td></tr><tr><td>给定语言  $L = \{a^n \mid n \geqslant 1\}$ ,构造产生它的文法。</td></tr><tr><td> $S \rightarrow a$  $S \rightarrow aS$ </td></tr><tr><td> $S \rightarrow a$  $S \rightarrow Sa$ </td></tr></table>

## 该例较为简单

## 举例：由语言到文法

## 例

给定语言 $L = \{ w w ^ { R } \mid w \in \{ a , b \} ^ { + } \}$ ，构造产生它的文法。

## 例

给定语言 $L = \{ w w ^ { R } \mid w \in \{ a , b \} ^ { + } \}$ ，构造产生它的文法。

(1) $S \to a a$

(2) $S \to b b$

(3) $S \to a S a$

(4) $S  b S b$

## 例

给定语言 $L = \{ w w ^ { R } \mid w \in \{ a , b \} ^ { + } \}$ ，构造产生它的文法。

$S \to a a$ $S \to b b$ $S \to a S a$ $S  b S b$

$$
S \Rightarrow a S a \Rightarrow a a a a
$$

$$
S \Rightarrow a S a \Rightarrow a b b a
$$

$$
S \Rightarrow b S b \Rightarrow b a a b
$$

$$
S \Rightarrow b S b \Rightarrow b b b b
$$

## 举例：由语言到文法

## 更复杂

## 例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

## 举例：由语言到文法

## 更复杂

<table><tr><td>例</td></tr><tr><td>给定语言  $L = \{a^{n}b^{n}c^{n} \mid n \geqslant 1\}$ ,构造产生它的文法。</td></tr><tr><td>这样可以吗?</td></tr><tr><td> $S \rightarrow abc$  $S \rightarrow aSbc$ </td></tr><tr><td>推导</td></tr><tr><td> $S \rightarrow abc$  $S \stackrel{*}{\Rightarrow} a^{n}(bc)^{n}$ </td></tr></table>

需要找出让 b 和 c 交换次序的方法？

## 举例：由语言到文法

例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

如果有 $c b  b c$ ，则问题就解决了。

可惜， $c b  b c$ 不符合产生式的定义。为什么？

## 举例：由语言到文法

例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

如果有 cb → bc，则问题就解决了。

可惜，cb → bc 不符合产生式的定义。为什么？

考虑 $c B \to B c$

然后再设法将 B 换成 b

## 举例：由语言到文法

## 例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

<sup>(1)</sup> (2) <sub>3</sub> $S  a B c$ $S  a S B c$ $c B \to B c$

## 看看 S 能推导出什么？

## 举例：由语言到文法

## 例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

<sup>(1)</sup> <sub>(2)</sub> $S  a B c$ $S  a S B c$ $c B \to B c$

看看 S 能推导出什么？

用产生式 (1)(2): $S \stackrel { * } { \Rightarrow } a ^ { n } ( B c ) ^ { n }$

## 例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

<sup>(1)</sup> <sub>(2)</sub> $S  a B c$ $S  a S B c$ $c B \to B c$

## 看看 S 能推导出什么？

用产生式 (1)(2): $S \stackrel { * } { \Rightarrow } a ^ { n } ( B c ) ^ { n }$

用产生式 (3) 若干次，将所有的 B 移到 c 之前: $S \stackrel { * } { \Rightarrow } a ^ { n } B ^ { n } c ^ { n }$

## 例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

<sup>(1)</sup> <sub>(2)</sub> $S  a B c$ $S  a S B c$ $c B \to B c$

## 看看 S 能推导出什么？

用产生式 (1)(2): $S \stackrel { * } { \Rightarrow } a ^ { n } ( B c ) ^ { n }$

用产生式 (3) 若干次，将所有的 B 移到 c 之前: $S \stackrel { * } { \Rightarrow } a ^ { n } B ^ { n } c ^ { n }$ 最后考虑如何将 B 换成 b?

## 例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

<sup>(1)</sup> <sub>(2)</sub> $S  a B c$ $S  a S B c$ $c B \to B c$

## 看看 S 能推导出什么？

用产生式 (1)(2): $S \stackrel { * } { \Rightarrow } a ^ { n } ( B c ) ^ { n }$ 用产生式 (3) 若干次，将所有的 B 移到 c 之前: $S \stackrel { * } { \Rightarrow } a ^ { n } B ^ { n } c ^ { n }$ 最后考虑如何将 B 换成 b?加一个产生式 $B  b$ 可以吗？

## 举例：由语言到文法

(1) $S  a B c$

(2) $S  a S B c$

(3) $c B \to B c$

## 否

因为在推导过程中，不能限制何时才能使用 $B  b$

如果在 B 还没有换到 c 之前就用了 $B  b$ ，则结果仍然有 c 在 b前的情况，且以后无法再换过去了。

## 举例：由语言到文法

(1) $S  a B c$

(2) $S  a S B c$

(3) $c B \to B c$

## 否

因为在推导过程中，不能限制何时才能使用 $B  b$

如果在 B 还没有换到 c 之前就用了 $B  b$ ，则结果仍然有 c 在 b前的情况，且以后无法再换过去了。

例如，

$$
S \Rightarrow a S B c \Rightarrow a a B c B c \stackrel {*} {\Rightarrow} a a b c b c
$$

该文法产生了比要求更多的东西。

思考如何避免这一问题？

## 举例：由语言到文法

<sup>(1)</sup> <sub>(2)</sub> $S  a B c$ $S  a S B c$ $c B \to B c$

要限制 B 在 c 后面就被换成 b

必须保证当 B 前面是 a 时才开始进行 B 到 b 的替换因此，需要产生式：

## 举例：由语言到文法

<sup>(1)</sup> (2) <sub>(3)</sub> $S  a B c$ $S  a S B c$ $c B \to B c$

要限制 B 在 c 后面就被换成 b

必须保证当 B 前面是 a 时才开始进行 B 到 b 的替换因此，需要产生式：

(4) $a B  a b$

为了将所有 B 都换成 b，还要有产生式：

## 举例：由语言到文法

<sup>(1)</sup> (2) <sub>(3)</sub> $S  a B c$ $S  a S B c$ $c B \to B c$

要限制 B 在 c 后面就被换成 b

必须保证当 B 前面是 a 时才开始进行 B 到 b 的替换因此，需要产生式：

(4) $a B  a b$

为了将所有 B 都换成 b，还要有产生式：

(5) $b B  b b$

## 举例：由语言到文法

例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

## 例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

产生该语言的完整的文法 G 是：

$$
S \rightarrow a B c
$$

$$
S \to a S B c
$$

$$
c B \rightarrow B c
$$

$$
a B \rightarrow a b
$$

$$
b B \to b b
$$

证明：板书

## 例

给定语言 $L = \{ a ^ { n } b ^ { n } c ^ { n } \mid n \geqslant 1 \}$ ，构造产生它的文法。

产生该语言的完整的文法 G 是：

(1) $S  a B c$

(2) $S  a S B c$

(3) $c B \to B c$

(4) $a B  a b$

(5) $b B  b b$

## Proof.

$$
L (G) = \{a ^ {n} b ^ {n} c ^ {n} \mid n \geq 1 \}
$$

## 文法等价

## 定义 (文法等价)

对于两个不同的文法 $G _ { 1 } = \left( V _ { 1 } , T _ { 1 } , P _ { 1 } , S _ { 1 } \right) , G _ { 2 } = \left( V _ { 2 } , T _ { 2 } , P _ { 2 } , S _ { 2 } \right)$ ，如果 $L ( G _ { 1 } ) = L ( G _ { 2 } )$ ，则称文法 $G _ { 1 }$ 与 $G _ { 2 }$ 等价。

## 举例：文法等价

例

构造产生全部十进制整数（每个整数之前可有若干个 0）的文法。

例

构造产生全部十进制整数（每个整数之前可有若干个 0）的文法。

## 文法 G<sub>1</sub>

N→ D | DN

D → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

例

构造产生全部十进制整数（每个整数之前可有若干个 0）的文法。

## 文法 G<sub>1</sub>

N→ D | DN

D → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

## 文法 G

$$
N \to 0 \mid 1 \mid 2 \mid 3 \mid 4 \mid 5 \mid 6 \mid 7 \mid 8 \mid 9
$$

N → 0N | 1N | 2N | 3N | 4N | 5N | 6N | 7N | 8N | 9N

![](images/c97b8df5765010395b23479940979f26c77a552a0c752df9f88f57914a8ce60c.jpg)

## 内容提要

问题的提出

2 形式文法与形式语言

![](images/b75f69de91fed87b814330e3c6e71ac56ffd1041898246664fafb1cdf002c87c.jpg)

3 乔姆斯基分类

## 乔姆斯基

![](images/b79360c4d9d598aab3f657f72c9cb3823c94f7a629a4c30cd74eefd072eb0c7e.jpg)

(Speaking at a conference about humanity’s prospects for survival in Amherst, MA, April 17, 2017) Noam Chomsky Dec 7, 1928 (age 90)

语言学家、哲学家、认知科学家、政治评论家、社会活动家MIT 语言学与哲学系教授“现代语言学之父”

## 乔姆斯基分类

## 定义 (Chomsky hierarchy)

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
对于文法  $G = (V, T, P, S)$ ，按以下标准分为 4 类：
若 P 中的产生式按照文法定义中给出的形式而不加另外的限制，
即每个产生式都是  $\alpha \rightarrow \beta$  的形式，
其中， $\alpha \in (V \cup T)^{+}$ ，且至少有一个 V 中的符号，
 $\beta \in (V \cup T)^{*}$ ,
则称 G 为0 型文法（Type-0 Grammar）或无限制文法
(Unrestricted Grammar),
简记为 UG
</div>

## 乔姆斯基分类

## 定义 (Chomsky hierarchy)

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
对于文法 $G = (V, T, P, S)$，按以下标准分为4类：若 $P$ 中的每个产生式都具有如下形式：$\alpha A \beta \rightarrow \alpha \gamma \beta$ 其中，$A \in V$，$\alpha, \beta \in (V \cup T)^*$，$\gamma \in (V \cup T)^+$ 且产生式 $S \rightarrow \varepsilon$ 允许出现，只要 $S$ 不出现在任何产生式的右部，则称 $G$ 为1型文法（Type-1 Grammar）或上下文有关文法（Context-Sensitive Grammar），简记为CSG
</div>

## 乔姆斯基分类

## 定义 (Chomsky hierarchy)

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
对于文法 $G = (V, T, P, S)$，按以下标准分为4类：若 $P$ 中的每个产生式都具有如下形式：$A \to \beta$ 其中，$\beta \in (V \cup T)^*$，$A \in V$ 则称 $G$ 为2型文法（Type-2 Grammar）或上下文无关文法（Context-Free Grammar），简记为CFG
</div>

## 乔姆斯基分类

## 定义 (Chomsky hierarchy)

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
对于文法  $G = (V, T, P, S)$ ，按以下标准分为 4 类：
若 P 中的每个产生式都具有如下形式：
 $A \rightarrow a$ $A \rightarrow aB$ 
其中， $a \in T \cup \{\varepsilon\}$ ， $A, B \in V$ 
则称 G 为 3 型文法（Type-3 Grammar）或正则文法（Regular Grammar），
简记为 RG
</div>

## 定义 (语言分类)

1 由无限制文法产生的语言称为递归可枚举语言，简记为 REL（Recursively Enumerable Language）

2 由上下文有关文法产生的语言称为上下文有关语言，简记为 CSL（Context-Sensitive Language）

3 由上下文无关文法产生的语言称为上下文无关语言，简记为 CFL（Context-Free Language）

4 由正则文法产生的语言称为正则语言，简记为 RL（RegularLanguage）

## 0 型文法：举例

显示 0 型文法的“威力”，迄今为止最复杂的例子

## 0 型文法：举例

## 显示 0 型文法的“威力”，迄今为止最复杂的例子

例

(1) $S  A C a B$

(2) $C a  a a C$

(3) $C B  D B$

(4) $C B  E$

(5) $a D  D a$

(6) $A D  A C$

(7) $a E \to E a$

(8) $A E  \varepsilon$

## 0 型文法：举例

## 显示 0 型文法的“威力”，迄今为止最复杂的例子

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
例
(1)  $S \rightarrow ACaB$ 
(2)  $Ca \rightarrow aaC$ 
(3)  $CB \rightarrow DB$ 
(4)  $CB \rightarrow E$ 
(5)  $aD \rightarrow Da$ 
(6)  $AD \rightarrow AC$ 
(7)  $aE \rightarrow Ea$ 
(8)  $AE \rightarrow \varepsilon$
</div>

这是一个“真正的”0 型文法。为什么？

## 0 型文法：举例

## 例

(1) $S  A C a B$

(2) $C a  a a C$

(3) $C B  D B$

(4) $C B  E$

(5) $a D  D a$

(6) $A D  A C$

(7) $a E \to E a$

(8) $A E  \varepsilon$

## 0 型文法：举例

## 例

(1) $S  A C a B$

(2) $C a  a a C$

(3) $C B  D B$

(4) $C B  E$

(5) $a D  D a$

(6) $A D  A C$

(7) $a E \to E a$

(8) $A E  \varepsilon$

## 要证明： $L ( G ) = \{ a ^ { 2 ^ { k } } \mid k \geqslant 1 \}$

## 0 型文法：举例

要证明： $L ( G ) = \{ a ^ { 2 ^ { k } } \mid k \geqslant 1 \}$

$$
\left\{a ^ {2 ^ {k}} \mid k \geqslant 1 \right\} = \left\{a a, a a a a, a a a a a a a a, \dots \right\}
$$

该语言中包含的串都由 $2 ^ { k } \ : ( k = 1 , 2 , 3 , \cdot \cdot \cdot )$ 个 a 组成

产生它的文法必须有“计数”的功能

怎样才能做到这一点呢？

## 0 型文法：举例

## 例

(1) $S  A C a B$ A 为左边界，B 为右边界，C相当于“光标”

(2) $C a  a a C$

当光标从左到右越过一个 a 时，就变成两个 a

∴ C从左边界到右边界走一趟，a 个数增加一倍

(3) $C B  D B$

(4) $C B  E$

(5) $a D  D a$

(6) $A D  A C$

(7) $a E \to E a$

(8) $A E  \varepsilon$

## 0 型文法：举例

## 例

(1) $S  A C a B$

(2) $C a  a a C$

光标 C走到右边界 B 时，两边界间 a 个数一定是 $2 ^ { k }$

## 此时有两种选择

(3) $C B  D B$

(4) $C B  E$

(5) $a D  D a$

(6) $A D  A C$

(7) $a E \to E a$

(8) $A E  \varepsilon$

## 0 型文法：举例

## 例

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
(1)  $S \rightarrow ACaB$ 
(2)  $Ca \rightarrow aaC$ 
选择一：就此结束。将边界之间所有 a 作为文法产生的句子
选择二：继续推导。使之产生更多的 a
(3)  $CB \rightarrow DB$ 
(4)  $CB \rightarrow E$ 
(5)  $aD \rightarrow Da$ 
(6)  $AD \rightarrow AC$ 
(7)  $aE \rightarrow Ea$ 
(8)  $AE \rightarrow \varepsilon$
</div>

## 0 型文法：举例

## 例

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
(1)  $S \rightarrow ACaB$ 
(2)  $Ca \rightarrow aaC$ 
选择一：就此结束。将边界之间所有 a 作为文法产生的句子
(3)  $CB \rightarrow DB$ 
(4)  $CB \rightarrow E$ 
将 CB 改为 E，表示推导即将结束
(5)  $aD \rightarrow Da$ 
(6)  $AD \rightarrow AC$ 
(7)  $aE \rightarrow Ea$ 
(8)  $AE \rightarrow \varepsilon$ 
(7)(8) 处理善后事宜  $S \stackrel{*}{\Rightarrow} Aaaaaa \cdots aaaE$ ，其中 a 为  $2^{k}$  个
</div>

## 0 型文法：举例

## 例

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
(1)  $S \rightarrow ACaB$ 
(2)  $Ca \rightarrow aaC$ 
选择二：继续推导。使之产生更多的 a
(3)  $CB \rightarrow DB$ 
将 C 改为 D，D 由右向左走
(4)  $CB \rightarrow E$ 
(5)  $aD \rightarrow Da$ 
D 由右向左走，遇到 a 交换位置
(6)  $AD \rightarrow AC$ 
直到遇到左边界 A，将 D 再改为 C，这就构成了一次循环
</div>

## 0 型文法：举例

## 例

(1) $S  A C a B$

(2) $C a  a a C$

(3) $C B  D B$

(4) $C B  E$

(5) $a D  D a$

(6) $A D  A C$

(7) $a E \to E a$

(8) $A E  \varepsilon$

## 0 型文法：举例

## 例

(1) $S  A C a B$

(2) $C a  a a C$

(3) $C B  D B$

(4) $C B  E$

(5) $a D  D a$

(6) $A D  A C$

(7) $a E \to E a$

(8) $A E  \varepsilon$

要证明： $L ( G ) = \{ a ^ { 2 ^ { k } } \mid k \geqslant 1 \}$

严格证明：对推导步数用归纳法

$$
L (G) = \{a ^ {2 ^ {k}} \mid k \geqslant 1 \}
$$

该语言不是 $\mathrm { C F L }$

也就是说，用上下文无关文法不能产生这个语言。

为什么？

$$
L (G) = \{a ^ {2 ^ {k}} \mid k \geqslant 1 \}
$$

该语言不是 $\mathrm { C F L }$

也就是说，用上下文无关文法不能产生这个语言。

为什么？

以后讲

## 0 型文法：举例

L(G) = {a<sup>2k</sup> | k ⩾ 1}

该语言不是 $\mathrm { C F L }$

也就是说，用上下文无关文法不能产生这个语言。

为什么？

以后讲

既然 2 型文法不能产生它，1 型文法如何呢？

## 0 型文法：举例

$$
L (G) = \{a ^ {2 ^ {k}} \mid k \geqslant 1 \}
$$

该语言不是 CFL。

也就是说，用上下文无关文法不能产生这个语言。

为什么？

以后讲

既然 2 型文法不能产生它，1 型文法如何呢？

答：1 型文法虽可以产生，但比前面的 0 型文法要复杂得多。

## 1 型文法：举例

构造一个 1 型文法，使其能产生语言 $\{ a ^ { 2 ^ { k } } \mid k \geqslant 1 \}$

(1) $S  [ A C a B ]$

(2) $[ A C a B ]  [ A a ] [ a C B ]$

$$
[ C a ] a \rightarrow a a [ C a ]
$$

$$
[ C a ] [ a B ] \rightarrow a a [ C a B ]
$$

$$
[ A C a ] a \rightarrow [ A a ] a [ C a ]
$$

$$
[ A C a ] [ a B ] \rightarrow [ A a ] a [ C a B ]
$$

$$
[ C a B ] \rightarrow a [ a C B ]
$$

(3) $[ a C B ]  [ a D B ]$

(4) $[ a C B ]  [ a E ]$

(5) $a [ D a ]  [ D a ] a$

$$
[ a D B ] \rightarrow [ D a B ]
$$

$$
[ A a ] [ D a ] \rightarrow [ A D a ] a
$$

$$
a [ D a B ] \rightarrow [ D a ] [ a B ]
$$

$$
[ A a ] [ D a B ] \rightarrow [ A D a ] [ a B ]
$$

(6) $[ A D a ]  [ A C a ]$

(7) $[ a E ]  [ E a ]$

$$
a [ E a ] \rightarrow [ E a ] a
$$

(8) $[ A a ] [ E a ]  a a$

## 1 型文法与 2 型文法

## 下面讨论

为什么 1 型文法叫上下文有关文法？

为什么 2 型文法叫上下文无关文法？

## 1 型文法与 2 型文法

## 下面讨论

为什么 1 型文法叫上下文有关文法？

为什么 2 型文法叫上下文无关文法？要回答这个问题，先看 $1 ^ { 0 }$ 型文法的定义

## 1 型文法：举例

## 给出文法 G 如下：

例

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
$L(G) = \{0a1, 1b0\}$
</div>

## 1 型文法：举例

## 给出文法 G 如下：

例

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
$S\to 0A1\mid 1A0$ $0A1\to 0a1$ $1A0\to 1b0$
</div>

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
根据定义， $G$ 为1型文法$L(G) = \{0a1,1b0\}$
</div>

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
$S\to 0A1\mid 1A0$ $0A1\to 0a1$ $1A0\to 1b0$
</div>

## 1 型文法：举例

## 给出文法 G 如下：

例

乍看：不就是将变元 A 换成 a 和 b 吗？

## 1 型文法：举例

## 给出文法 G 如下：

例

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
$S\to 0A1\mid 1A0$ $0A1\to 0a1$ $1A0\to 1b0$
</div>

根据定义，G 为 1 型文法

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
$L(G) = \{0a1, 1b0\}$
</div>

乍看：不就是将变元 A 换成 a 和 b 吗？

为什么不直接写出产生式 A → a 和 A → b 呢？

## 1 型文法：举例

## 文法 G′：

例

$$
A \rightarrow a
$$

## 1 型文法：举例

## 文法 $G ^ { \prime }$

例

$$
S \to 0 A 1 \mid 1 A 0
$$

$$
A \rightarrow a
$$

$$
A \to b
$$

<div class="mineru-algorithm" style="white-space: pre-wrap; font-family:monospace;">
$L(G^{\prime}) = \{0a1,0b1,1a0,1b0\}$
</div>

$G ^ { \prime }$ 是 2 型文法，上下文无关文法

变元 A 无论出现在什么地方，都可以独立地换成 a 或 b

## 1 型文法：举例

## 给出文法 G 如下：

例

而 G 则不同

A 只有在左邻为 0，右邻为 1 的环境下，才能换成 a

A 只有在左邻为 1，右邻为 0 的环境下，才能换成 b

一个变元究竟能换成什么，是由它所处的语言环境决定的，这个语言环境就是“上下文”。

## 1 型文法：举例

在 $\alpha _ { 1 } A \alpha _ { 2 }  \alpha _ { 1 } \beta \alpha _ { 2 }$ 中

$\alpha _ { 1 } , \alpha _ { 2 }$ 就是变元 A 的上下文

A 只有在这样的上下文中才能换成 $\beta$

## 1 型文法：举例

在 $\alpha _ { 1 } A \alpha _ { 2 }  \alpha _ { 1 } \beta \alpha _ { 2 }$ 中

$\alpha _ { 1 } , \alpha _ { 2 }$ 就是变元 A 的上下文

A 只有在这样的上下文中才能换成 β

2 型文法中的变元则没有语言环境的限制随时可以用它的产生式的右部替换这就是“上下文无关”的文法了

## 本章总结

巴科斯-瑙尔范式

形式文法与形式语言

文法

推导

句型、句子

语言

## 本章总结

巴科斯-瑙尔范式

形式文法与形式语言

文法

推导

句型、句子

语言

乔姆斯基分类

0 型文法 – 短语结构文法

1 型文法 – 上下文有关文法

2 型文法 – 上下文无关文法

3 型文法 – 正则文法

![](images/967de2c9520bba1db4dfcc272c6c232af1786570ca7c92f3bcc4a33fd3b7e3a6.jpg)