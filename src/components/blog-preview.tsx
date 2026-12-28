'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { INIT_DELAY } from '@/consts'
import { useMarkdownRender } from '@/hooks/use-markdown-render'
import { useReadingFocus } from '@/hooks/use-reading-focus'
import { useSize } from '@/hooks/use-size'
import { BlogSidebar } from '@/components/blog-sidebar'
import { getActiveThemeId, useConfigStore } from '@/stores/config-store'
import type { Post } from '@/lib/posts'

type BlogPreviewProps = {
	post: Post
	markdown: string
	prev?: Post
	next?: Post
}

function calcReadingStats(markdown: string) {
	const plain = markdown
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/`[^`]*`/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/[#>*_\-~]/g, ' ')
	const cjkCount = (plain.match(/[\u4e00-\u9fa5]/g) || []).length
	const wordCount = (plain.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[a-zA-Z0-9_]+/g) || []).length
	const total = cjkCount + wordCount
	const minutes = Math.max(1, Math.ceil(cjkCount / 350 + wordCount / 200))
	return { total, minutes }
}

export function BlogPreview({ post, markdown, prev, next }: BlogPreviewProps) {
	const { title, tags, summary, cover } = post
	const date = post.date.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1年 $2月 $3日')
	const { maxSM: isMobile } = useSize()
	const { content, toc, loading } = useMarkdownRender(markdown)
	const proseRef = useRef<HTMLDivElement>(null)
	const { siteContent } = useConfigStore()
	const isBambooInk = getActiveThemeId(siteContent) === 'bamboo-ink'
	const summaryInContent = siteContent.summaryInContent ?? false
	const [progress, setProgress] = useState(0)

	useReadingFocus(proseRef, isBambooInk && !loading, content)

	const stats = useMemo(() => calcReadingStats(markdown), [markdown])

	useEffect(() => {
		if (isBambooInk) return
		let rafId = 0
		const updateProgress = () => {
			if (rafId) return
			rafId = window.requestAnimationFrame(() => {
				rafId = 0
				const scrollTop = window.scrollY || document.documentElement.scrollTop
				const docHeight = document.documentElement.scrollHeight - window.innerHeight
				setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0)
			})
		}
		updateProgress()
		window.addEventListener('scroll', updateProgress, { passive: true })
		return () => {
			if (rafId) window.cancelAnimationFrame(rafId)
			window.removeEventListener('scroll', updateProgress)
		}
	}, [isBambooInk])

	if (loading) {
		return null
	}

	return (
		<>
			{/* Subtle reading progress bar (hidden in bamboo-ink where BambooScrollRail replaces it) */}
			{!isBambooInk && (
				<div className='pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent'>
					<div
						className='bg-brand h-full origin-left transition-transform duration-75'
						style={{ transform: `scaleX(${progress})` }}
					/>
				</div>
			)}

			<div className='mx-auto flex max-w-[1140px] justify-center gap-6 px-6 pt-28 pb-12 max-sm:px-0'>
				<motion.article
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: Math.min(INIT_DELAY, 0.12) }}
					className='card bg-article static flex-1 overflow-auto rounded-xl p-8'>
					<div>
						<div className='article-title text-center text-2xl font-semibold'>{title}</div>

						{tags.length > 0 && (
							<div className='text-secondary mt-4 flex flex-wrap items-center justify-center gap-3 px-8 text-center text-sm'>
								{tags.map(t => (
									<span key={t}>#{t}</span>
								))}
							</div>
						)}

						<div className='text-secondary mt-3 flex flex-wrap items-center justify-center gap-2 text-center text-sm'>
							<span>{date}</span>
							{stats.total > 0 && (
								<>
									<span className='opacity-40'>·</span>
									<span>约 {stats.total.toLocaleString()} 字</span>
									<span className='opacity-40'>·</span>
									<span>{stats.minutes} 分钟阅读</span>
								</>
							)}
						</div>

						{summary && summaryInContent && <div className='text-secondary mt-6 cursor-text text-center text-sm'>“{summary}”</div>}

						<div ref={proseRef} data-reading-focus={isBambooInk ? 'true' : undefined} className='prose mt-6 max-w-none cursor-text'>
							{content}
						</div>

						{(prev || next) && (
							<nav className='mt-12 grid grid-cols-1 gap-3 border-t border-black/5 pt-6 sm:grid-cols-2'>
								{prev ? (
									<Link
										href={`/blog/${prev.slug}`}
										className='group flex items-center gap-3 rounded-xl border border-black/5 bg-white/50 px-4 py-3 transition-colors hover:bg-white/85'>
										<ArrowLeft className='text-secondary group-hover:text-brand h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-0.5' />
										<div className='min-w-0 flex-1'>
											<div className='text-secondary text-xs'>上一篇</div>
											<div className='group-hover:text-brand truncate text-sm font-medium transition-colors'>{prev.title}</div>
										</div>
									</Link>
								) : (
									<div />
								)}

								{next && (
									<Link
										href={`/blog/${next.slug}`}
										className='group flex items-center gap-3 rounded-xl border border-black/5 bg-white/50 px-4 py-3 text-right transition-colors hover:bg-white/85'>
										<div className='min-w-0 flex-1'>
											<div className='text-secondary text-xs'>下一篇</div>
											<div className='group-hover:text-brand truncate text-sm font-medium transition-colors'>{next.title}</div>
										</div>
										<ArrowRight className='text-secondary group-hover:text-brand h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5' />
									</Link>
								)}
							</nav>
						)}
					</div>
				</motion.article>

				{!isMobile && <BlogSidebar cover={cover} summary={summary} toc={toc} />}
			</div>
		</>
	)
}
