import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.num - a.data.num,
  );
  return rss({
    title: 'unryuu',
    description: '作品与博客',
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.column,
      link: `/blog/${p.id}/`,
    })),
  });
}
