'use client'

import { useState, useEffect } from 'react'
import Card from '@/components/card'
import { useCenterStore } from '@/hooks/use-center'
import { getActiveThemeId, useConfigStore } from '@/stores/config-store'
import { CARD_SPACING } from '@/consts'
import cardStyles from '@/config/card-styles.json'
import { Colon, SevenSegmentDigit } from '@/components/seven-segment'

export default function ClockCard() {
	const center = useCenterStore()
	const { siteContent } = useConfigStore()
	const [time, setTime] = useState(new Date())
	const styles = cardStyles.clockCard
	const hiCardStyles = cardStyles.hiCard
	const theme = getActiveThemeId(siteContent)
	const showSeconds = siteContent.clockShowSeconds ?? false

	useEffect(() => {
		const interval = showSeconds ? 1000 : 5000
		const timer = setInterval(() => {
			setTime(new Date())
		}, interval)

		return () => clearInterval(timer)
	}, [showSeconds])

	const hours = time.getHours().toString().padStart(2, '0')
	const minutes = time.getMinutes().toString().padStart(2, '0')
	const seconds = time.getSeconds().toString().padStart(2, '0')

	const x = center.x + CARD_SPACING + hiCardStyles.width / 2
	const y = center.y - styles.offset - styles.height

	return (
		<Card order={styles.order} width={styles.width} height={styles.height} x={x} y={y} className='home-clock p-2'>
			<div className='bg-secondary/20 card-rounded flex h-full w-full items-center justify-center gap-1.5 p-2'>
				{theme === 'warm-winter' ? (
					<WinterClock time={time} display={hours + ':' + minutes} seconds={showSeconds ? seconds : undefined} />
				) : theme === 'lotus-moonlight' ? (
					<time className='home-time' dateTime={hours + ':' + minutes + (showSeconds ? ':' + seconds : '')}>
						{hours}:{minutes}
						{showSeconds && <small>:{seconds}</small>}
					</time>
				) : (
					<>
						<SevenSegmentDigit value={parseInt(hours[0])} />
						<SevenSegmentDigit value={parseInt(hours[1])} />
						<Colon />
						<SevenSegmentDigit value={parseInt(minutes[0])} />
						<SevenSegmentDigit value={parseInt(minutes[1])} />
						{showSeconds && (
							<>
								<Colon />
								<SevenSegmentDigit value={parseInt(seconds[0])} />
								<SevenSegmentDigit value={parseInt(seconds[1])} />
							</>
						)}
					</>
				)}
			</div>
		</Card>
	)
}

const ticks = Array.from({ length: 60 }, (_, index) => {
	const major = index % 5 === 0
	return <line key={index} transform={`rotate(${index * 6})`} y1='-41' y2={major ? -35 : -39} stroke={major ? '#bd4a20' : '#5a3b28'} strokeWidth={major ? 2 : 0.9} opacity={major ? 1 : 0.5} />
})

// 二十四节气按寿星公式推算，2027 到 2081 年都适用。
const TERMS: [string, number][] = [
	['小寒', 5.4055], ['大寒', 20.12], ['立春', 3.87], ['雨水', 18.73], ['惊蛰', 5.63], ['春分', 20.646],
	['清明', 4.81], ['谷雨', 20.1], ['立夏', 5.52], ['小满', 21.04], ['芒种', 5.678], ['夏至', 21.37],
	['小暑', 7.108], ['大暑', 22.83], ['立秋', 7.5], ['处暑', 23.13], ['白露', 7.646], ['秋分', 23.042],
	['寒露', 8.318], ['霜降', 23.438], ['立冬', 7.438], ['小雪', 22.36], ['大雪', 7.18], ['冬至', 21.94]
]

function nextTerm(now: Date) {
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
	for (let i = now.getMonth() * 2; ; i++) {
		const [name, base] = TERMS[i % 24]
		const year = now.getFullYear() + Math.floor(i / 24)
		const y = year % 100
		const leaps = Math.floor((i % 24 < 4 ? y - 1 : y) / 4)
		const date = new Date(year, (i % 24) >> 1, Math.floor(y * 0.2422 + base) - leaps)
		if (date < today) continue
		const days = Math.round((date.getTime() - today.getTime()) / 86400000)
		return days === 0 ? `今日${name}` : `距${name} ${days} 天`
	}
}

function WinterClock({ time, display, seconds }: { time: Date; display: string; seconds?: string }) {
	const hour = time.getHours()
	const minute = time.getMinutes() + (seconds ? time.getSeconds() / 60 : 0)
	return (
		<>
			<svg aria-hidden='true' width='94' height='94' viewBox='-50 -50 100 100' strokeLinecap='round'>
				<circle r='47' fill='#fbf6ea' stroke='#e3ae5c' strokeWidth='3.4' />
				{ticks}
				<line y1='4' y2='-21' stroke='#5a3b28' strokeWidth='4' transform={`rotate(${hour * 30 + minute / 2})`} />
				<line y1='6' y2='-32' stroke='#5a3b28' strokeWidth='2.4' transform={`rotate(${minute * 6})`} />
				{seconds && <line y1='9' y2='-36' stroke='#bd4a20' transform={`rotate(${time.getSeconds() * 6})`} />}
				<circle r='3.6' fill='#bd4a20' />
			</svg>
			<time className='home-time' dateTime={seconds ? display + ':' + seconds : display}>
				{display}
				{seconds && <small>:{seconds}</small>}
				<span>{nextTerm(time)}</span>
			</time>
		</>
	)
}
