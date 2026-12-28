import siteContent from '@/config/site-content.json'
import { SITE_URL } from '@/consts'
import { posts } from '@/lib/posts'

export const dynamic = 'force-static'

const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function GET(): Response {
	const { title, description } = siteContent.meta
	const items = posts
		.map(post => {
			const link = `${SITE_URL}/blog/${post.slug}/`
			return `<item><title>${escapeXml(post.title)}</title><link>${link}</link><guid>${link}</guid><description>${escapeXml(post.summary)}</description><pubDate>${new Date(post.date).toUTCString()}</pubDate></item>`
		})
		.join('')

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(title)}</title><link>${SITE_URL}</link><description>${escapeXml(description)}</description><language>zh-CN</language>${items}</channel></rss>`,
		{ headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } }
	)
}
