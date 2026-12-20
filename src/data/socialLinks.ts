import type { BrandId } from './brandIcons'

export interface SocialLink {
  id: BrandId | string
  label: string
  /** `null` until you add the real profile — the UI marks it as pending. */
  url: string | null
  /** Key into `brandPaths` for the official brand glyph. */
  brand: BrandId
}

/**
 * Social profiles shown in the contact section and footer.
 *
 * Set each `url` to your real profile. Leaving it `null` keeps the site honest:
 * the button renders as "not configured yet" instead of linking somewhere fake.
 */
export const socialLinks: SocialLink[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/senthurmurugan06', brand: 'github' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/senthur-murugan-t-302068230/', brand: 'linkedin' },
  { id: 'youtube', label: 'YouTube', url: null, brand: 'youtube' },
]
