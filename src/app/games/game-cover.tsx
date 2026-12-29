'use client'

import { useEffect, useRef, useState } from 'react'

const PATIENCE = 6000

type Props = { name: string; cover: string; fallback: string; store: string }

// 宣传图直接引用 Steam 官方服务器，仓库里不存副本。加载失败或迟迟没有响应时，换成站内的示意插画。
export default function GameCover({ name, cover, fallback, store }: Props) {
	const ref = useRef<HTMLImageElement>(null)
	const [near, setNear] = useState(false)
	const [failed, setFailed] = useState(false)

	useEffect(() => {
		const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '300px' })
		observer.observe(ref.current!)
		return () => observer.disconnect()
	}, [])

	useEffect(() => {
		if (!near || failed) return
		const loaded = () => !!ref.current?.complete && ref.current.naturalWidth > 0
		// 页面脚本就绪前图片可能已经报错，这里补查一次
		if (ref.current?.complete && !loaded()) return setFailed(true)
		const timer = setTimeout(() => !loaded() && setFailed(true), PATIENCE)
		return () => clearTimeout(timer)
	}, [near, failed])

	return (
		<a href={store} target='_blank' rel='noreferrer' className='block overflow-hidden rounded-lg' aria-label={`${name} 的 Steam 商店页`}>
			<img
				ref={ref}
				src={failed ? fallback : near ? cover : undefined}
				alt={failed ? '' : `${name} 宣传图`}
				width={616}
				height={353}
				referrerPolicy='no-referrer'
				onError={() => setFailed(true)}
				className='bg-brand/5 aspect-[616/353] w-full object-cover transition-transform duration-500 hover:scale-[1.03] motion-reduce:transition-none'
			/>
		</a>
	)
}
