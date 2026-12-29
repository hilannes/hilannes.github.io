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
				{theme === 'christmas' ? (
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
	return <line key={index} transform={`rotate(${index * 6})`} y1='-41' y2={major ? -35 : -39} stroke={major ? '#b3242f' : '#1f4a38'} strokeWidth={major ? 2 : 0.9} opacity={major ? 1 : 0.5} />
})

function untilChristmas(now: Date) {
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
	const next = new Date(now.getFullYear(), 11, 25)
	if (today > next) next.setFullYear(next.getFullYear() + 1)
	const days = Math.round((next.getTime() - today.getTime()) / 86400000)
	return days === 0 ? '圣诞快乐' : `距圣诞 ${days} 天`
}

function WinterClock({ time, display, seconds }: { time: Date; display: string; seconds?: string }) {
	const hour = time.getHours()
	const minute = time.getMinutes() + (seconds ? time.getSeconds() / 60 : 0)
	return (
		<>
			<svg aria-hidden='true' width='94' height='94' viewBox='-50 -50 100 100' strokeLinecap='round'>
				<circle r='47' fill='#fbf6ea' stroke='#d9b064' strokeWidth='3.4' />
				{ticks}
				<line y1='4' y2='-21' stroke='#1f4a38' strokeWidth='4' transform={`rotate(${hour * 30 + minute / 2})`} />
				<line y1='6' y2='-32' stroke='#1f4a38' strokeWidth='2.4' transform={`rotate(${minute * 6})`} />
				{seconds && <line y1='9' y2='-36' stroke='#b3242f' transform={`rotate(${time.getSeconds() * 6})`} />}
				<circle r='3.6' fill='#b3242f' />
			</svg>
			<time className='home-time' dateTime={seconds ? display + ':' + seconds : display}>
				{display}
				{seconds && <small>:{seconds}</small>}
				<span>{untilChristmas(time)}</span>
			</time>
		</>
	)
}
