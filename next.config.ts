import type { NextConfig } from 'next'

// 纯静态站：构建产物在 out/，可以放到任何静态托管上
const nextConfig: NextConfig = {
	output: 'export',
	trailingSlash: true,
	devIndicators: false,
	reactStrictMode: false,
	reactCompiler: true,
	turbopack: {
		rules: {
			'*.svg': { loaders: ['@svgr/webpack'], as: '*.js' }
		}
	}
}

export default nextConfig
