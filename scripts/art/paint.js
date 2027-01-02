// 插画的画笔。所有图都由代码画出，随机数带固定种子，重复运行结果一致。
export function seeded(seed) {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296
	}
}

// 一棵落了叶的树：返回所有枝条，由 drawLimbs 上色。levels 里每一级写长度、粗细和分枝数。
export function grow(r, x, y, angle, levels, { wander = 0.16, lift = 0.02, depth = 0, out = { limbs: [], tips: [] } } = {}) {
	const { length, width, kids = 0, open = 0.8 } = levels[depth]
	const long = length * (0.82 + r() * 0.36)
	const steps = Math.max(4, Math.round(long / 16))
	const end = (levels[depth + 1]?.width ?? width * 0.3) * 1.1
	const points = [[x, y, width, angle]]
	let a = angle
	for (let i = 1; i <= steps; i++) {
		const t = i / steps
		a += (r() - 0.5) * wander + Math.sign(Math.cos(a)) * -lift * Math.abs(Math.cos(a))
		x += (Math.cos(a) * long) / steps
		y += (Math.sin(a) * long) / steps
		points.push([x, y, width + (end - width) * t, a])
	}
	out.limbs.push({ points, depth })
	if (depth === levels.length - 1) {
		out.tips.push([x, y, a])
		return out
	}
	let side = r() < 0.5 ? -1 : 1
	for (let k = 0; k < kids; k++) {
		const t = kids === 1 ? 1 : 0.36 + (0.64 * k) / (kids - 1)
		const [px, py, , pa] = points[Math.min(steps, Math.round(t * steps))]
		const turn = k === kids - 1 ? (r() - 0.5) * 0.5 : side * open * (0.7 + r() * 0.5)
		side = -side
		grow(r, px, py, pa + turn, levels, { wander: wander * 1.15, lift, depth: depth + 1, out })
	}
	return out
}

export function drawLimbs(ctx, r, { limbs }, { dark = '#4b3324', light = '#8a6750', snow = 0, min = 0.6 } = {}) {
	ctx.lineCap = 'round'
	ctx.lineJoin = 'round'
	const stroke = (from, to, width, color, dx = 0, dy = 0) => {
		ctx.strokeStyle = color
		ctx.lineWidth = width
		ctx.beginPath()
		ctx.moveTo(from[0] + dx, from[1] + dy)
		ctx.lineTo(to[0] + dx, to[1] + dy)
		ctx.stroke()
	}
	for (const { points } of limbs) for (let i = 1; i < points.length; i++) stroke(points[i - 1], points[i], Math.max(min, points[i][2]), dark)
	if (light)
		for (const { points } of limbs)
			for (let i = 1; i < points.length; i++) {
				const w = points[i][2]
				if (w > 5) for (let k = 0; k < 2; k++) if (r() < 0.8) stroke(points[i - 1], points[i], w * (0.08 + r() * 0.1), light, -w * (0.16 + r() * 0.2), -w * 0.08)
			}
	if (!snow) return
	// 平缓的枝条托得住雪，陡的只挂一点；细枝露出枝色，免得看着断开
	const drifts = []
	for (const { points } of limbs)
		for (let i = 1; i < points.length; i++) {
			const [, , w, a] = points[i]
			const flat = Math.abs(Math.cos(a))
			if (flat < 0.42 || r() > snow * (0.45 + flat * 0.75) * (w < 4 ? 0.6 : 1)) continue
			const thick = Math.min(w * 0.58, 18) * (0.92 + r() * 0.16)
			drifts.push([points[i - 1], points[i], thick, w < 6 ? w * 0.56 : w * 0.4])
		}
	for (const [from, to, thick, rise] of drifts) stroke(from, to, thick, '#dde2e7', 0, -rise)
	for (const [from, to, thick, rise] of drifts) stroke(from, to, thick * 0.84, '#ffffff', -thick * 0.05, -rise - thick * 0.16)
}

// 柿子：扁圆的果身、四瓣果蒂，cap 为真时顶上压一小团雪。
export function persimmon(ctx, x, y, radius, { cap = false, turn = 0, shadow = '#4a2f1c55' } = {}) {
	ctx.save()
	ctx.translate(x, y)
	ctx.rotate(turn)
	const body = ctx.createRadialGradient(-radius * 0.36, -radius * 0.3, radius * 0.06, 0, 0, radius * 1.12)
	body.addColorStop(0, '#ffd08a')
	body.addColorStop(0.3, '#f6913a')
	body.addColorStop(0.72, '#dd6422')
	body.addColorStop(1, '#a53f13')
	ctx.shadowColor = shadow
	ctx.shadowBlur = radius * 0.5
	ctx.shadowOffsetY = radius * 0.22
	ctx.fillStyle = body
	ctx.beginPath()
	ctx.moveTo(0, -radius * 0.8)
	ctx.bezierCurveTo(radius * 0.72, -radius * 0.98, radius * 1.16, -radius * 0.42, radius * 1.08, radius * 0.1)
	ctx.bezierCurveTo(radius * 0.98, radius * 0.74, radius * 0.44, radius * 0.9, 0, radius * 0.88)
	ctx.bezierCurveTo(-radius * 0.44, radius * 0.9, -radius * 0.98, radius * 0.74, -radius * 1.08, radius * 0.1)
	ctx.bezierCurveTo(-radius * 1.16, -radius * 0.42, -radius * 0.72, -radius * 0.98, 0, -radius * 0.8)
	ctx.fill()
	ctx.shadowColor = 'transparent'
	ctx.globalAlpha = 0.7
	ctx.fillStyle = '#ffffff'
	ctx.beginPath()
	ctx.ellipse(-radius * 0.56, -radius * 0.22, radius * 0.1, radius * 0.24, 0.5, 0, Math.PI * 2)
	ctx.fill()
	ctx.globalAlpha = 1
	for (const [a, l, tone] of [[2.85, 0.56, '#6d6236'], [0.3, 0.56, '#5c5230'], [2.05, 0.42, '#877a45'], [1.1, 0.42, '#796d3d']]) {
		ctx.save()
		ctx.translate(0, -radius * 0.78)
		ctx.rotate(a)
		ctx.fillStyle = tone
		ctx.beginPath()
		ctx.moveTo(0, 0)
		ctx.bezierCurveTo(radius * l * 0.3, -radius * 0.24, radius * l * 0.85, -radius * 0.2, radius * l, 0)
		ctx.bezierCurveTo(radius * l * 0.85, radius * 0.2, radius * l * 0.3, radius * 0.24, 0, 0)
		ctx.fill()
		ctx.restore()
	}
	if (cap) {
		ctx.fillStyle = '#dfe3e6'
		ctx.beginPath()
		ctx.ellipse(radius * 0.02, -radius * 0.84, radius * 0.62, radius * 0.26, 0, 0, Math.PI * 2)
		ctx.fill()
		ctx.fillStyle = '#ffffff'
		ctx.beginPath()
		ctx.ellipse(-radius * 0.02, -radius * 0.92, radius * 0.6, radius * 0.25, -0.04, 0, Math.PI * 2)
		ctx.fill()
	}
	ctx.restore()
}

// 经霜的柿叶
export function leaf(ctx, x, y, angle, length, [from, to] = ['#d98a35', '#a5491d']) {
	ctx.save()
	ctx.translate(x, y)
	ctx.rotate(angle)
	const w = length * 0.34
	for (const side of [-1, 1]) {
		const g = ctx.createLinearGradient(0, 0, length, side * w)
		g.addColorStop(0, side < 0 ? from : to)
		g.addColorStop(1, to)
		ctx.fillStyle = g
		ctx.beginPath()
		ctx.moveTo(0, 0)
		ctx.bezierCurveTo(length * 0.22, side * w * 1.2, length * 0.66, side * w * 1.15, length, 0)
		ctx.closePath()
		ctx.fill()
	}
	ctx.globalAlpha = 0.5
	ctx.strokeStyle = '#ffe2b4'
	ctx.lineWidth = length * 0.016
	ctx.beginPath()
	ctx.moveTo(0, 0)
	ctx.lineTo(length * 0.95, 0)
	for (const k of [0.25, 0.45, 0.65]) for (const side of [-1, 1]) {
		ctx.moveTo(k * length, 0)
		ctx.lineTo((k + 0.15) * length, side * w * 0.6)
	}
	ctx.stroke()
	ctx.restore()
}

// 一针平针：两瓣斜叶拼成 V 字。
export function stitch(ctx, x, y, w, h, color, shade) {
	for (const side of [-1, 1]) {
		ctx.save()
		ctx.translate(x + w / 2 + (side * w) / 4, y + h * 0.55)
		ctx.rotate(side * -0.5)
		ctx.fillStyle = shade
		ctx.beginPath()
		ctx.ellipse(0, h * 0.07, w * 0.25, h * 0.72, 0, 0, Math.PI * 2)
		ctx.fill()
		ctx.fillStyle = color
		ctx.beginPath()
		ctx.ellipse(-w * 0.015, 0, w * 0.215, h * 0.66, 0, 0, Math.PI * 2)
		ctx.fill()
		ctx.restore()
	}
}

export function glow(ctx, x, y, radius, color = '#ffd98a', alpha = 0.9) {
	ctx.save()
	ctx.globalAlpha = alpha
	const g = ctx.createRadialGradient(x, y, 0, x, y, radius)
	g.addColorStop(0, '#fffdf2')
	g.addColorStop(0.16, color)
	g.addColorStop(0.4, color + '55')
	g.addColorStop(1, color + '00')
	ctx.fillStyle = g
	ctx.beginPath()
	ctx.arc(x, y, radius, 0, Math.PI * 2)
	ctx.fill()
	ctx.restore()
}

// 远处的冷杉剪影，层层错开的锯齿边。
export function conifer(ctx, r, x, base, height, fill, snow = 0) {
	const tiers = Math.max(6, Math.round(height / 22))
	const width = height * (0.2 + r() * 0.06)
	ctx.fillStyle = fill
	ctx.beginPath()
	ctx.moveTo(x, base - height)
	const left = []
	for (let i = 1; i <= tiers; i++) {
		const t = i / tiers
		const y = base - height + height * 0.94 * t
		const w = width * t ** 0.9 * (0.86 + r() * 0.28)
		ctx.lineTo(x + w, y + height * 0.012)
		ctx.lineTo(x + w * 0.5, y - height * 0.006)
		left.unshift([x - w * 0.5, y - height * 0.006], [x - w * (0.9 + r() * 0.2), y + height * 0.012])
	}
	ctx.lineTo(x + width * 0.08, base)
	ctx.lineTo(x - width * 0.08, base)
	for (let i = 0; i < left.length; i += 2) {
		ctx.lineTo(...left[i + 1])
		ctx.lineTo(...left[i])
	}
	ctx.closePath()
	ctx.fill()
	if (!snow) return
	ctx.save()
	ctx.globalAlpha = snow
	ctx.fillStyle = '#ffffff'
	for (let i = 1; i < tiers; i++) {
		const t = i / tiers
		const y = base - height + height * 0.94 * t
		const w = width * t ** 0.9
		for (const side of [-1, 1]) {
			if (r() < 0.25) continue
			ctx.beginPath()
			ctx.moveTo(x + side * w * 0.2, y - height * 0.035)
			ctx.quadraticCurveTo(x + side * w * 0.62, y - height * 0.022, x + side * w * 0.94, y + height * 0.01)
			ctx.quadraticCurveTo(x + side * w * 0.55, y + height * 0.002, x + side * w * 0.2, y - height * 0.035)
			ctx.fill()
		}
	}
	ctx.restore()
}
