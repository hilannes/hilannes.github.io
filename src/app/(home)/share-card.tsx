'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Card from '@/components/card'
import { useCenterStore } from '@/hooks/use-center'
import { CARD_SPACING } from '@/consts'
import cardStyles from '@/config/card-styles.json'
import shares from '@/app/share/list.json'

const deep = shares.filter(item => item.level === 'deep')

export default function ShareCard() {
	const center = useCenterStore()
	const [item, setItem] = useState<(typeof shares)[number] | null>(null)
	const styles = cardStyles.shareCard

	useEffect(() => setItem(deep[Math.floor(Math.random() * deep.length)]), [])

	if (!item) return null

	const x = center.x + cardStyles.hiCard.width / 2 - cardStyles.socialButtons.width
	const y = center.y + cardStyles.hiCard.height / 2 + CARD_SPACING + cardStyles.socialButtons.height + CARD_SPACING

	return (
		<Card className='home-share' order={styles.order} width={styles.width} height={styles.height} x={x} y={y}>
			<h2 className='text-secondary text-sm'>开源工具</h2>
			<Link href='/share' className='mt-2 block space-y-2'>
				<div className='flex items-center'>
					<img src={item.logo} alt='' className='mr-3 h-12 w-12 shrink-0 rounded-xl object-contain' />
					<h3 className='min-w-0 text-sm font-medium break-words'>{item.name}</h3>
				</div>
				<p className='text-secondary line-clamp-3 text-xs'>{item.description}</p>
			</Link>
		</Card>
	)
}
