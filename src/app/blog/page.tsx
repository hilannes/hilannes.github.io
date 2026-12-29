import type { Metadata } from 'next'
import { posts } from '@/lib/posts'
import PostRow from './post-row'
import reading from './reading.json'

export const metadata: Metadata = { title: '文章笔记' }

const sections = ['阅读笔记', '项目复盘'].map(name => ({ name, items: posts.filter(post => post.category === name) }))

export default function Page() {
	const [notes, reviews] = sections
	return (
		<div className='mx-auto flex w-full max-w-[888px] flex-col gap-10 px-6 pt-28 pb-16 max-sm:px-4'>
			<h1 className='sr-only'>文章笔记</h1>
			<PostList {...notes} />

			<section>
				<h2 className='section-title text-lg font-semibold'>推荐阅读</h2>
				<div className='card relative mt-4 divide-y divide-black/5'>
					{reading.map(group => (
						<div key={group.topic} className='py-5 first:pt-1 last:pb-1'>
							<h3 className='text-brand text-sm font-semibold'>{group.topic}</h3>
							<ul className='mt-1'>
								{group.items.map(item => (
									<li key={item.url}>
										<a href={item.url} target='_blank' rel='noreferrer' className='group block py-2.5'>
											<span className='flex items-baseline justify-between gap-4 max-sm:flex-col max-sm:gap-0.5'>
												<span className='group-hover:text-brand text-[15px] leading-6 font-medium transition-colors'>{item.title}</span>
												<span className='text-secondary shrink-0 text-[13px] tabular-nums'>
													{item.publisher}，{item.date}
												</span>
											</span>
											<span className='text-secondary mt-0.5 block text-[13px] leading-relaxed'>{item.text}</span>
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</section>

			<PostList {...reviews} />
		</div>
	)
}

function PostList({ name, items }: (typeof sections)[number]) {
	return (
		<section>
			<h2 className='section-title text-lg font-semibold'>{name}</h2>
			<div className='card relative mt-4'>
				{items.map(post => (
					<PostRow key={post.slug} post={post} />
				))}
			</div>
		</section>
	)
}
