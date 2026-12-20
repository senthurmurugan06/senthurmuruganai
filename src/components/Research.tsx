import { Brain, Blocks } from 'lucide-react'
import { research } from '../data/research'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Research() {
  return (
    <section id="research" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Research & Projects"
          title={
            <>
              Academic <span className="text-gradient">Work</span>
            </>
          }
        />

        {/* --------------------------- focus areas --------------------------- */}
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {research.map((area, index) => {
            const Icon = area.id === 'mri' ? Brain : Blocks
            return (
              <Reveal key={area.id} delay={index * 0.06}>
                <div className="glass glass-hover neon-edge group h-full rounded-2xl p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-neon/30 to-cyan/20 text-cyan ring-1 ring-white/10 transition-shadow duration-300 group-hover:shadow-[0_0_28px_-8px_rgba(0,217,255,0.9)]">
                    <Icon size={22} aria-hidden />
                  </span>
                  <p className="mt-5 font-mono text-xs uppercase tracking-wider text-cyan">{area.status}</p>
                  <h3 className="mt-2 font-display text-base font-bold text-ink">{area.title}</h3>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted">
                    {area.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
