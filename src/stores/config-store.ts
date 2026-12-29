import { create } from 'zustand'
import siteContent from '@/config/site-content.json'
import { DEFAULT_THEME_ID, getThemePreset, type ThemeId } from '@/config/themes'

export type SiteContent = Omit<typeof siteContent, 'themeId'> & { themeId?: ThemeId }

export const AVATAR_URL = '/images/avatar.webp'

export function getActiveThemeId(content?: Partial<SiteContent>): ThemeId {
	return getThemePreset(content?.themeId ?? DEFAULT_THEME_ID).id
}

export const useConfigStore = create<{ siteContent: SiteContent }>(() => ({
	siteContent: siteContent as SiteContent
}))
