import Link from 'next/link'
import Card from '@/components/card'
import { useCenterStore } from '@/hooks/use-center'
import { CARD_SPACING } from '@/consts'
import cardStyles from '@/config/card-styles.json'
import projects from '@/app/projects/list.json'

const [project] = projects.main

export default function FeaturedCard() {
	const center = useCenterStore()
	const styles = cardStyles.featuredCard
	const x = center.x + cardStyles.hiCard.width / 2 + CARD_SPACING + cardStyles.calendarCard.width - styles.width
	const y = center.y - cardStyles.clockCard.offset + CARD_SPACING + cardStyles.calendarCard.height + CARD_SPACING

	return (
		<Card order={styles.order} width={styles.width} height={styles.height} x={x} y={y} className='home-featured max-home:static'>
			<h2 className='text-secondary text-sm'>主打作品</h2>
			<Link href={project.article!} className='group mt-2.5 block'>
				<h3 className='group-hover:text-brand text-[15px] font-medium transition-colors'>{project.name}</h3>
				<p className='text-secondary mt-1.5 line-clamp-2 text-xs leading-relaxed'>{project.description}</p>
				<p className='text-brand mt-2 text-xs font-medium'>看演示录屏和评测结果 →</p>
			</Link>
		</Card>
	)
}
