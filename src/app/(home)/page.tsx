'use client'

import './home.css'
import './opening.css'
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
	const { maxHome, init } = useSize()
	const { siteContent } = useConfigStore()
	const [opening, setOpening] = useState(() => getActiveThemeId(siteContent) === 'christmas')

	useLayoutEffect(() => {
		if (!opening || !init) return
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setOpening(false)
			return
		}

		// 只等待本次开场的 CSS 动画，排除常驻的动效和其他页面的过渡。
		let active = true
		const frame = requestAnimationFrame(() => {
			const animations = document.getAnimations().filter(a => a instanceof CSSAnimation && a.animationName.startsWith('christmas-') && a.effect?.getTiming().iterations !== Infinity)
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
		<div data-opening={opening || undefined} className='home-cards max-home:flex max-home:flex-col max-home:items-center max-home:gap-6 max-home:pt-28 max-home:pb-20'>
			<ArtCard />
			<HiCard />
			{!maxHome && <ClockCard />}
			{!maxHome && <CalendarCard />}
			<SocialButtons />
			<FeaturedCard />
			<ArticleCard />
			{!maxHome && <ShareCard />}
			<BeianCard />
		</div>
	)
}
