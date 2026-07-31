# unryuu.github.io

作品集 + 博客。Astro，纯静态，推 main 自动部署。

## 加一篇文章

在 `src/content/blog/` 放一个 md，frontmatter 三个字段：

```yaml
---
title: "标题"
column: "一支签的解"
num: 15
---
```

`column` 决定它归到哪个栏目，`num` 决定排序（倒序）。文件名就是网址，例如 `qian-015.md` → `/blog/qian-015/`。

文章正文来自 `D:\HOMO\SHIT\成品\`，导入脚本会把纯文本稿的单行段落补成 markdown 段落。

## 加一个项目

在 `src/content/projects/` 放一个 md：

```yaml
---
title: "名字"
expansion: "过度正经的展开"   # 可选
status: "在搭"                # 可选
summary: "一句话"
order: 9
children:
  - "子模块 · 干什么"
  - "- 再下一层"              # 以 "- " 开头表示缩进一层
---
```

首页那棵树会自动带上它，同时生成 `/projects/<文件名>/`。

## 本地跑

```bash
npm install
npm run dev
```
