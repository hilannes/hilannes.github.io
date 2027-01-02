import { conifer, drawLimbs, glow, grow, leaf, persimmon, seeded, stitch } from './paint.js'
import { games } from './games.js'

// 一圈下地影
function ground(ctx, x, y, radius, color, squash = 0.16) {
	ctx.save()
	ctx.translate(x, y)
	ctx.scale(1, squash)
	const shade = ctx.createRadialGradient(0, 0, radius * 0.06, 0, 0, radius)
	shade.addColorStop(0, color + '66')
	shade.addColorStop(1, color + '00')
	ctx.fillStyle = shade
	ctx.beginPath()
	ctx.arc(0, 0, radius, 0, Math.PI * 2)
	ctx.fill()
	ctx.restore()
}

// 树脚拱起的一圈积雪
function mound(ctx, x, y, width, height, fade) {
	const snow = ctx.createLinearGradient(0, y - height, 0, y + height * 0.5)
	snow.addColorStop(0, '#ffffff')
	snow.addColorStop(0.55, fade)
	snow.addColorStop(1, fade + '00')
	ctx.fillStyle = snow
	ctx.beginPath()
	ctx.moveTo(x - width, y + height * 0.5)
	ctx.bezierCurveTo(x - width * 0.55, y + height * 0.3, x - width * 0.34, y - height * 0.86, x - width * 0.04, y - height)
	ctx.bezierCurveTo(x + width * 0.3, y - height * 1.04, x + width * 0.5, y + height * 0.26, x + width, y + height * 0.5)
	ctx.closePath()
	ctx.fill()
}

// 枝头挂果，彼此隔开一点距离。
function hang(ctx, r, tree, { size, gap, chance = 0.8, min = 2, top = -Infinity }) {
	const spots = []
	for (const { points, depth } of tree.limbs) if (depth >= min) for (let i = 2; i < points.length; i += 2) spots.push(points[i])
	const placed = []
	for (const [x, y, w] of spots.sort(() => r() - 0.5)) {
		if (y < top || r() > chance) continue
		const radius = size[0] + r() * (size[1] - size[0])
		const drop = radius * (1.15 + r() * 0.5)
		if (placed.some(([a, b]) => Math.hypot(a - x, b - y - drop) < gap * (0.8 + r() * 0.5))) continue
		placed.push([x, y + drop])
		ctx.strokeStyle = '#4b3324'
		ctx.lineWidth = Math.max(1, radius * 0.11)
		ctx.beginPath()
		ctx.moveTo(x, y + w * 0.3)
		ctx.lineTo(x, y + drop - radius * 0.7)
		ctx.stroke()
		persimmon(ctx, x, y + drop, radius, { cap: r() < 0.5, turn: (r() - 0.5) * 0.3 })
	}
}

// 页面两侧的柿子树。透明底，叠在页面背景上。
function tree(ctx, W) {
	const r = seeded(31)
	const x = 800
	const base = 1735
	ground(ctx, x, base + 8, 560, '#8a6750')
	const shape = grow(
		r,
		x,
		base,
		-Math.PI / 2 - 0.06,
		[
			{ length: 690, width: 84, kids: 7, open: 1.12 },
			{ length: 540, width: 36, kids: 5, open: 0.72 },
			{ length: 290, width: 16, kids: 4, open: 0.7 },
			{ length: 150, width: 7.5, kids: 3, open: 0.66 },
			{ length: 76, width: 3.6 }
		],
		{ wander: 0.15, lift: 0.018 }
	)
	ctx.save()
	ctx.beginPath()
	ctx.rect(0, 0, W, base)
	ctx.clip()
	drawLimbs(ctx, r, shape, { snow: 0.82 })
	ctx.restore()
	for (const [lx, ly, a] of shape.tips) if (r() < 0.07) leaf(ctx, lx, ly, a + 1.1 + r() * 0.6, 34 + r() * 16)
	hang(ctx, r, shape, { size: [21, 31], gap: 96, chance: 0.5 })
	mound(ctx, x + 6, base + 10, 320, 54, '#fdf7ee')
}

const BARE = [
	{ length: 120, width: 9, kids: 6, open: 0.72 },
	{ length: 84, width: 4, kids: 4, open: 0.62 },
	{ length: 44, width: 2, kids: 3, open: 0.6 },
	{ length: 22, width: 1 }
]
const scaled = k => BARE.map(level => ({ ...level, length: level.length * k, width: level.width * k }))

// 页面底部的雪坡：三层缓坡由远到近，坡上是落了叶的树。
function hills(ctx, W, H) {
	const r = seeded(9)
	const rows = [
		{ base: 0.5, size: [0.62, 0.95], gap: 92, wood: '#dccabd', snow: ['#f2e8e2', '#f6ede4'] },
		{ base: 0.66, size: [0.9, 1.4], gap: 168, wood: '#c9b09d', snow: ['#f7efe8', '#faf3ea'] },
		{ base: 0.84, size: [1.1, 1.75], gap: 330, wood: '#ad8f7a', snow: ['#ffffff', '#fbf4ea'] }
	]
	const line = (x, row, i) => H * row.base + Math.sin(x / 330 + i * 1.9) * 22 + Math.sin(x / 138 + i * 3.8) * 6
	rows.forEach((row, i) => {
		for (let x = -30; x < W + 60; x += row.gap * (0.55 + r() * 0.9)) {
			const edge = Math.abs(x / W - 0.5) * 2 // 两边高，中间低，给正文让位
			const k = (row.size[0] + (row.size[1] - row.size[0]) * r()) * (0.55 + 0.6 * edge)
			if (i === 2 && edge < 0.3) continue
			drawLimbs(ctx, r, grow(r, x, line(x, row, i) + 12, -Math.PI / 2 + (r() - 0.5) * 0.1, scaled(k), { wander: 0.14, lift: 0.01 }), { dark: row.wood, light: null, min: 0.7 })
		}
		const g = ctx.createLinearGradient(0, H * row.base - 26, 0, H)
		g.addColorStop(0, row.snow[0])
		g.addColorStop(1, row.snow[1])
		ctx.fillStyle = g
		ctx.beginPath()
		ctx.moveTo(0, H)
		for (let x = 0; x <= W; x += 12) ctx.lineTo(x, line(x, row, i))
		ctx.lineTo(W, H)
		ctx.fill()
		// 坡面上淡淡的雾蓝雪影
		ctx.globalAlpha = 0.3
		for (let k = 0; k < 7; k++) {
			const sx = r() * W
			const sy = line(sx, row, i) + 34 + r() * 46
			const g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
			g2.addColorStop(0, '#c9d6de')
			g2.addColorStop(1, '#c9d6de00')
			ctx.save()
			ctx.translate(sx, sy)
			ctx.scale(150 + r() * 170, 11 + r() * 9)
			ctx.fillStyle = g2
			ctx.beginPath()
			ctx.arc(0, 0, 1, 0, Math.PI * 2)
			ctx.fill()
			ctx.restore()
		}
		ctx.globalAlpha = 1
	})
}

// 首页的横幅：冬日黄昏，亮着灯的小村。
function village(ctx, W, H) {
	const r = seeded(12)
	const sky = ctx.createLinearGradient(0, 0, 0, H)
	sky.addColorStop(0, '#8b93a8')
	sky.addColorStop(0.24, '#c9a9a4')
	sky.addColorStop(0.46, '#f2b483')
	sky.addColorStop(0.68, '#ffdf9f')
	ctx.fillStyle = sky
	ctx.fillRect(0, 0, W, H)
	// 云带
	for (let i = 0; i < 9; i++) {
		ctx.globalAlpha = 0.16 + r() * 0.16
		ctx.fillStyle = r() < 0.5 ? '#ffe7c4' : '#e7a98c'
		ctx.beginPath()
		ctx.ellipse(r() * W, H * (0.1 + r() * 0.34), 130 + r() * 190, 5 + r() * 9, 0, 0, Math.PI * 2)
		ctx.fill()
	}
	ctx.globalAlpha = 1
	glow(ctx, W * 0.42, H * 0.5, 330, '#ffe2a0', 0.95)
	ctx.fillStyle = '#fff6da'
	ctx.beginPath()
	ctx.arc(W * 0.42, H * 0.5, 44, 0, Math.PI * 2)
	ctx.fill()

	const ridge = (y, amp, freq, phase, fill) => {
		ctx.fillStyle = fill
		ctx.beginPath()
		ctx.moveTo(0, H)
		for (let x = 0; x <= W; x += 6) ctx.lineTo(x, H * y + Math.sin(x / freq + phase) * amp + Math.sin(x / (freq * 0.37) + phase) * amp * 0.3)
		ctx.lineTo(W, H)
		ctx.fill()
	}
	ridge(0.57, 38, 190, 0.6, '#c99f97')
	ridge(0.63, 28, 150, 2.4, '#e0bda9')
	for (let x = -10; x < W; x += 34 + r() * 44) drawLimbs(ctx, r, grow(r, x, H * 0.72, -Math.PI / 2, scaled(0.42 + r() * 0.34)), { dark: '#a37a66', light: null, min: 0.8 })
	const field = ctx.createLinearGradient(0, H * 0.62, 0, H)
	field.addColorStop(0, '#ffeccd')
	field.addColorStop(0.35, '#faeee0')
	field.addColorStop(1, '#d6dbe3')
	ridge(0.72, 16, 240, 1.2, field)

	const cabin = (x, y, s, wall, dark) => {
		ctx.save()
		ctx.translate(x, y)
		ctx.scale(s, s)
		ctx.fillStyle = '#6b4a3526'
		ctx.beginPath()
		ctx.ellipse(6, 2, 92, 10, 0, 0, Math.PI * 2)
		ctx.fill()
		ctx.fillStyle = '#5b3a2c'
		ctx.fillRect(30, -128, 18, 46)
		ctx.fillStyle = '#ffffff'
		ctx.beginPath()
		ctx.roundRect(26, -134, 26, 10, 5)
		ctx.fill()
		ctx.fillStyle = wall
		ctx.fillRect(-60, -64, 120, 66)
		ctx.beginPath()
		ctx.moveTo(-60, -63)
		ctx.lineTo(0, -116)
		ctx.lineTo(60, -63)
		ctx.fill()
		ctx.strokeStyle = dark
		ctx.lineWidth = 1.6
		for (let k = 1; k < 6; k++) {
			ctx.beginPath()
			ctx.moveTo(-60, -64 + k * 11)
			ctx.lineTo(60, -64 + k * 11)
			ctx.stroke()
		}
		ctx.strokeStyle = '#ffffff'
		ctx.lineWidth = 15
		ctx.lineCap = 'round'
		ctx.lineJoin = 'round'
		ctx.beginPath()
		ctx.moveTo(-74, -56)
		ctx.lineTo(0, -120)
		ctx.lineTo(74, -56)
		ctx.stroke()
		for (const [wx, wy, ww, wh] of [[-44, -48, 26, 26], [18, -48, 26, 26], [-8, -90, 16, 16]]) {
			glow(ctx, wx + ww / 2, wy + wh / 2, 46, '#ffcf73', 0.55)
			ctx.fillStyle = '#ffdf96'
			ctx.fillRect(wx, wy, ww, wh)
			ctx.strokeStyle = '#6a3b26'
			ctx.lineWidth = 2.4
			ctx.strokeRect(wx, wy, ww, wh)
			ctx.beginPath()
			ctx.moveTo(wx + ww / 2, wy)
			ctx.lineTo(wx + ww / 2, wy + wh)
			ctx.moveTo(wx, wy + wh / 2)
			ctx.lineTo(wx + ww, wy + wh / 2)
			ctx.stroke()
		}
		ctx.fillStyle = '#4a2a20'
		ctx.beginPath()
		ctx.roundRect(-11, -42, 22, 44, [11, 11, 0, 0])
		ctx.fill()
		ctx.fillStyle = '#f0c674'
		ctx.beginPath()
		ctx.arc(6, -19, 1.9, 0, Math.PI * 2)
		ctx.fill()
		ctx.restore()
		// 炊烟
		for (let k = 0; k < 16; k++) {
			ctx.globalAlpha = 0.2 * (1 - k / 16)
			ctx.fillStyle = '#fff6e4'
			ctx.beginPath()
			ctx.arc(x + s * (39 + Math.sin(k * 0.55) * 10 + k * 3), y - s * (140 + k * 11), s * (6 + k * 1.7), 0, Math.PI * 2)
			ctx.fill()
		}
		ctx.globalAlpha = 1
	}
	cabin(W * 0.5, H * 0.77, 0.72, '#8a5a3f', '#6d452f')
	cabin(W * 0.86, H * 0.79, 0.86, '#7a5038', '#5f3c29')
	cabin(W * 0.68, H * 0.86, 1.3, '#9c5a34', '#7b4526')

	const near = ctx.createLinearGradient(0, H * 0.82, 0, H)
	near.addColorStop(0, '#fffaf1')
	near.addColorStop(1, '#dfe2e8')
	ridge(0.89, 14, 210, 3.6, near)
	// 门前一串脚印
	ctx.fillStyle = '#c3cad4'
	for (let i = 0; i < 9; i++) {
		ctx.beginPath()
		ctx.ellipse(W * 0.675 - i * 13 + (i % 2 ? 6 : -6), H * 0.9 + i * 7.5, 4.2 + i * 0.25, 2 + i * 0.16, -0.5, 0, Math.PI * 2)
		ctx.fill()
	}
	// 村口的柿子树
	ground(ctx, W * 0.2, H * 0.965, 150, '#8a6750')
	const near0 = grow(
		r,
		W * 0.2,
		H * 0.97,
		-Math.PI / 2 - 0.05,
		[
			{ length: 210, width: 24, kids: 6, open: 1.1 },
			{ length: 165, width: 10, kids: 4, open: 0.72 },
			{ length: 84, width: 5, kids: 3, open: 0.7 },
			{ length: 42, width: 2.4 }
		],
		{ wander: 0.16, lift: 0.02 }
	)
	ctx.save()
	ctx.beginPath()
	ctx.rect(0, 0, W, H * 0.965)
	ctx.clip()
	drawLimbs(ctx, r, near0, { snow: 0.8 })
	ctx.restore()
	mound(ctx, W * 0.2 + 2, H * 0.97, 92, 17, '#f0f0f1')
	hang(ctx, r, near0, { size: [8, 11], gap: 30, chance: 0.6, min: 1, top: H * 0.16 })
	for (let i = 0; i < 90; i++) {
		ctx.globalAlpha = 0.35 + r() * 0.55
		ctx.fillStyle = '#ffffff'
		ctx.beginPath()
		ctx.arc(r() * W, r() * H, 0.9 + r() ** 2 * 3.6, 0, Math.PI * 2)
		ctx.fill()
	}
	ctx.globalAlpha = 1
}

// 首页名片左上角：一枝带雪的柿子
function branch(ctx) {
	const r = seeded(15)
	const arms = [
		[40, 96, 0.34, 1],
		[52, 70, 1.12, 0.86],
		[70, 88, -0.12, 0.72]
	]
	for (const [x, y, a, k] of arms) {
		const shape = grow(r, x, y, a, [
			{ length: 400 * k, width: 21 * k, kids: 5, open: 0.62 },
			{ length: 150 * k, width: 9 * k, kids: 3, open: 0.6 },
			{ length: 66 * k, width: 4.4 * k }
		], { wander: 0.17, lift: -0.012 })
		drawLimbs(ctx, r, shape, { snow: 0.85 })
	}
	for (const [x, y, a, l] of [[214, 110, 0.7, 92], [150, 300, 2.1, 84], [330, 170, -0.5, 86], [96, 196, 2.7, 70]]) leaf(ctx, x, y, a, l)
	for (const [x, y, s, cap] of [[330, 268, 48, true], [226, 236, 42, false], [150, 372, 44, true], [436, 214, 36, false]]) {
		ctx.strokeStyle = '#4b3324'
		ctx.lineWidth = 5
		ctx.beginPath()
		ctx.moveTo(x - 4, y - s * 1.5)
		ctx.lineTo(x, y - s * 0.7)
		ctx.stroke()
		persimmon(ctx, x, y, s, { cap, turn: (r() - 0.5) * 0.24 })
	}
}

// 首页名片右下角：裹着毛线杯套的热饮
function mug(ctx, W, H) {
	const r = seeded(6)
	ground(ctx, 158, 268, 140, '#5b3a27', 0.14)
	ctx.save()
	ctx.translate(34, 84)
	const left = 14
	const right = 218
	const body = () => {
		ctx.beginPath()
		ctx.moveTo(left, 18)
		ctx.lineTo(left + 9, 158)
		ctx.quadraticCurveTo(left + 12, 184, left + 42, 184)
		ctx.lineTo(right - 42, 184)
		ctx.quadraticCurveTo(right - 12, 184, right - 9, 158)
		ctx.lineTo(right, 18)
		ctx.closePath()
	}
	// 杯把
	ctx.lineCap = 'round'
	for (const [w, c] of [[25, '#cdbba6'], [19, '#fbf4e8']]) {
		ctx.strokeStyle = c
		ctx.lineWidth = w
		ctx.beginPath()
		ctx.moveTo(right - 8, 50)
		ctx.bezierCurveTo(right + 62, 38, right + 62, 138, right - 12, 132)
		ctx.stroke()
	}
	const glaze = ctx.createLinearGradient(left, 0, right, 0)
	glaze.addColorStop(0, '#efe2cf')
	glaze.addColorStop(0.28, '#fffaf0')
	glaze.addColorStop(0.72, '#f6ead9')
	glaze.addColorStop(1, '#cfbca5')
	ctx.fillStyle = glaze
	body()
	ctx.fill()
	// 杯套
	ctx.save()
	body()
	ctx.clip()
	ctx.fillStyle = '#93361a'
	ctx.fillRect(0, 56, 240, 92)
	const w = 17
	const h = 13
	for (let row = -1; row < 7; row++)
		for (let col = 0; col < 14; col++) {
			const band = row === 2 || row === 3 ? (col + row) % 2 === 0 : false
			stitch(ctx, col * w - 2, 58 + row * h, w, h, band ? '#ffe9c7' : row === 0 || row === 5 ? '#e0a248' : '#cf5c2a', band ? '#d9b98a' : row === 0 || row === 5 ? '#a8701f' : '#93361a')
		}
	const round = ctx.createLinearGradient(left, 0, right, 0)
	round.addColorStop(0, '#4a2f1c4d')
	round.addColorStop(0.25, '#4a2f1c00')
	round.addColorStop(0.7, '#4a2f1c00')
	round.addColorStop(1, '#4a2f1c66')
	ctx.fillStyle = round
	ctx.fillRect(0, 0, 240, 190)
	ctx.restore()
	// 杯口和可可
	ctx.fillStyle = '#fffaf0'
	ctx.strokeStyle = '#d8c6b0'
	ctx.lineWidth = 2
	ctx.beginPath()
	ctx.ellipse((left + right) / 2, 18, (right - left) / 2, 21, 0, 0, Math.PI * 2)
	ctx.fill()
	ctx.stroke()
	const cocoa = ctx.createLinearGradient(0, 4, 0, 36)
	cocoa.addColorStop(0, '#5f3a24')
	cocoa.addColorStop(1, '#8d5c3c')
	ctx.fillStyle = cocoa
	ctx.beginPath()
	ctx.ellipse((left + right) / 2, 20, (right - left) / 2 - 11, 15, 0, 0, Math.PI * 2)
	ctx.fill()
	for (const [x, y, a] of [[86, 19, 0.2], [118, 24, -0.3], [142, 15, 0.5]]) {
		ctx.save()
		ctx.translate(x, y)
		ctx.rotate(a)
		ctx.fillStyle = '#e2d2bf'
		ctx.beginPath()
		ctx.roundRect(-12, -5, 24, 15, 5)
		ctx.fill()
		ctx.fillStyle = '#fffaf2'
		ctx.beginPath()
		ctx.roundRect(-12, -8, 24, 13, 5)
		ctx.fill()
		ctx.restore()
	}
	ctx.restore()
	r()
}

// 头像：一块平针织片，中间是字母 L
const GLYPH = ['111111.......', '..11.........', '..11.........', '..11.........', '..11.........', '..11.........', '..11.........', '..11.........', '..11.........', '..11.......1.', '..11......11.', '..11.....111.', '111111111111.']
function knit(ctx, W, H) {
	const cols = 24
	const w = W / cols
	const h = w * 0.82
	const rows = Math.ceil(H / h) + 1
	const ink = { ground: ['#c9562a', '#8f3718'], cream: ['#fff1da', '#d2a67c'], honey: ['#eeb55c', '#b0701f'] }
	ctx.fillStyle = ink.ground[1]
	ctx.fillRect(0, 0, W, H)
	const top = Math.round((rows - GLYPH.length) / 2) - 1
	const left = Math.round((cols - 12) / 2)
	const border = row => {
		const k = row < top ? top - 3 - row : row - (top + GLYPH.length + 2)
		return k
	}
	for (let row = -1; row < rows; row++)
		for (let col = 0; col < cols; col++) {
			let kind = 'ground'
			if (GLYPH[row - top]?.[col - left] === '1') kind = 'cream'
			const k = border(row)
			if (k === 0 && col % 2 === 0) kind = 'honey'
			if (k === 2 && col % 4 < 2) kind = 'cream'
			if (k === 3 && col % 4 >= 2) kind = 'cream'
			stitch(ctx, col * w, row * h, w, h, ...ink[kind])
		}
	const light = ctx.createRadialGradient(W * 0.36, H * 0.3, W * 0.1, W * 0.5, H * 0.5, W * 0.72)
	light.addColorStop(0, '#fff2d626')
	light.addColorStop(0.6, '#4a2f1c00')
	light.addColorStop(1, '#4a1f0a59')
	ctx.fillStyle = light
	ctx.fillRect(0, 0, W, H)
}

export const scenes = {
	tree: { width: 1200, height: 1800, paint: tree },
	hills: { width: 2400, height: 760, paint: hills },
	village: { width: 1080, height: 600, paint: village },
	branch: { width: 640, height: 580, paint: branch },
	mug: { width: 340, height: 300, paint: mug },
	knit: { width: 512, height: 512, paint: knit },
	...games
}
