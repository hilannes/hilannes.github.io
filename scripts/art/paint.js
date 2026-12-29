// 圣诞主题的画笔。所有图都由代码画出，随机数带固定种子，重复运行结果一致。
export function seeded(seed) {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296
	}
}

export const FIR = { deep: ['#123024', '#173a2b', '#1c4533'], mid: ['#24523c', '#2d6047', '#386d52'], tip: ['#4b8164', '#5f9477', '#7aa88c'] }
const pick = (list, r) => list[Math.floor(r() * list.length)]

// 一根小枝：细梗两侧斜着长针叶，靠上的一侧受光、落雪。
function twig(ctx, r, x, y, angle, length, size, tone, snow) {
	const steps = Math.max(6, Math.round(length / (size * 0.17)))
	ctx.lineCap = 'round'
	for (let i = 0; i <= steps; i++) {
		const t = i / steps
		const px = x + Math.cos(angle) * length * t
		const py = y + Math.sin(angle) * length * t + length * 0.06 * t * t
		const reach = size * (1.05 - 0.45 * t) * (0.8 + r() * 0.4)
		for (const side of [-1, 1]) {
			const a = angle + side * (0.95 - 0.55 * t + (r() - 0.5) * 0.35)
			const upper = Math.sin(a) < Math.sin(angle)
			const palette = t > 0.62 ? (upper ? FIR.tip : FIR.mid) : upper ? FIR.mid : FIR.deep
			ctx.strokeStyle = pick(tone ?? palette, r)
			ctx.lineWidth = size * (0.09 + r() * 0.05)
			ctx.beginPath()
			ctx.moveTo(px, py)
			ctx.lineTo(px + Math.cos(a) * reach, py + Math.sin(a) * reach)
			ctx.stroke()
			if (snow && upper && r() < snow) {
				ctx.strokeStyle = r() < 0.5 ? '#ffffff' : '#e8f0ee'
				ctx.lineWidth = size * (0.12 + r() * 0.1)
				ctx.beginPath()
				ctx.moveTo(px + Math.cos(a) * reach * 0.3, py + Math.sin(a) * reach * 0.3 - size * 0.05)
				ctx.lineTo(px + Math.cos(a) * reach * 0.85, py + Math.sin(a) * reach * 0.85 - size * 0.05)
				ctx.stroke()
			}
		}
	}
}

// 一条大枝：主梗带弧度，左右分出小枝，越靠梢越短。
export function bough(ctx, r, x0, y0, x1, y1, { size = 14, snow = 0, spread = 0.34, sag = 0.08, tone } = {}) {
	const dx = x1 - x0
	const dy = y1 - y0
	const length = Math.hypot(dx, dy)
	const cx = x0 + dx * 0.5
	const cy = y0 + dy * 0.5 - length * sag
	const at = t => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1]
	const heading = t => Math.atan2(2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy), 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx))
	ctx.strokeStyle = '#4a3526'
	ctx.lineCap = 'round'
	ctx.lineWidth = size * 0.22
	ctx.beginPath()
	ctx.moveTo(x0, y0)
	ctx.quadraticCurveTo(cx, cy, x1, y1)
	ctx.stroke()
	const count = Math.max(4, Math.round(length / (size * 1.15)))
	for (let i = 0; i < count; i++) {
		const t = 0.06 + (0.9 * i) / count
		const [px, py] = at(t)
		for (const side of [-1, 1]) twig(ctx, r, px, py, heading(t) + side * (0.72 + r() * 0.2), length * spread * (1.05 - t) + size * 1.3, size, tone, snow)
	}
	twig(ctx, r, ...at(0.82), heading(0.95), length * 0.18 + size, size, tone, snow)
	return at
}

const GLASS = {
	red: ['#f08a86', '#c42a36', '#7c1019', '#4b070e'],
	gold: ['#fff0c0', '#d9a94f', '#98682a', '#5f3d12'],
	pearl: ['#ffffff', '#f0e8da', '#c3b59f', '#8d7f69'],
	green: ['#9cc7ae', '#2f7355', '#174531', '#0b281b']
}

export function bauble(ctx, x, y, radius, kind = 'red', hang = radius * 1.1) {
	const c = GLASS[kind]
	ctx.save()
	ctx.strokeStyle = '#b78b40'
	ctx.lineWidth = Math.max(1, radius * 0.05)
	ctx.beginPath()
	ctx.moveTo(x, y - radius - hang)
	ctx.lineTo(x, y - radius)
	ctx.stroke()
	ctx.fillStyle = '#c69a4b'
	ctx.beginPath()
	ctx.roundRect(x - radius * 0.24, y - radius * 1.2, radius * 0.48, radius * 0.32, radius * 0.07)
	ctx.fill()
	const body = ctx.createRadialGradient(x - radius * 0.38, y - radius * 0.42, radius * 0.05, x, y, radius)
	body.addColorStop(0, c[0])
	body.addColorStop(0.38, c[1])
	body.addColorStop(0.82, c[2])
	body.addColorStop(1, c[3])
	ctx.shadowColor = '#0c261a66'
	ctx.shadowBlur = radius * 0.6
	ctx.shadowOffsetY = radius * 0.25
	ctx.fillStyle = body
	ctx.beginPath()
	ctx.arc(x, y, radius, 0, Math.PI * 2)
	ctx.fill()
	ctx.shadowColor = 'transparent'
	ctx.globalAlpha = 0.4
	ctx.strokeStyle = c[0]
	ctx.lineWidth = radius * 0.08
	ctx.beginPath()
	ctx.arc(x, y, radius * 0.84, 0.35, 1.5)
	ctx.stroke()
	ctx.globalAlpha = 0.85
	ctx.fillStyle = '#ffffff'
	ctx.beginPath()
	ctx.ellipse(x - radius * 0.4, y - radius * 0.46, radius * 0.2, radius * 0.11, -0.7, 0, Math.PI * 2)
	ctx.fill()
	ctx.restore()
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

export function star(ctx, x, y, radius, points = 5, inner = 0.46, turn = 0) {
	ctx.save()
	ctx.translate(x, y)
	ctx.rotate(turn)
	for (let i = 0; i < points; i++) {
		const a = -Math.PI / 2 + (i * 2 * Math.PI) / points
		const tip = [Math.cos(a) * radius, Math.sin(a) * radius]
		for (const side of [-1, 1]) {
			const b = a + (side * Math.PI) / points
			ctx.fillStyle = side < 0 ? '#f3d58b' : '#c08f3e'
			ctx.beginPath()
			ctx.moveTo(0, 0)
			ctx.lineTo(...tip)
			ctx.lineTo(Math.cos(b) * radius * inner, Math.sin(b) * radius * inner)
			ctx.closePath()
			ctx.fill()
		}
	}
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
