'use client'

import './bamboo-home.css'
import './bamboo-opening.css'
import HiCard from './hi-card'
import ArtCard from './art-card'
import ClockCard from './clock-card'
import CalendarCard from './calendar-card'
import SocialButtons from './social-buttons'
import ShareCard from './share-card'
import FeaturedCard from './featured-card'
import ArticleCard from './article-card'
import BeianCard from './beian-card'
import { useSize } from '@/hooks/use-size'
import { getActiveThemeId, useConfigStore } from '@/stores/config-store'
import { useLayoutEffect, useState } from 'react'

export default function Home() {
	const { maxSM, init } = useSize()
	const { siteContent } = useConfigStore()
	const [opening, setOpening] = useState(() => getActiveThemeId(siteContent) === 'bamboo-ink')

	useLayoutEffect(() => {
		if (!opening || !init) return
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setOpening(false)
			return
		}

		// 只等待本次开场的 CSS 动画，排除常驻的动效和其他页面的过渡。
		let active = true
		const frame = requestAnimationFrame(() => {
			const animations = document.getAnimations().filter(a => a instanceof CSSAnimation && a.animationName.startsWith('bamboo-'))
			Promise.allSettled(animations.map(a => a.finished)).then(() => {
				if (active) setOpening(false)
			})
		})
		return () => {
			active = false
			cancelAnimationFrame(frame)
		}
	}, [init, opening])

	return (
		<div data-opening={opening || undefined} className='home-cards max-sm:flex max-sm:flex-col max-sm:items-center max-sm:gap-6 max-sm:pt-28 max-sm:pb-20'>
			<ArtCard />
			<HiCard />
			{!maxSM && <ClockCard />}
			{!maxSM && <CalendarCard />}
			<SocialButtons />
			<FeaturedCard />
			<ArticleCard />
			{!maxSM && <ShareCard />}
			<BeianCard />
		</div>
	)
}
