import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/consts'
import { posts } from '@/lib/posts'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
	const pages = ['', '/projects', '/blog', '/share', '/games', '/about'].map(path => ({ url: `${SITE_URL}${path}/` }))
	return [...pages, ...posts.map(post => ({ url: `${SITE_URL}/blog/${post.slug}/`, lastModified: new Date(post.date) }))]
}
