import index from '@/../public/blogs/index.json'

export type Post = {
	slug: string
	title: string
	/** 对应工作或资料收集的月份，如 2026-11 */
	date: string
	category: string
	tags: string[]
	summary: string
	cover: string
	/** 项目的延伸资料，只从项目文章里链接，不进文章列表 */
	unlisted?: boolean
}

export const allPosts = index as Post[]

/** 文章列表：新的在前，同月的按 index.json 里的顺序 */
export const posts: Post[] = allPosts.filter(post => !post.unlisted).sort((a, b) => b.date.localeCompare(a.date))

export const getPost = (slug: string) => allPosts.find(post => post.slug === slug)
