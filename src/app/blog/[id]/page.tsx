import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { allPosts, getPost, posts } from '@/lib/posts'
import { BlogPreview } from '@/components/blog-preview'

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
	return allPosts.map(post => ({ id: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const post = getPost((await params).id)
	return post ? { title: post.title, description: post.summary } : {}
}

export default async function Page({ params }: Props) {
	const post = getPost((await params).id)
	if (!post) notFound()

	const markdown = await readFile(path.join(process.cwd(), 'public/blogs', post.slug, 'index.md'), 'utf-8')
	const at = posts.indexOf(post)
	const listed = at >= 0
	return <BlogPreview post={post} markdown={markdown} prev={listed ? posts[at - 1] : undefined} next={listed ? posts[at + 1] : undefined} />
}
