import { motion } from 'motion/react'
import { useCenterStore } from '@/hooks/use-center'
import { useConfigStore } from '@/stores/config-store'
import { useSize } from '@/hooks/use-size'
import { CARD_SPACING } from '@/consts'
import cardStyles from '@/config/card-styles.json'
import GithubSVG from '@/svgs/github.svg'

export default function SocialButtons() {
	const center = useCenterStore()
	const buttons = useConfigStore(state => state.siteContent.socialButtons)
	const { init } = useSize()
	const styles = cardStyles.socialButtons
	const x = center.x + cardStyles.hiCard.width / 2 - styles.width
	const y = center.y + cardStyles.hiCard.height / 2 + CARD_SPACING

	if (!init) return null

	return (
		<motion.div className='absolute max-home:static' animate={{ left: x, top: y }} initial={{ left: x, top: y }}>
			<div className='home-social absolute top-0 left-0 flex flex-row-reverse items-center gap-3 max-home:static' style={{ width: styles.width }}>
				{buttons.map(button => (
					<motion.a
						key={button.id}
						href={button.value}
						target='_blank'
						rel='noreferrer'
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
						className='font-averia flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xl'>
						{button.type === 'github' && <GithubSVG className='home-github size-8' />}
						{button.label}
					</motion.a>
				))}
			</div>
		</motion.div>
	)
}
