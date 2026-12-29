import Card from '@/components/card'
import { useCenterStore } from '@/hooks/use-center'
import { useConfigStore } from '@/stores/config-store'
import { CARD_SPACING } from '@/consts'
import cardStyles from '@/config/card-styles.json'

export default function ArtCard() {
	const center = useCenterStore()
	const { siteContent } = useConfigStore()
	const styles = cardStyles.artCard
	const x = center.x - styles.width / 2
	const y = center.y - cardStyles.hiCard.height / 2 - styles.height - CARD_SPACING

	return (
		<Card className='home-art p-2 max-home:static max-home:translate-0' order={styles.order} width={styles.width} height={styles.height} x={x} y={y}>
			<img src={siteContent.artImage} alt='' className='art-card-img h-full w-full rounded-[32px] object-cover' />
		</Card>
	)
}
