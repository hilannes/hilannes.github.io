import type { Metadata } from 'next'
import Link from 'next/link'
import { AVATAR_URL } from '@/stores/config-store'
import about from './about.json'

export const metadata: Metadata = { title: '个人简介' }

export default function Page() {
	return (
		<div className='mx-auto flex w-full max-w-[920px] flex-col gap-5 px-6 pt-28 pb-16 max-sm:px-4'>
			<section className='card relative flex items-center gap-6 p-8 max-sm:flex-col max-sm:items-start max-sm:p-6'>
				<img src={AVATAR_URL} alt='' className='h-20 w-20 shrink-0 rounded-full' />
				<div>
					<h1 className='text-3xl font-bold tracking-tight'>{about.name}</h1>
					<p className='text-secondary mt-2 max-w-[560px] text-[15px] leading-relaxed'>{about.intro}</p>
				</div>
			</section>

			<div className='grid grid-cols-12 items-start gap-5 max-md:grid-cols-1'>
				<section className='card relative p-8 max-sm:p-6 md:col-span-7'>
					<h2 className='text-lg font-semibold'>教育与实践经历</h2>
					<ol className='mt-5 space-y-6'>
						{about.experience.map(item => (
							<li key={item.title}>
								<p className='text-secondary text-xs'>{item.period}</p>
								<h3 className='mt-1 text-[15px] font-semibold'>{item.title}</h3>
								<p className='text-secondary mt-1.5 text-sm leading-relaxed'>{item.text}</p>
							</li>
						))}
					</ol>
				</section>

				<div className='space-y-5 md:col-span-5'>
					<section className='card relative p-6'>
						<h2 className='text-lg font-semibold'>专业技能</h2>
						<dl className='mt-4 space-y-4'>
							{about.skills.map(item => (
								<div key={item.name}>
									<dt className='text-brand text-sm font-semibold'>{item.name}</dt>
									<dd className='text-secondary mt-1 text-[13px] leading-relaxed'>{item.text}</dd>
								</div>
							))}
						</dl>
					</section>

					<section className='card relative p-6'>
						<h2 className='text-lg font-semibold'>网站说明</h2>
						<p className='text-secondary mt-3 text-[13px] leading-relaxed'>
							改自开源项目{' '}
							<a href='https://github.com/YYsuni/2025-blog-public' target='_blank' rel='noreferrer' className='text-brand underline underline-offset-2'>
								2025-blog-public
							</a>
							，原作者 YYsuni，MIT 许可。文章由我和 AI 协作整理，标注的时间是对应工作或资料收集的月份。按 Ctrl + K 可以搜索全站。
						</p>
						<Link href='/projects' className='brand-btn mt-4 inline-flex px-4 py-2 text-[13px]'>
							查看项目作品
						</Link>
					</section>
				</div>
			</div>
		</div>
	)
}
