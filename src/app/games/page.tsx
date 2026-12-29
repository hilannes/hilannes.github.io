import type { Metadata } from 'next'
import GameCover from './game-cover'
import records from './list.json'

export const metadata: Metadata = { title: '游戏经历' }

type Game = { name: string; hours?: number }

const groups: { genre: string; games: Game[] }[] = records.groups
const format = (hours: number) => hours.toLocaleString('zh-CN', { maximumFractionDigits: 1 })

export default function Page() {
	return (
		<div className='mx-auto flex w-full max-w-[1080px] flex-col gap-10 px-6 pt-28 pb-16 max-sm:px-4'>
			<h1 className='sr-only'>游戏经历</h1>
			<section>
				<h2 className='section-title text-lg font-semibold'>喜爱的游戏</h2>
				<div className='mt-4 grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1'>
					{(records.featured as (Game & { genre: string; cover: string; store: string; fallback: string; text: string })[]).map(game => (
						<article key={game.name} className='card relative flex flex-col p-4'>
							<GameCover name={game.name} cover={game.cover} fallback={game.fallback} store={game.store} />
							<div className='mt-4 flex items-baseline justify-between gap-3'>
								<h3 className='text-[15px] font-semibold'>{game.name}</h3>
								{game.hours && <span className='text-brand shrink-0 text-sm font-semibold tabular-nums'>{format(game.hours)} 小时</span>}
							</div>
							<p className='text-secondary mt-1 text-xs'>{game.genre}</p>
							<p className='text-secondary mt-2.5 text-[13px] leading-relaxed'>{game.text}</p>
						</article>
					))}
				</div>
			</section>

			<section>
				<h2 className='section-title text-lg font-semibold'>通关记录</h2>
				<div className='mt-4 columns-3 gap-6 max-lg:columns-2 max-sm:columns-1'>
					{groups.map(group => (
						<article key={group.genre} className='card relative mb-6 break-inside-avoid p-5'>
							<h3 className='text-[15px] font-semibold'>{group.genre}</h3>
							<ul className='mt-3 space-y-1.5'>
								{group.games.map(game => (
									<li key={game.name} className='flex items-baseline justify-between gap-3 text-[13px]'>
										<span>{game.name}</span>
										{game.hours && <span className='text-secondary shrink-0 tabular-nums'>{format(game.hours)} 小时</span>}
									</li>
								))}
							</ul>
						</article>
					))}
				</div>
				<p className='section-note text-secondary text-xs'>宣传图引自 Steam 商店页，版权归各游戏发行商所有。</p>
			</section>
		</div>
	)
}
