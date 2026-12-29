import type { Metadata } from 'next'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import projects from './list.json'

export const metadata: Metadata = { title: '项目作品' }

type Project = {
	name: string
	period: string
	role: string
	description: string
	image: string
	tags: string[]
	facts?: { value: string; label: string }[]
	article?: string
	demo?: string
	github?: string
}

const LINK = 'hover:border-brand/40 bg-card rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors'

const [featured, ...others] = projects.main as Project[]

export default function Page() {
	return (
		<div className='mx-auto flex w-full max-w-[1080px] flex-col gap-6 px-6 pt-28 pb-16 max-sm:px-4'>
			<ProjectCard project={featured} featured />
			<div className='grid grid-cols-3 gap-6 max-lg:grid-cols-1'>
				{others.map(project => (
					<ProjectCard key={project.name} project={project} />
				))}
			</div>

			<section className='mt-4'>
				<h2 className='section-title text-lg font-semibold'>协作项目</h2>
				<div className='mt-4 grid grid-cols-2 gap-6 max-md:grid-cols-1'>
					{projects.joined.map(project => (
						<article key={project.name} className='card relative rounded-3xl p-5'>
							<h3 className='text-[15px] font-semibold'>{project.name}</h3>
							<p className='text-secondary mt-2 text-[13px] leading-relaxed'>{project.description}</p>
							<Tags tags={project.tags} />
						</article>
					))}
				</div>
			</section>
		</div>
	)
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
	return (
		<article className={cn('card relative flex flex-col', featured && 'gap-8 md:flex-row md:items-center')}>
			<img
				src={project.image}
				alt=''
				className={cn('w-full rounded-2xl border object-cover', featured ? 'aspect-[16/10] md:w-[44%] md:shrink-0' : 'mb-5 aspect-[16/9]')}
			/>
			<div className='flex flex-1 flex-col'>
				<p className='text-secondary text-[13px]'>
					{project.role}
					<span className='mx-2 opacity-40'>|</span>
					{project.period}
				</p>
				<h2 className={cn('mt-1.5 font-semibold', featured ? 'text-2xl leading-snug' : 'text-lg')}>{project.name}</h2>
				<p className='text-secondary mt-2.5 text-sm leading-relaxed'>{project.description}</p>

				{project.facts && (
					<dl className='mt-5 grid grid-cols-3 gap-4 max-sm:grid-cols-1'>
						{project.facts.map(fact => (
							<div key={fact.label}>
								<dt className='text-brand text-xl font-semibold'>{fact.value}</dt>
								<dd className='text-secondary mt-1 text-xs leading-relaxed'>{fact.label}</dd>
							</div>
						))}
					</dl>
				)}

				<Tags tags={project.tags} />

				{(project.article || project.demo || project.github) && (
					<div className='mt-auto flex flex-wrap gap-3 pt-5'>
						{project.article && (
							<Link href={project.article} className={featured ? 'brand-btn px-4 py-2 text-sm' : LINK}>
								{featured ? '项目详情' : '阅读全文'}
							</Link>
						)}
						{project.demo && (
							<a href={project.demo} target='_blank' rel='noreferrer' className={LINK}>
								在线演示
							</a>
						)}
						{project.github && (
							<a href={project.github} target='_blank' rel='noreferrer' className={featured ? 'hover:border-brand/40 bg-card rounded-xl border px-4 py-2 text-sm font-medium transition-colors' : LINK}>
								{featured ? 'GitHub 仓库' : 'GitHub'}
							</a>
						)}
					</div>
				)}
			</div>
		</article>
	)
}

function Tags({ tags }: { tags: string[] }) {
	return (
		<ul className='mt-4 flex flex-wrap gap-2'>
			{tags.map(tag => (
				<li key={tag} className='bg-brand/8 text-secondary rounded-md px-2 py-1 text-xs'>
					{tag}
				</li>
			))}
		</ul>
	)
}
