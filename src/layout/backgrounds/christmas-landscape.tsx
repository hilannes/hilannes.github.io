'use client'

import { useEffect, useRef } from 'react'

export default function ChristmasLandscape() {
	return (
		<div aria-hidden='true' className='christmas-landscape pointer-events-none fixed inset-0 z-0 overflow-hidden'>
			<div className='christmas-forest' />
			<div className='christmas-tree' data-side='left' />
			<div className='christmas-tree' data-side='right' />
			<Snow />
			<div className='christmas-lights' />
		</div>
	)
}

type Flake = { x: number; y: number; r: number; speed: number; drift: number; phase: number }

// 飘雪。数量随屏幕大小变化，限制在每秒约 30 帧；切到后台或系统要求减少动效时停下。
function Snow() {
	const ref = useRef<HTMLCanvasElement>(null)

	useEffect(() => {
		const canvas = ref.current
		const ctx = canvas?.getContext('2d')
		if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

		let flakes: Flake[] = []
		let frame = 0
		let last = 0

		function resize() {
			canvas!.width = window.innerWidth
			canvas!.height = window.innerHeight
			const count = Math.min(110, Math.round((window.innerWidth * window.innerHeight) / 11000))
			flakes = Array.from({ length: count }, () => {
				const near = Math.random() ** 2.2
				return {
					x: Math.random() * window.innerWidth,
					y: Math.random() * window.innerHeight,
					r: 1.1 + near * 3,
					speed: 16 + near * 34,
					drift: 5 + Math.random() * 12,
					phase: Math.random() * Math.PI * 2
				}
			})
		}

		function tick(now: number) {
			frame = requestAnimationFrame(tick)
			const elapsed = now - last
			if (elapsed < 32) return
			last = now
			const step = Math.min(elapsed, 100) / 1000
			const { width, height } = canvas!
			ctx!.clearRect(0, 0, width, height)
			for (const flake of flakes) {
				flake.y += flake.speed * step
				if (flake.y > height + 6) {
					flake.y = -6
					flake.x = Math.random() * width
				}
				const x = flake.x + Math.sin(now / 1900 + flake.phase) * flake.drift
				ctx!.beginPath()
				ctx!.arc(x, flake.y, flake.r + 0.7, 0, Math.PI * 2)
				ctx!.fillStyle = '#7f9c9033'
				ctx!.fill()
				ctx!.beginPath()
				ctx!.arc(x, flake.y, flake.r, 0, Math.PI * 2)
				ctx!.fillStyle = '#ffffff'
				ctx!.fill()
			}
		}

		function toggle() {
			cancelAnimationFrame(frame)
			if (!document.hidden) frame = requestAnimationFrame(tick)
		}

		resize()
		toggle()
		window.addEventListener('resize', resize)
		document.addEventListener('visibilitychange', toggle)
		return () => {
			cancelAnimationFrame(frame)
			window.removeEventListener('resize', resize)
			document.removeEventListener('visibilitychange', toggle)
		}
	}, [])

	return <canvas ref={ref} className='christmas-snow' />
}
