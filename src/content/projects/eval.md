---
title: "评测"
status: "已开源"
summary: "三个用受控实验量化大模型某种性质的小项目。"
order: 5
children:
  - "EROTICA · 文本污染"
  - "GLIB · 语气指纹"
  - "IDIOT · 审题直觉"

---

三个用受控实验去量化大模型某种性质的小项目。共同点是：先想清楚要测的到底是什么，再设计对照，最后才写代码。

### EROTICA

**E**xperimental **R**esearch **O**n **T**extual **I**nfluence and **C**ontamination **A**nalysis

文本影响与污染分析的实验研究。测量作家 A 读过一批作家 B 的作品之后，自己的创作被影响到什么程度。

附赠一个自指的小玩笑：本项目研究文本污染，并可能在发布后成为新的污染源。

→ [github.com/unryuu/erotica](https://github.com/unryuu/erotica)

### GLIB

**G**enerative **LLM** **I**diolect **B**enchmark

大模型的语气指纹。同一批问题发给几家模型，把各家回答的高频词扣掉公共部分，剩下的画成词云。

glib 本身是「油嘴滑舌、说得溜但空洞」——这几乎就是对大模型文风最精准的差评。

→ [github.com/unryuu/glib](https://github.com/unryuu/glib)

### IDIOT

**I**nference, **D**eduction & **I**nterpretation **O**f **T**wists

测试大模型的直觉。用误导性的 brain teaser 和叙述性诡计小说，看它会不会读题。

一个反直觉的发现：让模型少想，反而更能暴露真实水平。

→ [github.com/unryuu/idiot](https://github.com/unryuu/idiot)
