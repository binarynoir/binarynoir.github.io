import type { HeadConfig, TransformContext } from 'vitepress';
import data from '../../products.json' with { type: 'json' };

/** A product's page address without a trailing slash, so its sub-pages can be matched to it. */
const products = data.products.map((product) => ({
  ...product,
  url: product.url.replace(/\/$/, ''),
}));

function pageUrl(relativePath: string, siteUrl: string): string {
  return `${siteUrl}/${relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')}`;
}

/** The product a page belongs to. VS Code's page is under Markdown Tags', so the longest match wins. */
function productFor(url: string) {
  return products
    .filter((product) => `${url}/`.startsWith(`${product.url}/`))
    .sort((a, b) => b.url.length - a.url.length)[0];
}

/**
 * Link-preview tags for every page except blog posts, which get theirs from
 * @binarynoir/vitepress-blog. Product pages use the product's cover from `npm run covers`.
 */
export function socialHead(
  { pageData, siteData }: TransformContext,
  siteUrl: string,
): HeadConfig[] {
  if (pageData.frontmatter.blog || pageData.isNotFound) return [];
  const url = pageUrl(pageData.relativePath, siteUrl);
  const product = productFor(url);

  let title = pageData.title || siteData.title;
  let image = '/site-cover.png';
  let alt = 'The BinaryNoir detective beside the words "Open source: BinaryNoir"';
  if (product) {
    const isProductPage = url.replace(/\/$/, '') === product.url;
    // On its own, a title like "Hints Demo" or "VitePress" doesn't say what it is about.
    if (isProductPage || !pageData.title) title = product.name;
    else if (!title.includes(product.name)) title = `${product.name}: ${title}`;
    image = `/covers/${product.id}.png`;
    alt = `The BinaryNoir detective beside the words "${product.name}"`;
  } else if (pageData.relativePath.startsWith('services/')) {
    image = '/services-cover.png';
    alt = 'The BinaryNoir detective beside the words "Now offering services"';
  }

  return [
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: pageData.description || siteData.description }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:image', content: siteUrl + image }],
    ['meta', { property: 'og:image:alt', content: alt }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ];
}
