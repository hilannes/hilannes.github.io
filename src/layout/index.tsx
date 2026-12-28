'use client'

import { type PropsWithChildren, useEffect } from 'react'
import { useCenterInit } from '@/hooks/use-center'
import { useSize, useSizeInit } from '@/hooks/use-size'
import { getActiveThemeId, useConfigStore } from '@/stores/config-store'
import { applyThemeToDocument, getThemePreset } from '@/config/themes'
import { ThemeBackground } from './backgrounds/theme-background'
import NavCard from '@/components/nav-card'
import { ScrollTopButton } from '@/components/scroll-top-button'
import { CommandPalette } from '@/components/command-palette'
import { BambooScrollRail } from '@/components/bamboo-scroll-rail'

export default function Layout({ children }: PropsWithChildren) {
	useCenterInit()
	useSizeInit()
	const { siteContent } = useConfigStore()
	const { maxSM, init } = useSize()
	const themeId = getActiveThemeId(siteContent)

	useEffect(() => {
		applyThemeToDocument(themeId)
	}, [themeId])

	return (
		<>
			<ThemeBackground themeId={themeId} bubbleColors={getThemePreset(themeId).backgroundColors} regenerateKey={0} />

			<main className='relative z-10 h-full'>
				{children}
				<NavCard />
			</main>

			<CommandPalette />
			{themeId === 'bamboo-ink' && <BambooScrollRail />}
			{maxSM && init && <ScrollTopButton className='bg-brand/20 fixed right-6 bottom-8 z-50 shadow-md' />}
		</>
	)
}
