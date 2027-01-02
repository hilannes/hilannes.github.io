export type ThemeId = 'glass-sky' | 'glass-spring' | 'lotus-moonlight' | 'monochrome-grid' | 'warm-winter'

export interface ThemeTokens {
	colorBrand: string
	colorBrandSecondary: string
	colorPrimary: string
	colorSecondary: string
	colorBg: string
	colorBorder: string
	colorCard: string
	colorArticle: string
}

export interface ThemePreset {
	id: ThemeId
	name: string
	subtitle: string
	tag: string
	isDark?: boolean
	useBubbles?: boolean
	backgroundColors: string[]
	tokens: ThemeTokens
	preview: {
		bg: string
		card: string
		border: string
		text: string
		muted: string
		accent: string
		accent2: string
		style: 'lotus' | 'monochrome' | 'warm-winter' | 'glass-sky' | 'glass-spring'
	}
}

export const DEFAULT_THEME_ID: ThemeId = 'warm-winter'

export const THEME_PRESETS: ThemePreset[] = [
	{
		id: 'glass-sky',
		name: '晴空',
		subtitle: '经典晴空流光气泡与灵动大圆角毛玻璃，轻盈通透的原版氛围',
		tag: '经典 · 毛玻璃',
		useBubbles: true,
		backgroundColors: ['#f7da3987', '#8fdbe9', '#fffef8'],
		tokens: {
			colorBrand: '#2fcbe7',
			colorBrandSecondary: '#eec25e',
			colorPrimary: '#5B423F',
			colorSecondary: '#8b7667',
			colorBg: '#d4e8f3',
			colorBorder: '#ffffff',
			colorCard: '#ffffff99',
			colorArticle: '#ffffffcc'
		},
		preview: {
			bg: '#d4e8f3',
			card: 'rgba(255,255,255,0.72)',
			border: '#ffffff',
			text: '#5B423F',
			muted: '#8b7667',
			accent: '#2fcbe7',
			accent2: '#eec25e',
			style: 'glass-sky'
		}
	},
	{
		id: 'glass-spring',
		name: '春暖',
		subtitle: '经典春暖柔绿流光气泡与大圆角毛玻璃，清新柔和的春日感',
		tag: '经典 · 毛玻璃',
		useBubbles: true,
		backgroundColors: ['#EDDD62', '#9EE7D1', '#84D68A', '#EDDD62', '#88E6E5', '#a7f3d0'],
		tokens: {
			colorBrand: '#35bfab',
			colorBrandSecondary: '#1fc9e7',
			colorPrimary: '#334f52',
			colorSecondary: '#7b888e',
			colorBg: '#eeeeee',
			colorBorder: '#ffffff',
			colorCard: '#ffffff66',
			colorArticle: '#ffffffcc'
		},
		preview: {
			bg: '#eeeeee',
			card: 'rgba(255,255,255,0.68)',
			border: '#ffffff',
			text: '#334f52',
			muted: '#7b888e',
			accent: '#35bfab',
			accent2: '#EDDD62',
			style: 'glass-spring'
		}
	},
	{
		id: 'lotus-moonlight',
		name: '荷塘月色',
		subtitle: '月映碧波，锦鲤穿荷，流萤点亮夏夜',
		tag: '夜荷 · 游鱼',
		isDark: true,
		backgroundColors: ['#0b2030', '#23565c', '#091923'],
		tokens: {
			colorBrand: '#9ce4cd',
			colorBrandSecondary: '#ffb9b6',
			colorPrimary: '#f5f4e7',
			colorSecondary: '#b1ccca',
			colorBg: '#0b2030',
			colorBorder: 'rgba(165, 222, 207, 0.26)',
			colorCard: 'rgba(12, 41, 51, 0.84)',
			colorArticle: 'rgba(12, 33, 44, 0.97)'
		},
		preview: {
			bg: '#0b2030',
			card: '#10323d',
			border: '#507773',
			text: '#f5f4e7',
			muted: '#b1ccca',
			accent: '#9ce4cd',
			accent2: '#ffb9b6',
			style: 'lotus'
		}
	},
	{
		id: 'monochrome-grid',
		name: '素墨',
		subtitle: '纯粹冷灰阶与双层制图标尺画布 × 精装双框发丝线与四角定位点',
		tag: '灰度 · 精工线条',
		backgroundColors: ['#E8EAEF', '#F6F7F9', '#D6DAE2'],
		tokens: {
			colorBrand: '#181B20',
			colorBrandSecondary: '#525B6B',
			colorPrimary: '#14161A',
			colorSecondary: '#68707D',
			colorBg: '#E8EAEF',
			colorBorder: 'rgba(20, 22, 26, 0.22)',
			colorCard: '#F6F7F9',
			colorArticle: '#F8F9FB'
		},
		preview: {
			bg: '#E8EAEF',
			card: '#F6F7F9',
			border: 'rgba(20, 22, 26, 0.28)',
			text: '#14161A',
			muted: '#68707D',
			accent: '#181B20',
			accent2: '#525B6B',
			style: 'monochrome'
		}
	},
	{
		id: 'warm-winter',
		name: '暖冬',
		subtitle: '午后暖阳、雪坡和柿子树，可可棕与柿子橙',
		tag: '冬日 · 暖阳',
		backgroundColors: ['#f6e4cf', '#fdf8ef', '#bd4a20'],
		tokens: {
			colorBrand: '#bd4a20',
			colorBrandSecondary: '#a8703a',
			colorPrimary: '#33261d',
			colorSecondary: '#6b5646',
			colorBg: '#f8efe2',
			colorBorder: 'rgba(90, 59, 40, 0.18)',
			colorCard: 'rgba(255, 253, 248, 0.975)',
			colorArticle: 'rgba(255, 253, 249, 0.98)'
		},
		preview: {
			bg: '#f6e4cf',
			card: '#fffdf8',
			border: 'rgba(90, 59, 40, 0.24)',
			text: '#33261d',
			muted: '#6b5646',
			accent: '#bd4a20',
			accent2: '#a8703a',
			style: 'warm-winter'
		}
	}
]

export function getThemePreset(themeId?: string | null): ThemePreset {
	const id = themeId === 'cyber-nexus' ? 'lotus-moonlight' : themeId
	return THEME_PRESETS.find(t => t.id === id) ?? THEME_PRESETS[0]
}

export function applyThemeToDocument(themeId?: string | null) {
	if (typeof document === 'undefined') return
	const preset = getThemePreset(themeId)
	const root = document.documentElement
	root.dataset.theme = preset.id

	const { tokens } = preset
	root.style.setProperty('--color-brand', tokens.colorBrand)
	root.style.setProperty('--color-brand-secondary', tokens.colorBrandSecondary)
	root.style.setProperty('--color-primary', tokens.colorPrimary)
	root.style.setProperty('--color-secondary', tokens.colorSecondary)
	root.style.setProperty('--color-bg', tokens.colorBg)
	root.style.setProperty('--color-border', tokens.colorBorder)
	root.style.setProperty('--color-card', tokens.colorCard)
	root.style.setProperty('--color-article', tokens.colorArticle)
}
