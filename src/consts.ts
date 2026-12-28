export const INIT_DELAY = 0.3
export const ANIMATION_DELAY = 0.1
export const CARD_SPACING = 36

/** 上线后的网址，写进站点地图和 RSS；部署时用环境变量设置 */
export const SITE_URL = (process.env.SITE_URL || 'http://localhost:2025').replace(/\/$/, '')
