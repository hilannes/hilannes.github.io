'use client'

import { useState } from 'react'
import { Input } from '@/components/ui'
import { cn } from '@/lib/utils'
import shares from './list.json'

const LEVELS = [
	{ id: 'deep', title: '深入学习与使用' },
	{ id: 'light', title: '初步了解' }
]
const TAGS = [...new Set(shares.map(item => item.tag))]

export default function ShareList() {
	const [keyword, setKeyword] = useState('')
	const [tag, setTag] = useState('')

	const query = keyword.trim().toLowerCase()
	const visible = shares.filter(item => (!tag || item.tag === tag) && `${item.name} ${item.description}`.toLowerCase().includes(query))

	return (
		<div className='mx-auto w-full max-w-[1080px] px-6 pt-28 pb-16 max-sm:px-4'>
			<Input type='text' aria-label='搜索项目' placeholder='搜索项目' value={keyword} onChange={e => setKeyword(e.target.value)} className='mx-auto block max-w-md' />

			<div className='mt-4 flex flex-wrap justify-center gap-2'>
				{['', ...TAGS].map(item => (
					<button
						type='button'
						key={item}
						aria-pressed={tag === item}
						onClick={() => setTag(item)}
						className={cn(
							'filter-pill rounded-full border px-3.5 py-1.5 text-[13px] transition-colors',
							tag === item ? 'filter-pill-active border-brand bg-brand text-white' : 'border-border bg-card text-secondary hover:text-primary'
						)}>
						{item || '全部'}
					</button>
				))}
			</div>

			{LEVELS.map(level => {
				const items = visible.filter(item => item.level === level.id)
				if (items.length === 0) return null
				const deep = level.id === 'deep'
				return (
					<section key={level.id} className='mt-10'>
						<h2 className='section-title flex w-fit items-baseline gap-3 text-lg font-semibold'>
							{level.title}
							<span className='text-secondary text-sm font-normal'>{items.length} 个</span>
						</h2>
						<ul className={cn('mt-4 grid gap-5', deep ? 'grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1' : 'grid-cols-2 max-md:grid-cols-1')}>
							{items.map(item => (
								<li key={item.url}>
									<a
										href={item.url}
										target='_blank'
										rel='noreferrer'
										className={cn('group card hover:border-brand/40 relative flex h-full rounded-3xl p-5 transition-colors', deep ? 'flex-col' : 'items-start gap-4')}>
										<span className={cn('flex min-w-0 items-center gap-3.5', !deep && 'contents')}>
											<img src={item.logo} alt='' className={cn('shrink-0 rounded-xl object-cover', deep ? 'h-12 w-12' : 'h-10 w-10')} />
											{deep && <Heading item={item} />}
										</span>
										<span className={cn('text-secondary text-[13px] leading-relaxed', deep && 'mt-3.5')}>
											{!deep && <Heading item={item} />}
											<span className={cn(!deep && 'mt-1 block')}>{item.description}</span>
										</span>
									</a>
								</li>
							))}
						</ul>
					</section>
				)
			})}

			{visible.length === 0 && <p className='text-secondary mt-16 text-center text-sm'>没有匹配的项目</p>}
		</div>
	)
}

function Heading({ item }: { item: (typeof shares)[number] }) {
	return (
		<span className='block min-w-0'>
			<span className='text-primary group-hover:text-brand block text-[15px] font-semibold break-words transition-colors'>{item.name}</span>
			<span className='text-secondary mt-1 block text-xs'>{item.tag}</span>
		</span>
	)
}
