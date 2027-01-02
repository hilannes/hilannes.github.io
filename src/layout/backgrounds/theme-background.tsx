'use client'

import dynamic from 'next/dynamic'
import type { ThemeId } from '@/config/themes'
import WarmWinterLandscape from './warm-winter-landscape'

const BlurredBubblesBackground = dynamic(() => import('./blurred-bubbles'), { ssr: false })
const LotusMoonlight = dynamic(() => import('./lotus-moonlight'), { ssr: false })
const MonochromeGridCanvas = dynamic(() => import('./monochrome-grid-canvas'), { ssr: false })

interface ThemeBackgroundProps {
	themeId: ThemeId
	bubbleColors?: string[]
	regenerateKey?: number
}

export function ThemeBackground({ themeId, bubbleColors, regenerateKey = 0 }: ThemeBackgroundProps) {
	if (themeId === 'lotus-moonlight') {
		return <LotusMoonlight />
	}

	if (themeId === 'monochrome-grid') {
		return <MonochromeGridCanvas />
	}

	if (themeId === 'warm-winter') {
		return <WarmWinterLandscape />
	}

	// glass-sky & glass-spring
	return <BlurredBubblesBackground colors={bubbleColors} regenerateKey={regenerateKey} />
}
