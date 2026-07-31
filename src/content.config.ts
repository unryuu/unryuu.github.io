import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    column: z.string(),
    num: z.number(),
  }),
});

// 加一个项目 = 加一个 md 文件，首页的树和 /projects 都会自动带上它。
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    expansion: z.string().optional(),
    status: z.string().optional(),
    summary: z.string(),
    order: z.number(),
    // 首页那棵树的叶子。以 "- " 开头表示再缩进一层。
    children: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, projects };
