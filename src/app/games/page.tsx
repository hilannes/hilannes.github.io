import type { Metadata } from 'next'
import GameCover from './game-cover'
import records from './list.json'

export const metadata: Metadata = { title: '游戏经历' }

type Game = { name: string; hours?: number }

const groups: { genre: string; games: Game[] }[] = records.groups
const total = (games: Game[]) => games.reduce((sum, game) => sum + (game.hours ?? 0), 0)
const format = (hours: number) => hours.toLocaleString('zh-CN', { maximumFractionDigits: 1 })
const floor = (value: number, unit: number) => (Math.floor(value / unit) * unit).toLocaleString('zh-CN')

const all = groups.flatMap(group => group.games)

export default function Page() {
	return (
		<div className='mx-auto flex w-full max-w-[1080px] flex-col gap-6 px-6 pt-28 pb-16 max-sm:px-4'>
			<header className='card relative p-8 max-sm:p-6'>
				<h1 className='text-2xl font-semibold'>游戏经历</h1>
				<p className='text-secondary mt-2.5 max-w-[640px] text-[15px] leading-relaxed'>
					2021 年 6 月以来的游玩记录，共 {floor(all.length, 10)} 余款，有记录的时长约 {floor(total(all), 100)} 小时，以足球、策略和开放世界类为主。
				</p>
				<p className='text-secondary mt-3 text-xs'>宣传图引自 Steam 商店页，版权归各游戏发行商所有。“—”表示没有时长记录。</p>
			</header>

			<section>
				<h2 className='section-title text-lg font-semibold'>重点游戏</h2>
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

			<section className='mt-4'>
				<h2 className='section-title text-lg font-semibold'>完整记录</h2>
				<div className='mt-4 columns-3 gap-6 max-lg:columns-2 max-sm:columns-1'>
					{groups.map(group => (
						<article key={group.genre} className='card relative mb-6 break-inside-avoid p-5'>
							<h3 className='text-[15px] font-semibold'>{group.genre}</h3>
							<p className='text-secondary mt-1 text-xs'>
								{group.games.length} 款，{format(Math.round(total(group.games)))} 小时
							</p>
							<ul className='mt-3 space-y-1.5'>
								{group.games.map(game => (
									<li key={game.name} className='flex items-baseline justify-between gap-3 text-[13px]'>
										<span>{game.name}</span>
										<span className='text-secondary shrink-0 tabular-nums'>{game.hours ? `${format(game.hours)} 小时` : '—'}</span>
									</li>
								))}
							</ul>
						</article>
					))}
				</div>
			</section>
		</div>
	)
}
