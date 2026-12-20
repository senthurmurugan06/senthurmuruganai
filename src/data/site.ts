/**
 * Central site configuration.
 *
 * Everything personal / editable lives here so the site can be re-branded or
 * re-pointed without touching a single component.
 */

export interface NavLink {
  id: string
  label: string
}

// Only browser-visible identifiers belong here. Keep the recipient in EmailJS.
const emailjsOverrides = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim(),
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim(),
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim(),
}

// Never mix a partial override with another account's production settings.
const useProductionDefaults =
  import.meta.env.PROD && Object.values(emailjsOverrides).every(value => value === undefined)

export const siteConfig = {
  /** Display name used in the navbar, hero and footer brand. */
  name: 'Senthur Murugan',
  /**
   * Real full name — used in the About copy, footer copyright, resume,
   * JSON-LD structured data and SEO.
   */
  fullName: 'Senthur Murugan T',
  /** Hero headline after "Hello, I'm". */
  headline: 'Senthur Murugan',
  /** Professional tagline. */
  tagline: 'Turning Ideas into Intelligent Solutions',
  /** Hero eyebrow / specialization strip. */
  specialization: 'CSE • AI & MACHINE LEARNING • DEVELOPER',
  /** Short role line under the headline. */
  roles: ['Computer Science & Engineering', 'AI & Machine Learning', 'Software Developer'],
  /** Physical location shown in the contact section. */
  location: 'Chennai, Tamil Nadu, India',

  profile:
    'I’m pursuing an M.E. in Computer Science and Engineering. My undergraduate work focused on building software with Ethereum. Today I’m studying how deep learning can help identify tumour boundaries in brain MRI scans.',

  /** Education history — institution names and dates were not supplied, so
   *  only the verified degrees and CGPAs are shown. */
  education: [
    {
      degree: 'M.E. — Computer Science & Engineering',
      result: 'CGPA 9.09 / 10',
      note: 'Through Semester II',
      project: 'Research proposal · Brain tumour segmentation in MRI scans',
    },
    {
      degree: 'B.E. — Computer Science & Engineering',
      result: 'CGPA 8.59 / 10',
      note: 'Completed',
      project: 'B.E. project · NFT Auction Platform on the Ethereum blockchain',
    },
  ],

  /** Supporting libraries and tools (beyond the eight featured skill cards). */
  tools: ['NumPy', 'pandas', 'Git', 'Linux', 'Jupyter', 'TypeScript'],

  /** M.E. coursework areas (results/certificates not claimed). */
  coursework: [
    'Deep Learning for Computer Vision',
    'Human-Centered AI',
    'Advanced Software Testing & Quality Assurance',
    'Green Computing',
  ],

  /** Resume file served from public/. Must exist for the download button. */
  resume: {
    url: '/resume/Senthur-Murugan-Resume.pdf',
    filename: 'Senthur-Murugan-Resume.pdf',
  },

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'research', label: 'Research' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavLink[],

  emailjs: useProductionDefaults
    ? {
        serviceId: 'service_s5jlepp',
        templateId: 'template_941s6ck',
        publicKey: 'wrPpH0gbXLIABC_K0',
      }
    : {
        serviceId: emailjsOverrides.serviceId ?? '',
        templateId: emailjsOverrides.templateId ?? '',
        publicKey: emailjsOverrides.publicKey ?? '',
      },

  /** Social proof / SEO defaults. */
  seo: {
    title: 'Senthur Murugan — Turning Ideas into Intelligent Solutions',
    description:
      'Senthur Murugan T — Computer Science & Engineering (M.E.) · AI & Machine Learning · Developer. Explore my projects, skills and research in intelligent solutions from Chennai, India.',
  },
} as const

/** Stable id list used by the scroll-spy navigation hook. */
export const navIds: string[] = siteConfig.nav.map((item) => item.id)

/** True when EmailJS has been configured with all three identifiers. */
export const isEmailJsConfigured = Boolean(
  siteConfig.emailjs.serviceId && siteConfig.emailjs.templateId && siteConfig.emailjs.publicKey,
)
