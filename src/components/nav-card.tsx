'use client'

import Card from '@/components/card'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { useCenterStore } from '@/hooks/use-center'
import { CARD_SPACING } from '@/consts'
import ScrollOutlineSVG from '@/svgs/scroll-outline.svg'
import ScrollFilledSVG from '@/svgs/scroll-filled.svg'
import ProjectsFilledSVG from '@/svgs/projects-filled.svg'
import ProjectsOutlineSVG from '@/svgs/projects-outline.svg'
import AboutFilledSVG from '@/svgs/about-filled.svg'
import AboutOutlineSVG from '@/svgs/about-outline.svg'
import ShareFilledSVG from '@/svgs/share-filled.svg'
import ShareOutlineSVG from '@/svgs/share-outline.svg'
import GameFilledSVG from '@/svgs/game-filled.svg'
import GameOutlineSVG from '@/svgs/game-outline.svg'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import { cn } from '@/lib/utils'
import { useSize } from '@/hooks/use-size'
import { AVATAR_URL, useConfigStore } from '@/stores/config-store'
import cardStyles from '@/config/card-styles.json'

const list = [
	{ icon: ProjectsOutlineSVG, iconActive: ProjectsFilledSVG, label: '项目作品', href: '/projects' },
	{ icon: ScrollOutlineSVG, iconActive: ScrollFilledSVG, label: '文章笔记', href: '/blog' },
	{ icon: ShareOutlineSVG, iconActive: ShareFilledSVG, label: '开源工具', href: '/share' },
	{ icon: GameOutlineSVG, iconActive: GameFilledSVG, label: '游戏经历', href: '/games' },
	{ icon: AboutOutlineSVG, iconActive: AboutFilledSVG, label: '个人简介', href: '/about' }
]

const extraSize = 8

export default function NavCard() {
	const pathname = usePathname().replace(/(.)\/$/, '$1')
	const center = useCenterStore()
	const [show, setShow] = useState(false)
	const { maxSM, maxHome } = useSize()
	const [hoveredIndex, setHoveredIndex] = useState<number>(0)
	const { siteContent } = useConfigStore()
	const styles = cardStyles.navCard
	const hiCardStyles = cardStyles.hiCard

	const activeIndex = useMemo(() => {
		const index = list.findIndex(item => pathname.startsWith(item.href))
		return index >= 0 ? index : undefined
	}, [pathname])

	useEffect(() => {
		setShow(true)
	}, [])

	const homeStacked = pathname === '/' && maxHome
	const form = pathname === '/' && !homeStacked ? 'full' : 'icons'

	const itemHeight = form === 'full' ? 52 : 28

	let position = useMemo(() => {
		if (form === 'full') {
			const x = center.x - hiCardStyles.width / 2 - styles.width - CARD_SPACING
			const y = center.y + hiCardStyles.height / 2 - styles.height
			return { x, y }
		}

		return {
			x: 24,
			y: 16
		}
	}, [form, center, styles, hiCardStyles])

	const size = useMemo(() => {
		if (form === 'icons') return { width: 340, height: 64 }
		else return { width: styles.width, height: styles.height }
	}, [form, styles])

	useEffect(() => {
		if (form === 'icons' && activeIndex !== undefined && hoveredIndex !== activeIndex) {
			const timer = setTimeout(() => {
				setHoveredIndex(activeIndex)
			}, 1500)
			return () => clearTimeout(timer)
		}
	}, [hoveredIndex, activeIndex, form])

	if (maxSM || homeStacked) position = { x: center.x - size.width / 2, y: 16 }

	if (show)
		return (
			<Card
				order={styles.order}
				width={size.width}
				height={size.height}
				x={position.x}
				y={position.y}
				className={clsx('home-nav overflow-hidden', form === 'icons' && 'flex items-center gap-6 p-3')}>
				<Link className='flex items-center gap-3 whitespace-nowrap' href='/'>
					<img
						src={AVATAR_URL}
						alt='avatar'
						width={40}
						height={40}
						style={{ boxShadow: ' 0 12px 20px -5px #E2D9CE' }}
						className='nav-card-avatar h-10 w-10 shrink-0 rounded-full object-cover'
					/>
					{form === 'full' && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.2, delay: 0.08 }}
							className='flex items-center gap-3 whitespace-nowrap'>
							<span className='font-averia mt-1 text-2xl leading-none font-medium'>{siteContent.meta.title}</span>
						</motion.div>
					)}
				</Link>

				{form !== 'icons' && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.2, delay: 0.1 }}
						className='text-secondary mt-6 text-sm whitespace-nowrap'>
						作品集
					</motion.div>
				)}

				<motion.div
					initial={form === 'full' ? { opacity: 0 } : false}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.2, delay: 0.12 }}
					className={cn('relative mt-2 space-y-2', form === 'icons' && 'mt-0 flex items-center gap-6 space-y-0')}>
					<motion.div
						className='nav-hover-pill absolute max-w-[230px] rounded-full border'
						layoutId='nav-hover'
						initial={false}
						animate={
							form === 'icons'
								? {
										left: hoveredIndex * (itemHeight + 24) - extraSize,
										top: -extraSize,
										width: itemHeight + extraSize * 2,
										height: itemHeight + extraSize * 2
									}
								: { top: hoveredIndex * (itemHeight + 8), left: 0, width: '100%', height: itemHeight }
						}
						transition={{
							type: 'spring',
							stiffness: 400,
							damping: 30
						}}
						style={{ backgroundImage: 'linear-gradient(to right bottom, var(--color-border) 60%, var(--color-card) 100%)' }}
					/>

					{list.map((item, index) => (
						<Link
							key={item.href}
							href={item.href}
							className={cn(
								'text-secondary text-md relative z-10 flex items-center gap-3 rounded-full px-5 py-3 whitespace-nowrap',
								form === 'icons' && 'p-0'
							)}
							onMouseEnter={() => setHoveredIndex(index)}>
							<div className='flex h-7 w-7 shrink-0 items-center justify-center'>
								{hoveredIndex == index ? <item.iconActive className='text-brand absolute h-7 w-7' /> : <item.icon className='absolute h-7 w-7' />}
							</div>
							{form !== 'icons' && <span className={clsx('whitespace-nowrap', index == hoveredIndex && 'text-primary font-medium')}>{item.label}</span>}
						</Link>
					))}
				</motion.div>
			</Card>
		)
}
