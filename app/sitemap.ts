import type { MetadataRoute } from 'next'

const siteUrl = 'https://kitengelainjerahub.co.ke'

const pages = [
  '',
  '/blog',
  '/blog/berbere-spice-guide',
  '/blog/doro-wot-chicken-stew',
  '/blog/ethiopian-coffee-ceremony',
  '/blog/ethiopian-food-kitengela',
  '/blog/health-benefits-teff',
  '/blog/how-to-eat-ethiopian-food',
  '/blog/shiro-wot-recipe',
  '/blog/sudanese-and-ethiopian-food-culture',
  '/blog/sudanese-food-kitengela',
  '/blog/what-is-injera-ethiopian-flatbread',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({ url: `${siteUrl}${page}` }))
}
