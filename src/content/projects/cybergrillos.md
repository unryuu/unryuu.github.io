---
title: "CyberGrillos · 塞博斗蛐蛐"
status: "在搭"
summary: "多个模型分饰 DM 和玩家角色，真人可以入座同桌玩。"
order: 3
children:
  - "ARENA · 游戏引擎"
  - "LUDUS · 剧本清洗"
  - "前端工厂"
  - "待做：Poker · Blotto"

---

多个模型分饰 DM 和玩家角色，真人可以入座同桌玩。引擎只管轮次、信息台账和落盘，规则和内容全放外层。工程核心是信息隔离：事件溯源 + 三道防泄底硬墙。

- **ARENA** — **A**symmetric **R**uleset **EN**gine for **A**gents。游戏引擎
- **LUDUS** — **L**ies, **U**nveiled **D**eductions **U**nder **S**upervision。剧本清洗 + harness
- **前端工厂** — 读同一条事件流，批量生产各游戏的脸
- **Poker** — 大模型坐一桌打德州并互相嘴臭
- **Blotto** — 多个大模型玩 Blotto 攻防战，规则可变

剧本杀后端已实现，在做前端；两边意图在靠拢，想做成一个通用游戏引擎。
