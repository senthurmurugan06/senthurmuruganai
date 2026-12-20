export interface Project {
  id: string
  title: string
  /** One-line architecture / method summary. */
  subtitle: string
  /** Factual description — never invent metrics or results. */
  description: string
  tags: string[]
  image: string
  imageAlt: string
  /** Small monospace badge shown on the visual (e.g. "MRI · segmentation overlay"). */
  imageBadge: string
  /** Live demo URL. `null` until you supply one (button explains itself). */
  url: string | null
  /** Repository URL. `null` until you supply one. */
  repo: string | null
  category: string
  featured?: boolean
}

/**
 * Featured project showcase.
 * The component is fully data-driven — append another object here and the
 * carousel navigation activates automatically.
 *
 * `url` and `repo` are intentionally `null`: add the real links when they are
 * available. Never commit fabricated URLs, metrics or publication claims.
 */
export const projects: Project[] = [
  {
    id: 'brain-tumor-segmentation',
    title: 'Brain Tumor Segmentation',
    subtitle: 'Hybrid nnU-Net + Contextual Transformer',
    description:
      'My M.E. proposal pairs nnU-Net with a contextual transformer to identify tumour regions in brain MRI scans. I plan to compare the combined model with nnU-Net alone using Dice, IoU, precision and recall.',
    tags: ['AI/ML', 'Deep Learning', 'Medical Imaging'],
    image: '/images/projects/brain-tumor-segmentation.jpg',
    imageAlt:
      'Axial MRI brain scan with a highlighted tumour region illustrating the segmentation task',
    imageBadge: 'MRI · segmentation overlay',
    url: null,
    repo: null,
    category: 'Research Project',
    featured: true,
  },
  {
    id: 'pdfworld',
    title: 'PDFWorld',
    subtitle: 'Browser-Based PDF Processing Platform',
    description:
      'An integrated browser-based PDF toolkit covering document conversion, editing, organisation, protection, OCR-related workflows and AI-assisted document features. The architecture combines document and complexity analysis with intelligent engine selection, a LibreOffice headless conversion worker, PDF quality validation, worker-pool management and benchmarking. A project-reported benchmark run passed 34 of 34 test documents with an average conversion time of ~5.1 s on that test set (project-reported figures, not independently audited).',
    tags: ['Web Development', 'PDF Tooling', 'System Design'],
    image: '/images/projects/pdfworld.jpg',
    imageAlt:
      'Diagram of the PDFWorld conversion pipeline showing analysis, engine selection and validation stages',
    imageBadge: 'pipeline · conversion worker',
    url: null,
    repo: null,
    category: 'Software Project',
  },
  {
    id: 'nft-auction',
    title: 'NFT Auction Platform',
    subtitle: 'Ethereum blockchain',
    description:
      'For my B.E. in Computer Science and Engineering, I built a platform for auctioning non-fungible tokens (NFTs) on Ethereum. The project gave me a practical way to explore how bidding and digital ownership work together on a blockchain.',
    tags: ['Ethereum', 'Blockchain', 'NFTs'],
    image: '/images/projects/ethereum.svg',
    imageAlt: 'Faceted Ethereum symbol above glowing rings and connected nodes',
    imageBadge: 'Ethereum · NFT auctions',
    url: null,
    repo: null,
    category: 'B.E. Project',
  },
]

/** The single project currently surfaced as the featured showcase. */
export const featuredProject = projects.find((project) => project.featured) ?? projects[0]
