import { SITE_URL } from '../consts';
import { prompts } from '../data/prompts-data';
import { categories } from '../data/categories';
import { blogPosts } from '../data/blog';

export function generateSitemapXml(): string {
  const staticPages = [
    { url: `${SITE_URL}/`, priority: '1.0', changefreq: 'daily' },
    { url: `${SITE_URL}/generate`, priority: '0.9', changefreq: 'daily' },
    { url: `${SITE_URL}/prompt-codes`, priority: '0.8', changefreq: 'weekly' },
    { url: `${SITE_URL}/blog`, priority: '0.8', changefreq: 'daily' },
    { url: `${SITE_URL}/about`, priority: '0.7', changefreq: 'monthly' },
    { url: `${SITE_URL}/contact`, priority: '0.7', changefreq: 'monthly' },
    { url: `${SITE_URL}/privacy-policy`, priority: '0.3', changefreq: 'yearly' },
    { url: `${SITE_URL}/terms-conditions`, priority: '0.3', changefreq: 'yearly' },
    { url: `${SITE_URL}/privacy`, priority: '0.3', changefreq: 'yearly' },
    { url: `${SITE_URL}/terms`, priority: '0.3', changefreq: 'yearly' },
  ];

  const categoryUrls = categories.map((cat) => ({
    url: `${SITE_URL}/category/${cat.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
  }));

  const promptUrls = prompts.map((prompt) => ({
    url: `${SITE_URL}/prompts/${prompt.slug}`,
    priority: '0.9',
    changefreq: 'weekly',
  }));

  const blogUrls = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  }));

  const allUrls = [...staticPages, ...categoryUrls, ...promptUrls, ...blogUrls];

  const urlElements = allUrls
    .map(
      (item) => `  <url>
    <loc>${item.url}</loc>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlElements}
</urlset>`;
}
