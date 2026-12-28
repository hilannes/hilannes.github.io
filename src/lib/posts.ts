import index from '@/../public/blogs/index.json'

export type Post = {
	slug: string
	title: string
	date: string
	tags: string[]
	summary: string
	cover: string
}

/** 文章目录：新文章排前，同一天的按 index.json 里的顺序 */
export const posts: Post[] = [...(index as Post[])].sort((a, b) => b.date.localeCompare(a.date))

export const getPost = (slug: string) => posts.find(post => post.slug === slug)
