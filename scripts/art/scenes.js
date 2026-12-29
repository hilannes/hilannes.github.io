import { bauble, bough, conifer, glow, seeded, star } from './paint.js'
import { games } from './games.js'

// 右侧的大圣诞树。透明底，叠在页面背景上。
function tree(ctx, W, H) {
	const r = seeded(25)
	const cx = 830
	const top = 170
	const base = 1690
	const shade = ctx.createRadialGradient(cx, base + 10, 40, cx, base + 10, 640)
	shade.addColorStop(0, '#2c4a3c66')
	shade.addColorStop(1, '#2c4a3c00')
	ctx.save()
	ctx.scale(1, 0.16)
	ctx.translate(0, (base + 10) * (1 / 0.16 - 1))
	ctx.fillStyle = shade
	ctx.fillRect(0, base - 700, W, 1400)
	ctx.restore()
	const trunk = ctx.createLinearGradient(cx - 40, 0, cx + 40, 0)
	trunk.addColorStop(0, '#6b4a33')
	trunk.addColorStop(1, '#3a2619')
	ctx.fillStyle = trunk
	ctx.fillRect(cx - 34, base - 150, 68, 160)

	const tips = []
	// 先补一截直立的树梢，免得顶部几层脱开
	for (let k = 0; k < 7; k++) {
		for (const u of [-1, 1, 0]) bough(ctx, r, cx, top + 20 + k * 22, cx + u * (16 + k * 9), top + 62 + k * 30, { size: 11, snow: 0.05, spread: 0.3, sag: 0.05 })
	}
	const layers = 17
	for (let i = layers; i >= 0; i--) {
		const t = i / layers
		const y = top + 40 + (base - top - 210) * t ** 1.08
		const half = 40 + 560 * t ** 0.9
		const drop = 56 + 130 * t
		const spokes = 4 + Math.round(7 * t)
		const order = Array.from({ length: spokes }, (_, k) => (spokes === 1 ? 0 : -1 + (2 * k) / (spokes - 1))).sort((a, b) => Math.abs(b) - Math.abs(a))
		for (const u of order) {
			const x1 = cx + u * half * (0.93 + r() * 0.12)
			const y1 = y + drop * (1.05 - 0.42 * u * u) + (r() - 0.5) * 20
			bough(ctx, r, cx + u * half * 0.12, y - drop * 0.25, x1, y1, { size: 11 + 8 * t, snow: 0.015 + 0.04 * Math.abs(u), spread: 0.3, sag: 0.07 })
			tips.push([x1, y1, t, u])
		}
	}

	// 灯串绕着树身下垂
	for (let i = 1; i <= 6; i++) {
		const t = i / 6.4
		const y = top + 70 + (base - top - 240) * t
		const half = 30 + 520 * t
		const dots = 6 + i * 3
		for (let k = 0; k <= dots; k++) {
			const u = -1 + (2 * k) / dots
			glow(ctx, cx + u * half * 0.96, y + (1 - u * u) * (46 + 46 * t) + u * 24 * t, 24 + r() * 12, k % 3 === 1 ? '#ffb27a' : '#ffd98a', 0.95)
		}
	}
	// 枝梢积雪
	for (const [x, y, t] of tips) {
		for (let k = 0; k < 9; k++) {
			const a = -Math.PI / 2 + (r() - 0.5) * 2.4
			const d = r() * (16 + 22 * t)
			ctx.globalAlpha = 0.5 + r() * 0.45
			ctx.fillStyle = '#ffffff'
			ctx.beginPath()
			ctx.ellipse(x + (cx - x) * 0.07 + Math.cos(a) * d, y - 12 - 10 * t + Math.sin(a) * d * 0.4, 5 + r() * (5 + 5 * t), 2.4 + r() * 2.4, (x - cx) / 900, 0, Math.PI * 2)
			ctx.fill()
		}
	}
	ctx.globalAlpha = 1
	const kinds = ['red', 'gold', 'red', 'pearl', 'red', 'gold', 'green']
	const placed = []
	let n = 0
	for (const [x, y, t, u] of tips.reverse()) {
		const radius = 15 + 17 * t
		if (t < 0.12 || t > 0.95 || r() < 0.16) continue
		const px = x + (u < 0 ? 12 : -12)
		const py = y + radius * 0.9
		if (placed.some(([a, b]) => Math.hypot(a - px, b - py) < 92 + 44 * t)) continue
		placed.push([px, py])
		bauble(ctx, px, py, radius, kinds[n++ % kinds.length], radius * 0.4)
	}
	glow(ctx, cx, top - 6, 190, '#ffe3a0', 0.75)
	star(ctx, cx, top - 6, 74, 5, 0.45)
}

// 页面底部的雪林：三层冷杉由远到近，前面是雪坡。
function forest(ctx, W, H) {
	const r = seeded(7)
	const rows = [
		{ base: 0.6, tall: [170, 300], gap: 46, fill: '#d3dfd9', snow: 0 },
		{ base: 0.72, tall: [200, 390], gap: 74, fill: '#b2c7bd', snow: 0.35 },
		{ base: 0.86, tall: [150, 330], gap: 128, fill: '#86a497', snow: 0.6 }
	]
	const hill = (y, amp, phase, a, b) => {
		const g = ctx.createLinearGradient(0, H * y - amp, 0, H)
		g.addColorStop(0, a)
		g.addColorStop(1, b)
		ctx.fillStyle = g
		ctx.beginPath()
		ctx.moveTo(0, H)
		for (let x = 0; x <= W; x += 12) ctx.lineTo(x, H * y + Math.sin(x / 330 + phase) * amp + Math.sin(x / 138 + phase * 2) * amp * 0.25)
		ctx.lineTo(W, H)
		ctx.fill()
	}
	rows.forEach((row, i) => {
		for (let x = -40; x < W + 60; x += row.gap * (0.6 + r() * 0.8)) {
			const edge = Math.abs(x / W - 0.5) * 2 // 两边高，中间低，给正文让位
			const tall = (row.tall[0] + (row.tall[1] - row.tall[0]) * r()) * (0.5 + 0.7 * edge)
			conifer(ctx, r, x, H * row.base + Math.sin(x / 330 + i * 1.9) * 20 + 14, tall, row.fill, row.snow)
		}
		hill(row.base, 20, i * 1.9, ['#eef3f0', '#f4f7f4', '#ffffff'][i], ['#e4ece8', '#eaf0ec', '#f1f4f0'][i])
	})
}

// 首页的横幅：雪夜小镇。
function village(ctx, W, H) {
	const r = seeded(12)
	const sky = ctx.createLinearGradient(0, 0, 0, H)
	sky.addColorStop(0, '#102f33')
	sky.addColorStop(0.42, '#2a5a58')
	sky.addColorStop(0.6, '#c9b48c')
	sky.addColorStop(0.72, '#f4cf98')
	ctx.fillStyle = sky
	ctx.fillRect(0, 0, W, H)
	for (let i = 0; i < 150; i++) {
		const y = r() ** 1.6 * H * 0.55
		ctx.globalAlpha = 0.25 + r() * 0.7
		ctx.fillStyle = '#fff8e2'
		ctx.beginPath()
		ctx.arc(r() * W, y, 0.8 + r() * 1.8, 0, Math.PI * 2)
		ctx.fill()
	}
	ctx.globalAlpha = 1
	glow(ctx, W * 0.23, H * 0.24, 210, '#f7ecca', 0.6)
	ctx.fillStyle = '#fdf6df'
	ctx.beginPath()
	ctx.arc(W * 0.23, H * 0.24, 52, 0, Math.PI * 2)
	ctx.fill()
	ctx.globalAlpha = 0.12
	ctx.fillStyle = '#b79e6a'
	for (const [x, y, s] of [[-14, -12, 13], [16, 8, 9], [-6, 22, 7], [22, -20, 5]]) {
		ctx.beginPath()
		ctx.arc(W * 0.23 + x, H * 0.24 + y, s, 0, Math.PI * 2)
		ctx.fill()
	}
	ctx.globalAlpha = 1

	const ridge = (y, amp, freq, phase, fill) => {
		ctx.fillStyle = fill
		ctx.beginPath()
		ctx.moveTo(0, H)
		for (let x = 0; x <= W; x += 6) ctx.lineTo(x, H * y + Math.sin(x / freq + phase) * amp + Math.sin(x / (freq * 0.37) + phase) * amp * 0.3)
		ctx.lineTo(W, H)
		ctx.fill()
	}
	ridge(0.56, 40, 190, 0.6, '#7fa39b')
	ridge(0.63, 30, 150, 2.4, '#a9c2b6')
	for (let x = -10; x < W; x += 20 + r() * 22) conifer(ctx, r, x, H * 0.7 + r() * 14, 60 + r() * 70, r() < 0.5 ? '#31594c' : '#3d6858', 0.3)
	const field = ctx.createLinearGradient(0, H * 0.62, 0, H)
	field.addColorStop(0, '#f9ecd6')
	field.addColorStop(0.35, '#eef2ee')
	field.addColorStop(1, '#c9dbd6')
	ridge(0.72, 16, 240, 1.2, field)

	const cabin = (x, y, s, wall, dark) => {
		ctx.save()
		ctx.translate(x, y)
		ctx.scale(s, s)
		ctx.fillStyle = '#20483a22'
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
		ctx.strokeStyle = '#2f7355'
		ctx.lineWidth = 4.5
		ctx.beginPath()
		ctx.arc(0, -26, 6.5, 0, Math.PI * 2)
		ctx.stroke()
		ctx.fillStyle = '#c42a36'
		ctx.beginPath()
		ctx.arc(0, -19, 2.6, 0, Math.PI * 2)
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
	cabin(W * 0.45, H * 0.77, 0.72, '#8a3b32', '#6e2b25')
	cabin(W * 0.83, H * 0.79, 0.86, '#7a5038', '#5f3c29')
	cabin(W * 0.635, H * 0.86, 1.3, '#a5303a', '#84212b')

	// 近景雪坡、小路和村口的圣诞树
	const near = ctx.createLinearGradient(0, H * 0.82, 0, H)
	near.addColorStop(0, '#ffffff')
	near.addColorStop(1, '#dbe7e3')
	ridge(0.89, 14, 210, 3.6, near)
	const big = [W * 0.29, H * 0.93]
	conifer(ctx, r, big[0], big[1], 270, '#1d4a39', 0.72)
	for (let i = 0; i < 26; i++) {
		const t = 0.14 + r() * 0.78
		const x = big[0] + (r() - 0.5) * 2 * 40 * t
		const y = big[1] - 270 + 250 * t
		if (i % 3) glow(ctx, x, y, 11, ['#ffd98a', '#ff9f7a'][i % 2], 0.95)
		else {
			ctx.fillStyle = '#c42a36'
			ctx.beginPath()
			ctx.arc(x, y, 4.4, 0, Math.PI * 2)
			ctx.fill()
		}
	}
	glow(ctx, big[0], big[1] - 274, 46, '#ffe3a0', 0.9)
	star(ctx, big[0], big[1] - 274, 17)
	conifer(ctx, r, W * 0.06, H * 1.0, 300, '#173d30', 0.65)
	conifer(ctx, r, W * 0.14, H * 1.04, 210, '#21503f', 0.65)
	conifer(ctx, r, W * 0.96, H * 1.03, 330, '#173d30', 0.65)
	for (let i = 0; i < 190; i++) {
		ctx.globalAlpha = 0.35 + r() * 0.6
		ctx.fillStyle = '#ffffff'
		ctx.beginPath()
		ctx.arc(r() * W, r() * H, 0.9 + r() ** 2 * 4, 0, Math.PI * 2)
		ctx.fill()
	}
	ctx.globalAlpha = 1
}

function berry(ctx, x, y, radius) {
	const g = ctx.createRadialGradient(x - radius * 0.35, y - radius * 0.4, radius * 0.05, x, y, radius)
	g.addColorStop(0, '#ffb3a8')
	g.addColorStop(0.3, '#d2313c')
	g.addColorStop(1, '#7c1019')
	ctx.save()
	ctx.shadowColor = '#0c261a55'
	ctx.shadowBlur = radius * 0.7
	ctx.shadowOffsetY = radius * 0.25
	ctx.fillStyle = g
	ctx.beginPath()
	ctx.arc(x, y, radius, 0, Math.PI * 2)
	ctx.fill()
	ctx.restore()
	ctx.fillStyle = '#3a0a0e'
	ctx.beginPath()
	ctx.arc(x + radius * 0.3, y + radius * 0.35, radius * 0.1, 0, Math.PI * 2)
	ctx.fill()
}

function hollyLeaf(ctx, x, y, angle, length) {
	const w = length * 0.3
	const outline = side => {
		const n = 4
		for (let i = 0; i < n; i++) {
			const at = k => Math.sin(Math.PI * Math.min(1, k)) ** 0.75 * w
			const t0 = (i + 0.55) / n
			const t1 = (i + 1) / n
			ctx.quadraticCurveTo((t0 - 0.16) * length, side * at(t0 - 0.16) * 0.8, t0 * length, side * (at(t0) + w * 0.3))
			ctx.quadraticCurveTo((t0 + 0.07) * length, side * at(t0 + 0.1) * 0.62, t1 * length, i === n - 1 ? 0 : side * at(t1) * 0.62)
		}
	}
	ctx.save()
	ctx.translate(x, y)
	ctx.rotate(angle)
	for (const side of [-1, 1]) {
		const g = ctx.createLinearGradient(0, 0, length * 0.4, side * w * 1.4)
		g.addColorStop(0, side < 0 ? '#3c7d5c' : '#1c4c38')
		g.addColorStop(1, side < 0 ? '#2a6147' : '#123526')
		ctx.fillStyle = g
		ctx.beginPath()
		ctx.moveTo(0, 0)
		outline(side)
		ctx.lineTo(0, 0)
		ctx.fill()
	}
	ctx.strokeStyle = '#a9cdb6'
	ctx.lineWidth = length * 0.014
	ctx.lineCap = 'round'
	ctx.beginPath()
	ctx.moveTo(0, 0)
	ctx.lineTo(length * 0.94, 0)
	for (const k of [0.25, 0.45, 0.66]) for (const side of [-1, 1]) {
		ctx.moveTo(k * length, 0)
		ctx.lineTo((k + 0.13) * length, side * w * 0.62)
	}
	ctx.globalAlpha = 0.55
	ctx.stroke()
	ctx.restore()
}

// 首页名片左上角的松枝
function sprig(ctx) {
	const r = seeded(4)
	ctx.translate(90, 80)
	const opts = { size: 25, snow: 0.05, spread: 0.32, sag: 0.1 }
	bough(ctx, r, 60, 70, 110, 420, opts)
	bough(ctx, r, 60, 70, 470, 70, opts)
	bough(ctx, r, 60, 60, 330, 250, { ...opts, sag: 0.02 })
	for (const [x, y, s] of [[112, 128, 17], [146, 112, 15], [128, 158, 14], [84, 104, 14], [160, 144, 12]]) berry(ctx, x, y, s)
}

function holly(ctx) {
	hollyLeaf(ctx, 170, 150, -2.75, 150)
	hollyLeaf(ctx, 176, 146, -0.75, 150)
	hollyLeaf(ctx, 172, 156, 2.2, 118)
	hollyLeaf(ctx, 178, 154, 0.5, 134)
	for (const [x, y, s] of [[158, 140, 21], [194, 138, 19], [176, 168, 20]]) berry(ctx, x, y, s)
}

// 头像：松枝花环，中间是字母 L
function wreath(ctx, W, H) {
	const r = seeded(8)
	ctx.fillStyle = '#fbf6ea'
	ctx.fillRect(0, 0, W, H)
	ctx.translate(W * 0.035, H * 0.012)
	ctx.scale(0.93, 0.93)
	const R = 186
	for (const [rad, turn, size] of [[R + 22, 0.62, 19], [R - 20, -0.62, 19], [R, 0.1, 21]])
		for (let k = 0; k < 30; k++) {
			const a = (k * Math.PI * 2) / 30
			const x = W / 2 + Math.cos(a) * rad
			const y = H / 2 + Math.sin(a) * rad
			const b = a + Math.PI / 2 + turn
			bough(ctx, r, x, y, x + Math.cos(b) * 52, y + Math.sin(b) * 52, { size, snow: 0.02, spread: 0.3, sag: 0 })
		}
	for (let k = 0; k < 9; k++) {
		const a = 0.62 + (k * Math.PI * 2) / 9
		if (Math.abs(a - Math.PI / 2) < 0.4) continue
		for (const [da, dr, s] of [[-0.05, -9, 12], [0.06, -4, 11], [0, 12, 12]]) berry(ctx, W / 2 + Math.cos(a + da) * (R + dr), H / 2 + Math.sin(a + da) * (R + dr), s)
	}
	for (let k = 0; k < 16; k++) glow(ctx, W / 2 + Math.cos(k * 0.393 + 0.2) * (R + (k % 2 ? 24 : -20)), H / 2 + Math.sin(k * 0.393 + 0.2) * (R + (k % 2 ? 24 : -20)), 24, '#ffd98a', 0.95)
	// 蝴蝶结
	ctx.save()
	ctx.translate(W / 2, H / 2 + R + 4)
	const silk = ctx.createLinearGradient(0, -44, 0, 60)
	silk.addColorStop(0, '#de4a52')
	silk.addColorStop(1, '#8c1822')
	ctx.fillStyle = silk
	ctx.strokeStyle = '#6d0f18'
	ctx.lineWidth = 2.5
	for (const s of [-1, 1]) {
		ctx.beginPath()
		ctx.moveTo(0, 0)
		ctx.lineTo(s * 46, 66)
		ctx.lineTo(s * 28, 58)
		ctx.lineTo(s * 14, 70)
		ctx.closePath()
		ctx.fill()
		ctx.stroke()
		ctx.beginPath()
		ctx.moveTo(0, 0)
		ctx.bezierCurveTo(s * 30, -58, s * 92, -52, s * 84, -4)
		ctx.bezierCurveTo(s * 80, 40, s * 32, 30, 0, 0)
		ctx.fill()
		ctx.stroke()
	}
	ctx.beginPath()
	ctx.roundRect(-15, -16, 30, 34, 9)
	ctx.fill()
	ctx.stroke()
	ctx.restore()
	ctx.fillStyle = '#b3242f'
	ctx.font = "700 214px Georgia, 'Times New Roman', serif"
	ctx.textAlign = 'center'
	ctx.textBaseline = 'middle'
	ctx.fillText('L', W / 2 + 2, H / 2 + 2)
}

export const scenes = {
	tree: { width: 1200, height: 1800, paint: tree },
	forest: { width: 2400, height: 760, paint: forest },
	village: { width: 1080, height: 600, paint: village },
	sprig: { width: 640, height: 580, paint: sprig },
	holly: { width: 340, height: 300, paint: holly },
	wreath: { width: 512, height: 512, paint: wreath },
	...games
}
