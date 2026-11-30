# 第 3 章 正则语言

## (Part 3 of 3 补充)

王 鑫

wangx@tju.edu.cn

天津大学 智能与计算学部

![](images/4e1afe0ebbbe936d81fc20546274901172fdd10f74c72a1029dbffbb2361c7a3.jpg)

![](images/342bddd8e7cd3a25cc2a72dde4b786d568bf4a4c07501b8e1d261b1621ed78b6.jpg)

1 The Equivalence Between FA and RG

![](images/cff0e5c0f5cb189da3618fe18c1b9cd9f720d12b1eaca87a68396ba2fdb8c611.jpg)

1 The Equivalence Between FA and RG

## RG 和 FA 的关系

## 联系

正则文法

有限自动机（DFA 和 NFA）

通过两个定理，证明 RG 和 FA 等价。

## RG 和 FA 的关系

## 定理 (RG NFA)

设 L 被某个正则文法 G 产生，则 L 可被某个 NFA 接受。

## RG 和 FA 的关系

## 定理 (RG NFA)

设 L 被某个正则文法 G 产生，则 L 可被某个 NFA 接受。

证明

板书

## RG 和 FA 的关系

## 例 (例)

给出正则文法 $G _ { 1 }$ 如下：

$$
S \to 0 B
$$

$$
B \rightarrow 0 B \mid 1 S \mid 0
$$

根据定理给出的方法，构造对应的 FA。

## RG 和 FA 的关系

## 例 (例)

给出正则文法 $G _ { 1 }$ 如下：

$$
S \to 0 B
$$

$$
B \rightarrow 0 B \mid 1 S \mid 0
$$

根据定理给出的方法，构造对应的 FA。

板书

## RG 和 FA 的关系

## 例 (例)

给出正则文法 $G _ { 2 }$ 如下：

$$
\begin{array}{l} S \to 0 A \\ A \to 1 A \mid B \\ B \to 0 \mid \varepsilon \end{array}
$$

根据定理给出的方法，构造对应的 FA。

## RG 和 FA 的关系

## 例 (例)

给出正则文法 $G _ { 2 }$ 如下：

$$
S \to 0 A
$$

$$
A \rightarrow 1 A \mid B
$$

$$
B \rightarrow 0 \mid \varepsilon
$$

根据定理给出的方法，构造对应的 $\mathsf { F A }$ 。

板书

## RG 和 FA 的关系

## 定理 (DFA RG)

设 L 被某个 DFA M 接受，则 L 可被某个正则文法产生。

## RG 和 FA 的关系

## 定理 (DFA RG)

设 L 被某个 DFA M 接受，则 L 可被某个正则文法产生。

证明

板书

## RG 和 FA 的关系

## 例 (例)

给出一个 DFA，如下：

![](images/22546af328f7215c80c6a6bf58da6b1dd4491c03b2161dfce87cf4f308b720b5.jpg)

根据定理的构造方法，给出对应的正则文法。

## RG 和 FA 的关系

## 例 (例)

给出一个 DFA，如下：

![](images/497d6ac073838b9987e26bc5bbad0d5cb29fe08dbc9ea42f6722e5f93367de84.jpg)

根据定理的构造方法，给出对应的正则文法。板书

## 正则语言的各种表达形式

## 正则语言

有限自动机（FA）接受/识别的语言

正则表达式（RE）描述/代表的语言

正则文法（RG）生成/产生的语言

根据需要选择任何一种表达形式。

## 正则语言的各种表达形式

## 正则语言各种表达形式的关系

板书