'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, FileText, FolderGit2, Gamepad2, Home, Search, Share2, User } from 'lucide-react'
import { posts } from '@/lib/posts'
import { cn } from '@/lib/utils'

type CommandItem =
	| {
			id: string
			type: 'nav'
			label: string
			subtitle?: string
			href: string
			keywords: string
			icon: React.ComponentType<{ className?: string }>
	  }
	| {
			id: string
			type: 'blog'
			slug: string
			label: string
			date: string
			tags: string[]
			summary?: string
			href: string
			keywords: string
	  }

const NAV_COMMANDS: Extract<CommandItem, { type: 'nav' }>[] = [
	{ id: 'nav-home', type: 'nav', label: '首页', href: '/', keywords: 'home index', icon: Home },
	{ id: 'nav-projects', type: 'nav', label: '项目作品', subtitle: '主要项目与协作项目', href: '/projects', keywords: 'projects 作品', icon: FolderGit2 },
	{ id: 'nav-blog', type: 'nav', label: '文章笔记', subtitle: '阅读笔记、推荐阅读与项目复盘', href: '/blog', keywords: 'blog posts 博客', icon: BookOpen },
	{ id: 'nav-share', type: 'nav', label: '开源工具', subtitle: 'GitHub 开源项目清单', href: '/share', keywords: 'share github 工具', icon: Share2 },
	{ id: 'nav-games', type: 'nav', label: '游戏经历', subtitle: '喜爱的游戏与通关记录', href: '/games', keywords: 'games', icon: Gamepad2 },
	{ id: 'nav-about', type: 'nav', label: '个人简介', href: '/about', keywords: 'about me', icon: User }
]

const blogCommands: Extract<CommandItem, { type: 'blog' }>[] = posts.map(post => ({
	id: `blog-${post.slug}`,
	type: 'blog',
	slug: post.slug,
	label: post.title,
	date: post.date,
	tags: post.tags,
	summary: post.summary,
	href: `/blog/${post.slug}`,
	keywords: `${post.title} ${post.slug} ${post.tags.join(' ')} ${post.summary}`.toLowerCase()
}))

export function CommandPalette() {
	const router = useRouter()
	const [open, setOpen] = useState(false)
	const [query, setQuery] = useState('')
	const [activeIndex, setActiveIndex] = useState(0)
	const inputRef = useRef<HTMLInputElement>(null)
	const listRef = useRef<HTMLDivElement>(null)

	// Global Cmd+K / Ctrl+K listener
	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault()
				if (!document.body.inert) setOpen(prev => !prev)
			} else if (e.key === 'Escape' && open) {
				e.preventDefault()
				setOpen(false)
			}
		}
		window.addEventListener('keydown', onKeyDown)
		return () => window.removeEventListener('keydown', onKeyDown)
	}, [open])

	useEffect(() => {
		if (open) {
			setQuery('')
			setActiveIndex(0)
			const timer = window.setTimeout(() => inputRef.current?.focus(), 20)
			return () => window.clearTimeout(timer)
		}
	}, [open])

	const results = useMemo<CommandItem[]>(() => {
		const q = query.trim().toLowerCase()
		if (!q) {
			return [...NAV_COMMANDS, ...blogCommands]
		}

		const terms = q.split(/\s+/).filter(Boolean)
		const matches = (text: string) => terms.every(term => text.includes(term))

		const matchedBlogs = blogCommands.filter(b => matches(b.keywords)).slice(0, 12)
		const matchedNav = NAV_COMMANDS.filter(n => matches(`${n.label} ${n.subtitle || ''} ${n.keywords}`.toLowerCase()))

		return [...matchedBlogs, ...matchedNav]
	}, [query])

	useEffect(() => {
		setActiveIndex(0)
	}, [query])

	const handleSelect = (item: CommandItem) => {
		setOpen(false)
		router.push(item.href)
	}

	const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (results.length === 0) return

		if (e.key === 'ArrowDown') {
			e.preventDefault()
			setActiveIndex(prev => (prev + 1) % results.length)
		} else if (e.key === 'ArrowUp') {
			e.preventDefault()
			setActiveIndex(prev => (prev - 1 + results.length) % results.length)
		} else if (e.key === 'Enter') {
			e.preventDefault()
			const target = results[activeIndex]
			if (target) handleSelect(target)
		}
	}

	// Keep active item scrolled into view
	useEffect(() => {
		const el = listRef.current?.querySelector(`[data-cmd-index="${activeIndex}"]`)
		if (el) {
			el.scrollIntoView({ block: 'nearest' })
		}
	}, [activeIndex])

	return (
		<AnimatePresence>
			{open && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.14 }}
					className='fixed inset-0 z-[100] flex items-start justify-center bg-black/20 px-4 pt-[14vh] backdrop-blur-[2px]'
					onMouseDown={e => {
						if (e.target === e.currentTarget) setOpen(false)
					}}>
					<motion.div
						initial={{ opacity: 0, scale: 0.96, y: -8 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.97, y: -6 }}
						transition={{ duration: 0.16, ease: 'easeOut' }}
						className='w-full max-w-[560px] overflow-hidden rounded-2xl border border-white/80 bg-white/88 shadow-2xl backdrop-blur-xl'>
						<div className='flex items-center gap-3 border-b border-black/5 px-4 py-3.5'>
							<Search className='text-secondary h-4 w-4 shrink-0' />
							<input
								ref={inputRef}
								type='text'
								value={query}
								onChange={e => setQuery(e.target.value)}
								onKeyDown={handleInputKeyDown}
								placeholder='搜索文章标题、标签、摘要，或跳转页面...'
								className='text-primary placeholder:text-secondary/70 w-full bg-transparent text-sm outline-none'
							/>
							<kbd className='text-secondary hidden shrink-0 rounded-md border border-black/10 bg-black/[0.03] px-1.5 py-0.5 font-mono text-[11px] sm:inline-block'>
								ESC
							</kbd>
						</div>

						<div ref={listRef} className='max-h-[380px] overflow-y-auto p-2'>
							{results.length === 0 ? (
								<div className='text-secondary py-10 text-center text-sm'>没有找到匹配的文章或页面</div>
							) : (
								results.map((item, idx) => {
									const isActive = idx === activeIndex
									if (item.type === 'nav') {
										const Icon = item.icon
										return (
											<button
												key={item.id}
												type='button'
												data-cmd-index={idx}
												onMouseEnter={() => setActiveIndex(idx)}
												onClick={() => handleSelect(item)}
												className={cn(
													'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
													isActive ? 'bg-brand/12 text-primary' : 'text-primary/90 hover:bg-black/[0.04]'
												)}>
												<Icon className={cn('h-4 w-4 shrink-0', isActive ? 'text-brand' : 'text-secondary')} />
												<div className='min-w-0 flex-1'>
													<div className='truncate text-sm font-medium'>{item.label}</div>
													{item.subtitle && <div className='text-secondary truncate text-xs'>{item.subtitle}</div>}
												</div>
												<span className='text-secondary shrink-0 text-[11px]'>页面</span>
											</button>
										)
									}

									return (
										<button
											key={item.id}
											type='button'
											data-cmd-index={idx}
											onMouseEnter={() => setActiveIndex(idx)}
											onClick={() => handleSelect(item)}
											className={cn(
												'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
												isActive ? 'bg-brand/12 text-primary' : 'text-primary/90 hover:bg-black/[0.04]'
											)}>
											<FileText className={cn('h-4 w-4 shrink-0', isActive ? 'text-brand' : 'text-secondary')} />
											<div className='min-w-0 flex-1'>
												<div className='truncate text-sm font-medium'>{item.label}</div>
												{item.tags.length > 0 && (
													<div className='text-secondary mt-0.5 flex flex-wrap gap-1.5 truncate text-xs'>
														{item.tags.slice(0, 4).map(tag => (
															<span key={tag}>#{tag}</span>
														))}
													</div>
												)}
											</div>
											<span className='text-secondary shrink-0 text-xs'>{item.date}</span>
										</button>
									)
								})
							)}
						</div>

						<div className='text-secondary flex items-center justify-between border-t border-black/5 px-4 py-2 text-[11px]'>
							<div className='flex items-center gap-3'>
								<span>↑↓ 选择</span>
								<span>↵ 打开</span>
							</div>
							<span>Ctrl / ⌘ + K 快速呼出</span>
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	)
}
