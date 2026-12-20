import { lazy, Suspense, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Download, Asterisk, Rotate3d, ChevronLeft, ChevronRight } from 'lucide-react'
import { GlowButton } from './GlowButton'
import { siteConfig } from '../data/site'

const DeveloperScene = lazy(() =>
  import('./DeveloperScene').then(module => ({ default: module.DeveloperScene })),
)

const disciplines = ['Machine Learning', 'Software Development', 'Medical Imaging', 'Blockchain']

export function Hero() {
  const [developer, setDeveloper] = useState(true)
  const [angle, setAngle] = useState(0)
  const [first, last] = siteConfig.headline.split(' ')

  return (
    <section id="home" className="intro">
      <div className="intro-grid">
        <div className="intro-copy">
          <p className="availability"><span /> Available for freelance work</p>
          <h1>{first} <em>{last}</em></h1>
          <p className="bio">
            I’m a software developer and M.E. student in Chennai.
            I build web tools and study how AI can help interpret medical images.
          </p>
          <div className="intro-actions">
            <GlowButton href="#projects" icon={ArrowUpRight}>View projects</GlowButton>
            <a href={siteConfig.resume.url} download={siteConfig.resume.filename}>
              Résumé <Download size={16} aria-hidden />
            </a>
          </div>
        </div>
        <div className="artwork">
          <div className="art-canvas" aria-hidden="true">
            <Suspense fallback={<div className="halo" />}>
              <DeveloperScene developer={developer} angle={angle} />
            </Suspense>
          </div>
          <div className="scene-switch" role="group" aria-label="3D scene controls">
            <button type="button" aria-label="Rotate left" onClick={() => setAngle(a => a - Math.PI / 4)}>
              <ChevronLeft size={18} aria-hidden />
            </button>
            <button type="button" onClick={() => {
              setDeveloper(!developer)
              setAngle(0)
            }}>
              <Rotate3d size={18} aria-hidden />
              {developer ? 'Show sculpture' : 'Show developer'}
            </button>
            <button type="button" aria-label="Rotate right" onClick={() => setAngle(a => a + Math.PI / 4)}>
              <ChevronRight size={18} aria-hidden />
            </button>
          </div>
        </div>
      </div>
      <div className="discipline-strip">
        <a href="#about" aria-label="Scroll to About"><ArrowDownRight size={24} /></a>
        {disciplines.map(label => (
          <span key={label}><Asterisk aria-hidden size={24} />{label}</span>
        ))}
      </div>
    </section>
  )
}
