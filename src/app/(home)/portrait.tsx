import { useRef, type CSSProperties, type PointerEvent, type PropsWithChildren } from 'react'
import './profile.css'

// 开场时一片雪花拖着两道光绕过头像，再从右侧飞出。
const orbit = '197.89 157.51 A73 73 0 1 0 110.85 113.16'
const flight = `M-225 172 C-125 4 72 191.24 ${orbit} C141.36 192.65 293 172 427 42 Q494 -23 570 5`
const trail = `M-220 179 C-110 5 80 189.1 ${orbit} C140.96 191.59 293 183 427 49 Q494 -18 570 9`

// 头像四周的光点：位置、大小、闪烁的先后
const sparkles = [
	[92, 52, 6, 0],
	[262, 44, 7, -1.2],
	[281, 96, 5, -2.4],
	[84, 118, 4.5, -3],
	[250, 142, 4, -0.6],
	[318, 58, 4, -1.9]
] as const
const twinkle = (x: number, y: number, s: number) => `M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`

const snowflake = [0, 60, 120, 180, 240, 300]
	.map(a => {
		const at = (radius: number, turn = 0) => `${(Math.sin(((a + turn) * Math.PI) / 180) * radius).toFixed(1)} ${(-Math.cos(((a + turn) * Math.PI) / 180) * radius).toFixed(1)}`
		return `M0 0L${at(13)}M${at(6)}L${at(10, 26)}M${at(6)}L${at(10, -26)}`
	})
	.join('')

export default function Portrait({ children }: PropsWithChildren) {
	const ref = useRef<HTMLDivElement>(null)

	// 指针经过时柿枝跟着轻轻偏转
	function sway(e: PointerEvent<HTMLDivElement>) {
		const box = e.currentTarget.getBoundingClientRect()
		ref.current?.style.setProperty('--wind', (((e.clientX - box.left) / box.width - 0.5) * 7).toFixed(2))
	}

	return (
		<div ref={ref} className='portrait' onPointerMove={sway} onPointerLeave={() => ref.current?.style.setProperty('--wind', '0')}>
			<svg className='portrait-sparkle' viewBox='0 0 358 286' aria-hidden='true'>
				{sparkles.map(([x, y, size, delay]) => (
					<path key={x} d={twinkle(x, y, size)} fill='#d79a3c' style={{ animationDelay: `${delay}s` } as CSSProperties} />
				))}
			</svg>
			{children}
			<svg className='opening-brush' viewBox='0 0 358 286' fill='none' aria-hidden='true'>
				<path pathLength='1' d={flight} />
				<path pathLength='1' d={trail} />
				<g style={{ offsetPath: `path('${flight}')` }}>
					<path d={snowflake} stroke='#e9a94c' strokeWidth='1.8' />
				</g>
			</svg>
			<img className='portrait-branch' src='/images/theme/persimmon-branch.webp' alt='' width={480} height={435} />
			<img className='portrait-mug' src='/images/theme/mug.webp' alt='' width={272} height={240} />
			<svg className='portrait-steam' viewBox='0 0 44 44' aria-hidden='true'>
				{[10, 22, 34].map(x => (
					<path key={x} d={`M${x} 42C${x - 7} 33 ${x + 7} 25 ${x} 16S${x + 3} 5 ${x} 2`} />
				))}
			</svg>
		</div>
	)
}
