import { conifer, glow, seeded } from './paint.js'

// 游戏页的示意插画，800 × 450。只画题材意象，不使用任何官方素材或标志。
const TAU = Math.PI * 2
const linear = (ctx, y0, y1, ...stops) => {
	const g = ctx.createLinearGradient(0, y0, 0, y1)
	stops.forEach(([at, color]) => g.addColorStop(at, color))
	return g
}
const fill = (ctx, style, draw) => {
	ctx.fillStyle = style
	ctx.beginPath()
	draw(ctx)
	ctx.fill()
}
const line = (ctx, style, width, draw) => {
	ctx.strokeStyle = style
	ctx.lineWidth = width
	ctx.lineCap = 'round'
	ctx.lineJoin = 'round'
	ctx.beginPath()
	draw(ctx)
	ctx.stroke()
}
const poly = points => c => {
	points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
	c.closePath()
}
const disc = (x, y, r) => c => c.arc(x, y, r, 0, TAU)
const ridge = (ctx, W, H, style, base, amp, freq, phase) =>
	fill(ctx, style, c => {
		c.moveTo(0, H)
		for (let x = 0; x <= W; x += 6) c.lineTo(x, base + Math.sin(x / freq + phase) * amp + Math.sin(x / (freq * 0.41) + phase * 1.7) * amp * 0.35)
		c.lineTo(W, H)
	})

function ball(ctx, x, y, radius) {
	fill(ctx, '#0b231a55', c => c.ellipse(x + radius * 0.1, y + radius * 1.02, radius * 1.05, radius * 0.16, 0, 0, TAU))
	const g = ctx.createRadialGradient(x - radius * 0.35, y - radius * 0.4, radius * 0.1, x, y, radius)
	g.addColorStop(0, '#ffffff')
	g.addColorStop(0.7, '#eceae2')
	g.addColorStop(1, '#b7b9b0')
	fill(ctx, g, disc(x, y, radius))
	ctx.save()
	ctx.beginPath()
	ctx.arc(x, y, radius, 0, TAU)
	ctx.clip()
	const at = (a, d) => [x + Math.cos(a) * d * radius, y + Math.sin(a) * d * radius]
	const penta = (cx, cy, size, turn) => Array.from({ length: 5 }, (_, i) => [cx + Math.cos(turn + (i * TAU) / 5) * size, cy + Math.sin(turn + (i * TAU) / 5) * size])
	fill(ctx, '#23312b', poly(penta(x, y, radius * 0.33, -Math.PI / 2)))
	for (let i = 0; i < 5; i++) {
		const a = -Math.PI / 2 + (i * TAU) / 5
		line(ctx, '#23312b', radius * 0.045, c => {
			c.moveTo(...at(a, 0.33))
			c.lineTo(...at(a, 0.64))
			c.moveTo(...at(a, 0.64))
			c.lineTo(...at(a + 0.42, 0.8))
			c.moveTo(...at(a, 0.64))
			c.lineTo(...at(a - 0.42, 0.8))
		})
		fill(ctx, '#23312b', poly(penta(...at(a + TAU / 10, 1.0), radius * 0.27, a + TAU / 10)))
	}
	ctx.restore()
}

function manager(ctx, W, H) {
	fill(ctx, linear(ctx, 0, H, [0, '#24644a'], [1, '#174635']), c => c.rect(0, 0, W, H))
	ctx.save()
	ctx.translate(W / 2 - 40, H / 2 + 4)
	ctx.rotate(-0.07)
	for (let i = -5; i < 5; i++) if (i % 2) fill(ctx, '#ffffff0b', c => c.rect(i * 72, -190, 72, 380))
	const chalk = '#f3f1e4'
	line(ctx, chalk, 3.4, c => {
		c.rect(-330, -180, 660, 360)
		c.moveTo(0, -180)
		c.lineTo(0, 180)
		c.moveTo(56, 0)
		c.arc(0, 0, 56, 0, TAU)
		c.rect(-330, -96, 96, 192)
		c.rect(-330, -44, 36, 88)
		c.rect(234, -96, 96, 192)
		c.rect(294, -44, 36, 88)
	})
	for (const [x0, y0, cx, cy, x1, y1] of [
		[-64, -72, 10, -150, 92, -132],
		[-78, 20, 20, 24, 88, -30],
		[104, 118, 190, 122, 214, 56]
	]) {
		ctx.setLineDash([11, 10])
		line(ctx, '#f0c674', 4.5, c => {
			c.moveTo(x0, y0)
			c.quadraticCurveTo(cx, cy, x1, y1)
		})
		ctx.setLineDash([])
		const a = Math.atan2(y1 - cy, x1 - cx)
		fill(ctx, '#f0c674', poly([[x1 + Math.cos(a) * 16, y1 + Math.sin(a) * 16], [x1 + Math.cos(a + 2.3) * 11, y1 + Math.sin(a + 2.3) * 11], [x1 + Math.cos(a - 2.3) * 11, y1 + Math.sin(a - 2.3) * 11]]))
	}
	const squad = [[-292, 0, 1], [-196, -122, 2], [-212, -42, 4], [-212, 42, 5], [-196, 122, 3], [-92, -78, 8], [-116, 18, 6], [-84, 104, 10], [52, -10, 9], [70, 118, 7], [34, -122, 11]]
	ctx.textAlign = 'center'
	ctx.textBaseline = 'middle'
	for (const [x, y, n] of squad) {
		fill(ctx, '#0b231a66', disc(x + 3, y + 5, 20))
		fill(ctx, '#c42a36', disc(x, y, 20))
		line(ctx, '#ffffff', 2.4, disc(x, y, 18.6))
		ctx.fillStyle = '#ffffff'
		ctx.font = '700 18px Georgia'
		ctx.fillText(n, x, y + 1)
	}
	for (const [x, y] of [[126, -70], [140, 22], [180, -150], [186, 142], [226, -20], [306, 0]]) {
		fill(ctx, '#0b231a55', disc(x + 3, y + 4, 15))
		fill(ctx, '#e9e4d4', disc(x, y, 15))
	}
	ctx.restore()
	// 右下角的战术笔记
	ctx.save()
	ctx.translate(706, 332)
	ctx.rotate(0.13)
	fill(ctx, '#0b231a55', c => c.roundRect(-82, -92, 172, 226, 8))
	fill(ctx, '#7a4a30', c => c.roundRect(-88, -100, 172, 226, 8))
	fill(ctx, '#fbf6ea', c => c.rect(-76, -84, 148, 200))
	fill(ctx, '#c9a052', c => c.roundRect(-32, -110, 60, 24, 6))
	for (let i = 0; i < 6; i++) line(ctx, i % 3 ? '#c9cfc6' : '#c42a36', 5, c => {
		c.moveTo(-60, -56 + i * 26)
		c.lineTo([52, 30, 44, 10, 50, 26][i], -56 + i * 26)
	})
	ctx.restore()
}

function stadium(ctx, W, H) {
	const r = seeded(3)
	fill(ctx, linear(ctx, 0, 260, [0, '#0e2740'], [1, '#2d6384']), c => c.rect(0, 0, W, H))
	fill(ctx, '#17364a', poly([[0, 118], [W, 118], [W, 276], [0, 276]]))
	for (let row = 0; row < 15; row++)
		for (let x = 4; x < W; x += 9) {
			if (r() < 0.12) continue
			ctx.globalAlpha = 0.45 + row * 0.03
			fill(ctx, ['#e9e4d4', '#c42a36', '#6fa8c4', '#f0c674', '#40708c'][Math.floor(r() * 5)], disc(x + (row % 2) * 4.5, 130 + row * 9.4, 2.7))
		}
	ctx.globalAlpha = 1
	fill(ctx, '#0b1f33', c => c.rect(0, 108, W, 12))
	for (const x of [92, 292, 508, 708]) {
		line(ctx, '#0b1f33', 6, c => {
			c.moveTo(x, 112)
			c.lineTo(x, 62)
		})
		fill(ctx, '#0b1f33', c => c.roundRect(x - 40, 34, 80, 32, 5))
		for (let i = 0; i < 8; i++) fill(ctx, '#fffbe8', disc(x - 28 + (i % 4) * 18.6, 42 + Math.floor(i / 4) * 15, 5.4))
		glow(ctx, x, 50, 150, '#fff0c0', 0.6)
	}
	fill(ctx, '#f3f1e4', c => c.rect(0, 262, W, 16))
	for (let i = 0; i < 9; i++) fill(ctx, i % 2 ? '#c42a36' : '#205b45', c => c.rect(i * 90, 262, 90, 16))
	fill(ctx, linear(ctx, 278, H, [0, '#2f8a5d'], [1, '#1d6644']), c => c.rect(0, 278, W, H))
	for (let i = 0; i < 9; i += 2) fill(ctx, '#ffffff10', poly([[W / 2 + (i - 4.5) * 78, 278], [W / 2 + (i - 3.5) * 78, 278], [W / 2 + (i - 3.5) * 190, H], [W / 2 + (i - 4.5) * 190, H]]))
	line(ctx, '#ffffffaa', 3, c => {
		c.moveTo(0, 318)
		c.lineTo(W, 318)
		c.moveTo(150, 318)
		c.lineTo(66, 400)
		c.lineTo(734, 400)
		c.lineTo(650, 318)
	})
	// 球门和球网
	for (let i = 0; i <= 26; i++) line(ctx, '#ffffff66', 1.1, c => {
		c.moveTo(232 + i * 13, 180)
		c.lineTo(250 + i * 11.6, 306)
	})
	for (let i = 0; i <= 10; i++) line(ctx, '#ffffff66', 1.1, c => {
		c.moveTo(232 + i * 1.8, 180 + i * 12.6)
		c.quadraticCurveTo(400, 190 + i * 13, 570 - i * 1.8, 180 + i * 12.6)
	})
	line(ctx, '#ffffff', 8, c => {
		c.moveTo(228, 320)
		c.lineTo(228, 178)
		c.lineTo(572, 178)
		c.lineTo(572, 320)
	})
	line(ctx, '#ffffff55', 7, c => {
		c.moveTo(214, 430)
		c.quadraticCurveTo(300, 330, 392, 268)
	})
	ball(ctx, 168, 366, 58)
}

function frontier(ctx, W, H) {
	const r = seeded(9)
	fill(ctx, linear(ctx, 0, H, [0, '#7e1f22'], [0.35, '#c8452f'], [0.62, '#ee8f4c'], [0.8, '#f9cf86']), c => c.rect(0, 0, W, H))
	glow(ctx, 512, 232, 300, '#ffd98a', 0.55)
	fill(ctx, '#fbe3ac', disc(512, 232, 92))
	for (let i = 0; i < 5; i++) fill(ctx, '#ffffff16', c => c.ellipse(120 + i * 170, 74 + (i % 3) * 34, 120, 7, 0, 0, TAU))
	const mesa = (x, w, h, color, base) =>
		fill(ctx, color, poly([[x, base], [x + w * 0.1, base - h * 0.42], [x + w * 0.17, base - h * 0.5], [x + w * 0.2, base - h], [x + w * 0.52, base - h * 1.03], [x + w * 0.56, base - h * 0.9], [x + w * 0.8, base - h * 0.88], [x + w * 0.83, base - h * 0.46], [x + w, base]]))
	mesa(-60, 330, 170, '#b2442f', 322)
	mesa(560, 300, 142, '#b8492f', 322)
	mesa(250, 170, 86, '#c65a38', 322)
	fill(ctx, '#8c2f26', c => c.rect(0, 318, W, H))
	ridge(ctx, W, H, '#6c211f', 338, 9, 130, 0.4)
	ridge(ctx, W, H, '#43151a', 384, 11, 170, 2)
	const cactus = (x, y, s) => line(ctx, '#2c0f15', 17 * s, c => {
		c.moveTo(x, y)
		c.lineTo(x, y - 128 * s)
		c.moveTo(x, y - 52 * s)
		c.lineTo(x - 34 * s, y - 52 * s)
		c.lineTo(x - 34 * s, y - 92 * s)
		c.moveTo(x, y - 38 * s)
		c.lineTo(x + 32 * s, y - 38 * s)
		c.lineTo(x + 32 * s, y - 74 * s)
	})
	cactus(690, 404, 1.05)
	cactus(604, 372, 0.5)
	cactus(400, 362, 0.36)
	// 栅栏、草帽和套索
	const wood = '#2c0f15'
	for (const [x, top] of [[88, 262], [262, 276]]) fill(ctx, wood, c => c.roundRect(x - 13, top, 26, H - top, 5))
	line(ctx, wood, 13, c => {
		c.moveTo(-10, 318)
		c.lineTo(392, 334)
		c.moveTo(-10, 372)
		c.lineTo(392, 386)
	})
	ctx.save()
	ctx.translate(88, 258)
	ctx.rotate(-0.1)
	fill(ctx, '#3b161a', c => {
		c.moveTo(-86, -8)
		c.quadraticCurveTo(-52, 22, 0, 18)
		c.quadraticCurveTo(56, 20, 88, -12)
		c.quadraticCurveTo(52, 2, 44, -4)
		c.quadraticCurveTo(40, -62, 24, -66)
		c.quadraticCurveTo(2, -52, -18, -68)
		c.quadraticCurveTo(-38, -62, -44, -2)
		c.quadraticCurveTo(-56, 2, -86, -8)
	})
	line(ctx, '#c8452f', 7, c => {
		c.moveTo(-42, -10)
		c.quadraticCurveTo(0, 4, 42, -10)
	})
	ctx.restore()
	for (let i = 0; i < 4; i++) line(ctx, i % 2 ? '#c98d4f' : '#a96d3a', 4.4, c => c.ellipse(262 + i * 1.5, 334 + i * 2, 27 + i * 2, 40 + i * 3, 0.08 * i, 0, TAU))
	for (const [x, y, s] of [[318, 108, 1], [352, 92, 0.75], [382, 116, 0.6]]) line(ctx, '#3b161a', 3 * s, c => {
		c.moveTo(x - 16 * s, y - 6 * s)
		c.quadraticCurveTo(x - 7 * s, y - 11 * s, x, y)
		c.quadraticCurveTo(x + 7 * s, y - 11 * s, x + 16 * s, y - 6 * s)
	})
	for (let i = 0; i < 60; i++) line(ctx, '#2c0f15', 2, c => {
		const x = r() * W
		c.moveTo(x, H)
		c.lineTo(x + (r() - 0.5) * 14, H - 12 - r() * 24)
	})
}

function hexes(ctx, W, H) {
	const r = seeded(31)
	fill(ctx, linear(ctx, 0, H, [0, '#f3e8cf'], [1, '#e4d3ae']), c => c.rect(0, 0, W, H))
	const R = 58
	const squash = 0.62
	const colors = { sea: ['#5fa7b5', '#3c7f8f'], grass: ['#8dbb6a', '#5f8d46'], plain: ['#d3bf6b', '#a8934a'], sand: ['#ecd9a0', '#c4ab6c'], snow: ['#f3f5f0', '#c3cfc9'], hill: ['#a9b878', '#7b8b50'] }
	const map = ['sea sea grass snow snow hill sea sea', 'sea grass grass hill plain sand sand sea', 'sea plain grass grass plain sand sand sea', 'grass grass plain grass hill plain sea sea', 'grass plain hill grass sea sea sea grass', 'sea sea grass plain grass sea sand sand', 'sea sea sea grass sea sea sand plain'].map(row => row.split(' '))
	const deco = { '0,2': 'pine', '0,3': 'peak', '0,4': 'peak', '1,1': 'pine', '1,2': 'farm', '1,3': 'peak', '1,5': 'pyramid', '2,2': 'city', '2,3': 'farm', '2,1': 'farm', '3,1': 'pine', '3,3': 'pine', '3,4': 'peak', '2,5': 'pine2', '4,1': 'farm', '4,3': 'tower', '3,6': 'ship', '1,0': 'ship', '4,0': 'pine', '5,3': 'farm', '4,5': 'ship' }
	const corner = (x, y, i, k = 1) => [x + Math.cos((TAU * i) / 6 + Math.PI / 6) * R * k, y + Math.sin((TAU * i) / 6 + Math.PI / 6) * R * squash * k]
	map.forEach((row, j) =>
		row.forEach((kind, i) => {
			const x = 6 + i * R * 1.732 + (j % 2) * R * 0.866 + 22
			const y = 26 + j * R * 1.5 * squash + 12
			const lift = kind === 'sea' ? -7 : 0
			const [top, side] = colors[kind]
			fill(ctx, side, poly([corner(x, y - lift, 0), corner(x, y - lift, 1), corner(x, y - lift, 2), ...[2, 1, 0].map(k => corner(x, y - lift, k)).map(([a, b]) => [a, b + 15])]))
			fill(ctx, side, poly([corner(x, y - lift, 3), corner(x, y - lift, 2), [corner(x, y, 2)[0], corner(x, y - lift, 2)[1] + 15], [corner(x, y, 1)[0], corner(x, y - lift, 1)[1] + 15], [corner(x, y, 0)[0], corner(x, y - lift, 0)[1] + 15], corner(x, y - lift, 0)]))
			fill(ctx, top, poly([0, 1, 2, 3, 4, 5].map(k => corner(x, y - lift, k))))
			line(ctx, '#ffffff55', 1.4, poly([0, 1, 2, 3, 4, 5].map(k => corner(x, y - lift, k, 0.95))))
			if (kind === 'sea') for (const [a, b] of [[-20, -4], [8, 9]]) line(ctx, '#ffffff66', 2, c => {
				c.moveTo(x + a, y + 7 + b)
				c.quadraticCurveTo(x + a + 6, y + 2 + b, x + a + 12, y + 7 + b)
				c.quadraticCurveTo(x + a + 18, y + 12 + b, x + a + 24, y + 7 + b)
			})
			const d = deco[`${j},${i}`]
			if (d?.startsWith('pine')) for (const [a, b, h] of [[-20, 0, 36], [2, -10, 42], [20, 4, 34], [-4, 14, 36]]) conifer(ctx, r, x + a, y + b, h, d === 'pine' ? '#2f6b4b' : '#6f9150')
			if (d === 'peak') for (const [a, b, h, w] of [[14, 4, 44, 26], [-10, 10, 62, 34]]) {
				fill(ctx, '#7f8a86', poly([[x + a - w, y + b], [x + a, y + b - h], [x + a + w, y + b]]))
				fill(ctx, '#5f6b68', poly([[x + a, y + b - h], [x + a + w, y + b], [x + a + w * 0.2, y + b]]))
				fill(ctx, '#ffffff', poly([[x + a - w * 0.36, y + b - h * 0.64], [x + a, y + b - h], [x + a + w * 0.36, y + b - h * 0.64], [x + a + w * 0.1, y + b - h * 0.7], [x + a - w * 0.08, y + b - h * 0.55]]))
			}
			if (d === 'farm') for (let k = 0; k < 5; k++) line(ctx, '#7a9a3f', 3.4, c => {
				c.moveTo(x - 28 + k * 9, y + 12)
				c.lineTo(x - 10 + k * 9, y - 14)
			})
			if (d === 'pyramid') {
				fill(ctx, '#d9b35c', poly([[x - 30, y + 10], [x, y - 34], [x + 8, y + 16]]))
				fill(ctx, '#a97f35', poly([[x, y - 34], [x + 32, y + 6], [x + 8, y + 16]]))
			}
			if (d === 'ship') {
				fill(ctx, '#7a4a30', c => {
					c.moveTo(x - 22, y + 6)
					c.quadraticCurveTo(x, y + 24, x + 24, y + 4)
				})
				fill(ctx, '#fbf6ea', c => {
					c.moveTo(x - 12, y - 28)
					c.quadraticCurveTo(x + 20, y - 18, x + 12, y + 3)
					c.lineTo(x - 12, y + 3)
				})
			}
			if (d === 'tower') {
				fill(ctx, '#e9e4d4', c => c.rect(x - 8, y - 42, 16, 50))
				fill(ctx, '#c42a36', poly([[x - 13, y - 42], [x, y - 60], [x + 13, y - 42]]))
			}
			if (d === 'city') {
				for (const [a, b, w, h] of [[-32, 2, 17, 26], [-13, -4, 18, 42], [8, -2, 16, 30], [22, 8, 15, 22], [-8, 14, 18, 18]]) {
					fill(ctx, '#f5ead2', c => c.rect(x + a, y + b - h, w, h))
					fill(ctx, '#cdb98f', c => c.rect(x + a + w * 0.66, y + b - h, w * 0.34, h))
					fill(ctx, '#b3242f', poly([[x + a - 3, y + b - h], [x + a + w / 2, y + b - h - 13], [x + a + w + 3, y + b - h]]))
				}
				line(ctx, '#5b3a2c', 2.4, c => {
					c.moveTo(x - 4, y - 58)
					c.lineTo(x - 4, y - 86)
				})
				fill(ctx, '#c42a36', poly([[x - 4, y - 86], [x + 20, y - 79], [x - 4, y - 70]]))
			}
		})
	)
	line(ctx, '#c42a36', 4, poly([0, 1, 2, 3, 4, 5].map(k => corner(6 + 2 * R * 1.732 + 22, 26 + 2 * R * 1.5 * squash + 12, k, 1.02))))
}

function longship(ctx, W, H) {
	const r = seeded(17)
	fill(ctx, linear(ctx, 0, 300, [0, '#0c2033'], [0.6, '#1d4a58'], [1, '#5d8f8c']), c => c.rect(0, 0, W, H))
	for (let i = 0; i < 110; i++) {
		ctx.globalAlpha = 0.3 + r() * 0.6
		fill(ctx, '#fffbe8', disc(r() * W, r() * 190, 0.7 + r() * 1.4))
	}
	for (let i = 0; i < 260; i++) {
		const x = 40 + i * 2.9
		const y = 92 + Math.sin(i / 34) * 34 + Math.sin(i / 11) * 7
		const g = ctx.createLinearGradient(0, y - 78, 0, y + 24)
		g.addColorStop(0, '#7fe0b800')
		g.addColorStop(0.8, i > 130 ? '#8fe8c0' : '#7ad8c4')
		g.addColorStop(1, '#7fe0b800')
		ctx.globalAlpha = 0.2 + 0.12 * Math.sin(i / 7)
		ctx.fillStyle = g
		ctx.fillRect(x, y - 78, 3.2, 102)
	}
	ctx.globalAlpha = 1
	const peak = (x, w, h, a, b) => {
		fill(ctx, a, poly([[x - w, 300], [x - w * 0.3, 300 - h * 0.62], [x, 300 - h], [x + w * 0.42, 300 - h * 0.52], [x + w, 300]]))
		fill(ctx, b, poly([[x, 300 - h], [x + w * 0.42, 300 - h * 0.52], [x + w, 300], [x + w * 0.12, 300]]))
		fill(ctx, '#f3f7f4', poly([[x - w * 0.2, 300 - h * 0.74], [x, 300 - h], [x + w * 0.22, 300 - h * 0.74], [x + w * 0.06, 300 - h * 0.66], [x - w * 0.05, 300 - h * 0.76]]))
	}
	peak(120, 190, 176, '#2c5360', '#1f4150')
	peak(690, 210, 200, '#2c5360', '#1f4150')
	peak(300, 130, 96, '#3b6871', '#2b5561')
	peak(560, 130, 84, '#3b6871', '#2b5561')
	fill(ctx, linear(ctx, 296, H, [0, '#4b8586'], [1, '#12303f']), c => c.rect(0, 296, W, H))
	for (let i = 0; i < 90; i++) {
		const y = 304 + r() * 140
		ctx.globalAlpha = 0.12 + r() * 0.24
		line(ctx, '#d9f3e6', 1.8, c => {
			const x = r() * W
			c.moveTo(x, y)
			c.lineTo(x + 14 + (y - 300) * 0.35, y)
		})
	}
	ctx.globalAlpha = 1
	// 长船
	line(ctx, '#3a2218', 9, c => {
		c.moveTo(404, 352)
		c.lineTo(404, 82)
	})
	line(ctx, '#3a2218', 7, c => {
		c.moveTo(284, 104)
		c.lineTo(524, 104)
	})
	ctx.save()
	fill(ctx, '#f4ecd8', c => {
		c.moveTo(290, 108)
		c.lineTo(518, 108)
		c.quadraticCurveTo(556, 188, 512, 276)
		c.quadraticCurveTo(404, 304, 296, 276)
		c.quadraticCurveTo(322, 188, 290, 108)
	})
	ctx.clip()
	for (let i = 0; i < 5; i++) fill(ctx, '#b3242f', c => {
		const x = 290 + i * 50
		c.moveTo(x, 104)
		c.lineTo(x + 25, 104)
		c.quadraticCurveTo(x + 56, 190, x + 27, 300)
		c.lineTo(x + 2, 300)
		c.quadraticCurveTo(x + 31, 190, x, 104)
	})
	ctx.restore()
	fill(ctx, '#4f2f20', c => {
		c.moveTo(176, 262)
		c.quadraticCurveTo(168, 214, 206, 206)
		c.quadraticCurveTo(226, 206, 222, 222)
		c.quadraticCurveTo(200, 222, 206, 262)
		c.quadraticCurveTo(222, 322, 280, 328)
		c.lineTo(536, 328)
		c.quadraticCurveTo(600, 318, 614, 246)
		c.quadraticCurveTo(620, 208, 598, 208)
		c.quadraticCurveTo(594, 196, 610, 194)
		c.quadraticCurveTo(648, 200, 640, 250)
		c.quadraticCurveTo(622, 378, 520, 384)
		c.lineTo(292, 384)
		c.quadraticCurveTo(194, 374, 176, 262)
	})
	line(ctx, '#7a4c33', 3, c => {
		c.moveTo(212, 318)
		c.quadraticCurveTo(250, 356, 300, 358)
		c.lineTo(520, 358)
		c.quadraticCurveTo(574, 352, 606, 310)
	})
	for (let i = 0; i < 7; i++) {
		const x = 280 + i * 42
		fill(ctx, i % 2 ? '#e8dcc0' : '#b3242f', disc(x, 332, 18))
		line(ctx, '#d2a24c', 3, disc(x, 332, 17))
		fill(ctx, '#d2a24c', disc(x, 332, 5))
	}
	ctx.globalAlpha = 0.55
	line(ctx, '#e6f6ee', 3, c => {
		c.moveTo(196, 388)
		c.quadraticCurveTo(400, 400, 620, 386)
		c.moveTo(150, 400)
		c.quadraticCurveTo(400, 418, 676, 398)
	})
	ctx.globalAlpha = 1
}

function dice(ctx, W, H) {
	const r = seeded(20)
	const bg = ctx.createRadialGradient(400, 220, 30, 400, 220, 480)
	bg.addColorStop(0, '#6b2f63')
	bg.addColorStop(0.5, '#351a44')
	bg.addColorStop(1, '#170e26')
	fill(ctx, bg, c => c.rect(0, 0, W, H))
	ctx.save()
	ctx.translate(400, 226)
	for (const [rad, w] of [[196, 2.4], [180, 1.2], [138, 1.2]]) line(ctx, '#e2b25c99', w, disc(0, 0, rad))
	for (let i = 0; i < 24; i++) {
		ctx.save()
		ctx.rotate((i * TAU) / 24)
		line(ctx, '#e2b25caa', 2, c => {
			c.moveTo(0, -184)
			c.lineTo((i % 3) * 4 - 4, -192)
		})
		if (i % 3 === 0) line(ctx, '#e2b25c', 2, poly([[0, -168], [7, -159], [0, -150], [-7, -159]]))
		ctx.restore()
	}
	for (const turn of [0, Math.PI / 3]) line(ctx, '#e2b25c66', 1.4, poly([0, 1, 2].map(k => [Math.cos(turn + (k * TAU) / 3 - Math.PI / 2) * 180, Math.sin(turn + (k * TAU) / 3 - Math.PI / 2) * 180])))
	glow(ctx, 0, 0, 230, '#ff9f7a', 0.45)
	const outer = Array.from({ length: 6 }, (_, k) => [Math.cos((k * TAU) / 6 - Math.PI / 2) * 118, Math.sin((k * TAU) / 6 - Math.PI / 2) * 118])
	const inner = [[0, -64], [58, 38], [-58, 38]]
	const faces = [
		[inner[0], inner[1], inner[2], '#d13a45'],
		[outer[0], inner[0], outer[1], '#b32a37'],
		[outer[1], inner[0], inner[1], '#9c2230'],
		[outer[1], inner[1], outer[2], '#7d1826'],
		[outer[2], inner[1], outer[3], '#6a1220'],
		[inner[1], outer[3], inner[2], '#8a1c2a'],
		[outer[3], inner[2], outer[4], '#6a1220'],
		[outer[4], inner[2], outer[5], '#8f1f2d'],
		[outer[5], inner[2], inner[0], '#b12b38'],
		[outer[5], inner[0], outer[0], '#cf4450']
	]
	for (const [a, b, c, color] of faces) {
		fill(ctx, color, poly([a, b, c]))
		line(ctx, '#f0cd86', 2.6, poly([a, b, c]))
	}
	ctx.fillStyle = '#fff1cd'
	ctx.font = '700 50px Georgia'
	ctx.textAlign = 'center'
	ctx.textBaseline = 'middle'
	ctx.fillText('20', 0, 9)
	ctx.restore()
	for (let i = 0; i < 70; i++) glow(ctx, r() * W, r() * H, 3 + r() * 9, '#ffc98a', 0.25 + r() * 0.6)
}

function racing(ctx, W, H) {
	const r = seeded(5)
	fill(ctx, linear(ctx, 0, 270, [0, '#2a6f8f'], [0.55, '#f2a477'], [1, '#fbd9a0']), c => c.rect(0, 0, W, H))
	fill(ctx, '#fff1cd', disc(604, 168, 40))
	glow(ctx, 604, 168, 170, '#ffe3a0', 0.6)
	fill(ctx, '#8a5a68', poly([[160, 272], [318, 116], [342, 122], [366, 114], [392, 118], [560, 272]]))
	fill(ctx, '#6f4458', poly([[366, 114], [392, 118], [560, 272], [408, 272]]))
	fill(ctx, '#ffffffcc', poly([[290, 144], [318, 116], [342, 122], [366, 114], [392, 118], [414, 138], [388, 146], [372, 138], [346, 152], [322, 140]]))
	for (let k = 0; k < 9; k++) {
		ctx.globalAlpha = 0.28 * (1 - k / 10)
		fill(ctx, '#ffffff', disc(352 + k * 13, 104 - k * 8, 11 + k * 4))
	}
	ctx.globalAlpha = 1
	ridge(ctx, W, H, '#c98a56', 264, 9, 120, 1)
	ridge(ctx, W, H, '#dba766', 284, 6, 90, 0)
	fill(ctx, linear(ctx, 280, H, [0, '#e0ad69'], [1, '#c17f47']), c => c.rect(0, 296, W, H))
	fill(ctx, '#4a4a52', poly([[388, 276], [416, 276], [712, H], [92, H]]))
	line(ctx, '#fbf6ea', 3, c => {
		c.moveTo(389, 278)
		c.lineTo(104, H)
		c.moveTo(415, 278)
		c.lineTo(700, H)
	})
	for (const [y0, y1, w] of [[290, 300, 2], [312, 328, 3.4]]) fill(ctx, '#f0c674', poly([[402 - w, y0], [402 + w, y0], [402 + w * 1.4, y1], [402 - w * 1.4, y1]]))
	const cactus = (x, y, s) => line(ctx, '#3f6b4a', 15 * s, c => {
		c.moveTo(x, y)
		c.lineTo(x, y - 104 * s)
		c.moveTo(x, y - 40 * s)
		c.lineTo(x - 28 * s, y - 40 * s)
		c.lineTo(x - 28 * s, y - 72 * s)
		c.moveTo(x, y - 30 * s)
		c.lineTo(x + 26 * s, y - 30 * s)
		c.lineTo(x + 26 * s, y - 60 * s)
	})
	cactus(82, 372, 1.05)
	cactus(724, 366, 0.95)
	cactus(236, 306, 0.42)
	cactus(588, 304, 0.4)
	// 车尾
	ctx.save()
	ctx.translate(402, 392)
	fill(ctx, '#1b1b2255', c => c.ellipse(0, 40, 150, 12, 0, 0, TAU))
	fill(ctx, '#17181d', c => {
		c.roundRect(-126, 2, 42, 42, 8)
		c.roundRect(84, 2, 42, 42, 8)
	})
	fill(ctx, '#8e1a26', c => {
		c.moveTo(-74, -40)
		c.quadraticCurveTo(-60, -84, -42, -86)
		c.lineTo(42, -86)
		c.quadraticCurveTo(60, -84, 74, -40)
	})
	fill(ctx, '#26394a', c => {
		c.moveTo(-60, -42)
		c.quadraticCurveTo(-50, -76, -38, -77)
		c.lineTo(38, -77)
		c.quadraticCurveTo(50, -76, 60, -42)
	})
	fill(ctx, '#c42a36', c => {
		c.moveTo(-134, 22)
		c.quadraticCurveTo(-140, -34, -104, -42)
		c.lineTo(104, -42)
		c.quadraticCurveTo(140, -34, 134, 22)
		c.lineTo(112, 30)
		c.lineTo(-112, 30)
	})
	fill(ctx, '#17181d', c => c.roundRect(-140, -60, 280, 10, 4))
	fill(ctx, '#17181d', c => {
		c.rect(-92, -54, 8, 16)
		c.rect(84, -54, 8, 16)
	})
	fill(ctx, '#17181d', c => c.roundRect(-108, -22, 216, 16, 8))
	fill(ctx, '#ff6d5c', c => {
		c.roundRect(-104, -19, 56, 10, 5)
		c.roundRect(48, -19, 56, 10, 5)
	})
	glow(ctx, -76, -14, 44, '#ff8a70', 0.6)
	glow(ctx, 76, -14, 44, '#ff8a70', 0.6)
	fill(ctx, '#17181d', c => c.roundRect(-64, 12, 128, 20, 6))
	fill(ctx, '#c9ccd0', c => {
		c.arc(-40, 22, 7, 0, TAU)
		c.arc(40, 22, 7, 0, TAU)
	})
	ctx.restore()
	for (let i = 0; i < 40; i++) {
		ctx.globalAlpha = 0.3 + r() * 0.4
		const side = i % 2 ? 1 : -1
		fill(ctx, '#f3cf98', disc(402 + side * (150 + r() * 90), 430 - r() * 46, 4 + r() * 12))
	}
	ctx.globalAlpha = 1
}

function blade(ctx, W, H) {
	const r = seeded(41)
	fill(ctx, linear(ctx, 0, H, [0, '#22303f'], [0.55, '#6e7f86'], [0.85, '#cfc6ae']), c => c.rect(0, 0, W, H))
	glow(ctx, 520, 176, 300, '#f7ecca', 0.5)
	fill(ctx, '#fbf3dc', disc(520, 176, 116))
	ctx.globalAlpha = 0.1
	for (const [x, y, s] of [[480, 150, 30], [556, 208, 22], [540, 122, 14], [500, 226, 16]]) fill(ctx, '#9c8b62', disc(x, y, s))
	ctx.globalAlpha = 1
	ridge(ctx, W, H, '#56676e', 300, 26, 130, 0.7)
	// 远处的天守
	const roof = (x, y, w, h) => fill(ctx, '#1f2a33', c => {
		c.moveTo(x - w, y)
		c.quadraticCurveTo(x - w * 0.62, y - h * 0.3, x - w * 0.5, y - h)
		c.lineTo(x + w * 0.5, y - h)
		c.quadraticCurveTo(x + w * 0.62, y - h * 0.3, x + w, y)
	})
	for (const [y, w, h] of [[306, 92, 30], [262, 72, 26], [222, 54, 24], [186, 38, 26]]) {
		fill(ctx, '#2f3d47', c => c.rect(178 - w * 0.62, y - 2, w * 1.24, 30))
		roof(178, y, w, h)
	}
	for (const [x, y] of [[150, 272], [178, 272], [206, 272], [164, 232], [192, 232], [178, 196]]) fill(ctx, '#f0c674', c => c.rect(x - 5, y - 2, 10, 13))
	ridge(ctx, W, H, '#37464e', 340, 18, 160, 2.6)
	ridge(ctx, W, H, '#1b252d', 392, 14, 210, 0.2)
	// 插在地上的太刀
	ctx.save()
	ctx.translate(446, 418)
	ctx.rotate(0.2)
	fill(ctx, '#dfe5e6', c => {
		c.moveTo(-8, 0)
		c.quadraticCurveTo(-20, -130, -7, -248)
		c.lineTo(8, -248)
		c.quadraticCurveTo(-3, -130, 10, 0)
	})
	fill(ctx, '#9fabae', c => {
		c.moveTo(3, 0)
		c.quadraticCurveTo(-9, -130, 3, -248)
		c.lineTo(8, -248)
		c.quadraticCurveTo(-3, -130, 10, 0)
	})
	fill(ctx, '#c9a052', c => c.ellipse(1, -252, 27, 7, 0, 0, TAU))
	fill(ctx, '#5c1620', c => {
		c.moveTo(-9, -258)
		c.quadraticCurveTo(-2, -310, 12, -350)
		c.lineTo(28, -346)
		c.quadraticCurveTo(14, -306, 10, -258)
	})
	for (let i = 0; i < 6; i++) fill(ctx, '#e8d6a8', poly([[-2 + i * 2.8, -270 - i * 13.6], [5 + i * 2.8, -276 - i * 13.6], [9 + i * 2.8, -268 - i * 13.6], [3 + i * 2.8, -263 - i * 13.6]]))
	ctx.restore()
	for (let i = 0; i < 70; i++) {
		const x = i * 12 + r() * 10 - 10
		const tall = 50 + r() * 92
		const bend = 16 + r() * 34
		line(ctx, '#141c23', 2, c => {
			c.moveTo(x, H)
			c.quadraticCurveTo(x + 2, H - tall * 0.6, x + bend, H - tall)
		})
		if (i % 3 === 0) for (let k = 0; k < 11; k++) line(ctx, '#d8cba8', 2, c => {
			const t = k / 11
			const a = x + bend * (1 - t * 0.4)
			const b = H - tall + t * 34
			c.moveTo(a, b)
			c.lineTo(a + 9 + 8 * t, b + 5)
		})
	}
	for (let i = 0; i < 22; i++) {
		ctx.save()
		ctx.translate(250 + r() * 540, 40 + r() * 330)
		ctx.rotate(r() * TAU)
		const s = 5 + r() * 7
		// 枫叶：五片窄叶从叶柄散开
		const tint = r() < 0.6 ? '#c42a36' : '#e07a4a'
		for (const [turn, k] of [[-1.35, 0.62], [-0.7, 0.88], [0, 1.1], [0.7, 0.88], [1.35, 0.62]]) {
			ctx.save()
			ctx.rotate(turn)
			fill(ctx, tint, c => {
				c.moveTo(0, 2)
				c.quadraticCurveTo(-s * 0.42 * k, -s * 0.7 * k, 0, -s * 1.7 * k)
				c.quadraticCurveTo(s * 0.42 * k, -s * 0.7 * k, 0, 2)
			})
			ctx.restore()
		}
		line(ctx, tint, 1.2, c => {
			c.moveTo(0, 0)
			c.lineTo(1, s * 0.9)
		})
		ctx.restore()
	}
}

function team(ctx, W, H) {
	const r = seeded(77)
	fill(ctx, linear(ctx, 0, 320, [0, '#3b6ea5'], [0.6, '#8fc0dc'], [1, '#fbe3c0']), c => c.rect(0, 0, W, H))
	for (let i = 0; i < 6; i++) fill(ctx, '#ffffff55', c => c.ellipse(60 + i * 150, 60 + (i % 3) * 30, 70, 9, 0, 0, TAU))
	const tower = (x, w, h, a, b) => {
		fill(ctx, a, c => c.roundRect(x, 320 - h, w, h, [w * 0.4, w * 0.12, 0, 0]))
		fill(ctx, b, c => c.roundRect(x + w * 0.62, 320 - h, w * 0.38, h, [0, w * 0.12, 0, 0]))
		for (let y = 320 - h + 26; y < 306; y += 15) fill(ctx, '#ffffff66', c => c.rect(x + w * 0.14, y, w * 0.4, 5))
	}
	for (let i = 0; i < 13; i++) tower(i * 66 - 20, 40 + r() * 24, 90 + r() * 130, '#a9c9dc', '#8fb4cb')
	for (const [x, w, h] of [[28, 74, 190], [140, 58, 132], [610, 62, 150], [700, 84, 214]]) tower(x, w, h, '#e9eff2', '#c2d3de')
	fill(ctx, linear(ctx, 318, H, [0, '#d8dfe2'], [1, '#aebcc4']), c => c.rect(0, 318, W, H))
	fill(ctx, '#eef3f5', poly([[318, 318], [482, 318], [760, H], [40, H]]))
	for (const k of [-1, 1]) line(ctx, '#f0913c', 5, c => {
		c.moveTo(400 + k * 72, 320)
		c.lineTo(400 + k * 306, H)
	})
	for (let i = 0; i < 4; i++) fill(ctx, '#f0913c', poly([0, 1].flatMap(s => (s ? [[424 + i * 5, 338 + i * 30], [400, 328 + i * 28], [376 - i * 5, 338 + i * 30]] : [[376 - i * 5, 344 + i * 32], [400, 334 + i * 30], [424 + i * 5, 344 + i * 32]]))))
	// 护送载具
	ctx.save()
	ctx.translate(400, 300)
	fill(ctx, '#46606f55', c => c.ellipse(0, 74, 142, 15, 0, 0, TAU))
	glow(ctx, 0, 62, 150, '#7fd3f0', 0.55)
	fill(ctx, '#3a4d5a', c => c.roundRect(-116, 18, 232, 38, 14))
	fill(ctx, '#f6f8f8', c => {
		c.moveTo(-126, 26)
		c.lineTo(-96, -26)
		c.lineTo(96, -26)
		c.lineTo(126, 26)
	})
	fill(ctx, '#f0913c', c => c.rect(-112, 4, 224, 10))
	fill(ctx, '#2f4350', c => c.roundRect(-52, -82, 104, 60, 14))
	fill(ctx, '#7fd3f0', c => c.roundRect(-38, -70, 76, 38, 10))
	fill(ctx, '#d9f4fc', poly([[-28, -66], [-4, -66], [-24, -36], [-34, -36]]))
	for (const x of [-84, 84]) fill(ctx, '#7fd3f0', c => c.ellipse(x, 58, 22, 6, 0, 0, TAU))
	ctx.restore()
	// 六边形护盾
	ctx.save()
	ctx.beginPath()
	ctx.arc(400, 286, 196, 0, TAU)
	ctx.clip()
	for (let j = -8; j < 9; j++)
		for (let i = -7; i < 8; i++) {
			const x = 400 + i * 41.6 + (j % 2 ? 20.8 : 0)
			const y = 286 + j * 36
			const d = Math.hypot(x - 400, y - 286) / 196
			ctx.globalAlpha = Math.min(0.75, 0.08 + d ** 3 * 0.7)
			line(ctx, '#ffffff', 2, poly(Array.from({ length: 6 }, (_, k) => [x + Math.cos((k * TAU) / 6 + Math.PI / 6) * 24, y + Math.sin((k * TAU) / 6 + Math.PI / 6) * 24])))
			ctx.globalAlpha = 0.05 + d ** 4 * 0.24
			fill(ctx, '#6fc6ec', disc(x, y, 21))
		}
	ctx.restore()
	ctx.globalAlpha = 0.9
	line(ctx, '#ffffff', 4, disc(400, 286, 196))
	ctx.globalAlpha = 1
}

const scene = paint => ({ width: 800, height: 450, paint })
export const games = {
	'game-manager': scene(manager),
	'game-football': scene(stadium),
	'game-frontier': scene(frontier),
	'game-hexes': scene(hexes),
	'game-longship': scene(longship),
	'game-dice': scene(dice),
	'game-racing': scene(racing),
	'game-blade': scene(blade),
	'game-team': scene(team)
}
