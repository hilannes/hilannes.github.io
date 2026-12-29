import Link from 'next/link'
import type { Post } from '@/lib/posts'
import ShortLineSVG from '@/svgs/short-line.svg'

export default function PostRow({ post }: { post: Post }) {
	return (
		<Link href={`/blog/${post.slug}`} className='group flex items-start gap-3 py-3.5'>
			<span className='text-secondary w-[60px] shrink-0 text-sm leading-6 font-medium tabular-nums'>{post.date.replace('-', '.')}</span>
			<span className='relative mt-2 flex h-2 w-2 shrink-0 items-center justify-center'>
				<span className='bg-secondary group-hover:bg-brand h-[5px] w-[5px] rounded-full transition-all group-hover:h-4' />
				<ShortLineSVG className='absolute bottom-4' />
			</span>
			<span className='min-w-0 flex-1 transition-transform group-hover:translate-x-1.5'>
				<span className='group-hover:text-brand text-[15px] leading-6 font-medium transition-colors'>{post.title}</span>
				<span className='text-secondary mt-1 block text-[13px] leading-relaxed'>{post.summary}</span>
			</span>
			<span className='flex shrink-0 gap-2 pt-0.5 max-md:hidden'>
				{post.tags.map(tag => (
					<span key={tag} className='text-secondary text-sm'>
						#{tag}
					</span>
				))}
			</span>
		</Link>
	)
}
