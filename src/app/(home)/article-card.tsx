import Link from 'next/link'
import Card from '@/components/card'
import { useCenterStore } from '@/hooks/use-center'
import { CARD_SPACING } from '@/consts'
import cardStyles from '@/config/card-styles.json'
import projects from '@/app/projects/list.json'
import { posts } from '@/lib/posts'

// 主打作品已经单独占一张卡片，这里放它之外最新的一篇
const post = posts.find(item => `/blog/${item.slug}` !== projects.main[0].article)

export default function ArticleCard() {
	const center = useCenterStore()
	const styles = cardStyles.articleCard
	const x = center.x + cardStyles.hiCard.width / 2 - cardStyles.socialButtons.width - CARD_SPACING - styles.width
	const y = center.y + cardStyles.hiCard.height / 2 + CARD_SPACING

	if (!post) return null

	return (
		<Card order={styles.order} width={styles.width} height={styles.height} x={x} y={y} className='home-article space-y-2 max-home:static'>
			<h2 className='text-secondary text-sm'>最新文章</h2>
			<Link href={`/blog/${post.slug}`} className='flex transition-opacity hover:opacity-80'>
				<img src={post.cover} alt='' className='mr-3 h-12 w-12 shrink-0 rounded-xl border object-cover' />
				<div className='flex-1'>
					<h3 className='line-clamp-2 text-sm leading-snug font-medium'>{post.title}</h3>
					<p className='text-secondary mt-1 line-clamp-2 text-xs leading-relaxed'>{post.summary}</p>
				</div>
			</Link>
		</Card>
	)
}
