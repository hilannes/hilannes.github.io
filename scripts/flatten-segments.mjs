// Next.js 在 Windows 上导出静态站时，会把预加载文件名里的点写成目录：
// __next.blog/__PAGE__.txt，而浏览器请求的是 __next.blog.__PAGE__.txt。
// 这里把它们改回平铺的文件名；在 Linux 上构建时没有这类目录，什么也不做。
import { readdirSync, renameSync, rmSync } from 'node:fs'
import { join } from 'node:path'

function flatten(root, dir, prefix) {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const from = join(dir, entry.name)
		if (entry.isDirectory()) flatten(root, from, `${prefix}.${entry.name}`)
		else renameSync(from, join(root, `${prefix}.${entry.name}`))
	}
}

function walk(dir) {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		if (!entry.isDirectory()) continue
		const path = join(dir, entry.name)
		if (entry.name.startsWith('__next.')) {
			flatten(dir, path, entry.name)
			rmSync(path, { recursive: true })
		} else if (entry.name !== '_next') walk(path)
	}
}

walk('out')
