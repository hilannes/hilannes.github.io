import '@fontsource/averia-gruesa-libre'
import '@/styles/globals.css'

import type { Metadata } from 'next'
import Layout from '@/layout'
import Head from '@/layout/head'
import { SITE_URL } from '@/consts'
import siteContent from '@/config/site-content.json'
import { getThemePreset } from '@/config/themes'

const { title, description } = siteContent.meta
const preset = getThemePreset(siteContent.themeId)
const { tokens } = preset

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: { default: title, template: `%s · ${title}` },
	description,
	openGraph: { title, description, locale: 'zh_CN', type: 'website' }
}

const htmlStyle = {
	cursor: 'url(/images/cursor.svg) 2 1, auto',
	'--color-brand': tokens.colorBrand,
	'--color-primary': tokens.colorPrimary,
	'--color-secondary': tokens.colorSecondary,
	'--color-brand-secondary': tokens.colorBrandSecondary,
	'--color-bg': tokens.colorBg,
	'--color-border': tokens.colorBorder,
	'--color-card': tokens.colorCard,
	'--color-article': tokens.colorArticle
} as React.CSSProperties

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang='zh-CN' data-theme={preset.id} suppressHydrationWarning style={htmlStyle}>
			<Head />
			<body>
				<script
					dangerouslySetInnerHTML={{
						__html: `if (/windows|win32/i.test(navigator.userAgent)) document.documentElement.classList.add('windows')`
					}}
				/>
				<Layout>{children}</Layout>
			</body>
		</html>
	)
}
