import type { Metadata } from 'next'
import { posts } from '@/lib/posts'
import PostRow from './post-row'

export const metadata: Metadata = { title: '文章笔记' }

const years = [...new Set(posts.map(post => post.date.slice(0, 4)))]

export default function Page() {
	return (
		<div className='flex flex-col items-center gap-6 px-6 pt-28 pb-16 max-sm:px-4'>
			{years.map(year => {
				const items = posts.filter(post => post.date.startsWith(year))
				return (
					<section key={year} className='card relative w-full max-w-[840px]'>
						<header className='mb-3 flex items-baseline gap-3'>
							<h1 className='text-lg font-medium'>{year}</h1>
							<span className='text-secondary text-sm'>{items.length} 篇</span>
						</header>
						{items.map(post => (
							<PostRow key={post.slug} post={post} />
						))}
					</section>
				)
			})}
		</div>
	)
}
