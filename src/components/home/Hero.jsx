import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { profile } from '../../data/profile'

const underlinePath = {
  d: 'M 10 11 C 48 6, 92 14, 138 9 S 196 13, 210 8',
  fill: 'none',
  stroke: 'var(--color-amber)',
  strokeWidth: 3,
  strokeLinecap: 'round',
  vectorEffect: 'non-scaling-stroke',
}

function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="hero-heading"
      className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12"
    >
      <div className="flex flex-col items-start gap-5 lg:col-span-7">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {profile.title}
        </p>
        {reduceMotion ? (
          <h1
            id="hero-heading"
            className="max-w-2xl font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl xl:text-6xl"
          >
            {profile.hero.headline.beforeUnderline}
            <span className="relative inline-block whitespace-nowrap pb-[0.22em]">
              {profile.hero.headline.underline}
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 220 20"
                preserveAspectRatio="none"
                className="pointer-events-none absolute bottom-0 left-0 h-[0.2em] w-full overflow-visible"
              >
                <path {...underlinePath} />
              </svg>
            </span>{' '}
            <span className="block">{profile.hero.headline.secondLine}</span>
          </h1>
        ) : (
          <h1
            id="hero-heading"
            className="max-w-2xl font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl xl:text-6xl"
          >
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {profile.hero.headline.beforeUnderline}
              <span className="relative inline-block whitespace-nowrap pb-[0.22em]">
                {profile.hero.headline.underline}
                <motion.svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 220 20"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute bottom-0 left-0 h-[0.2em] w-full overflow-visible"
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0)' }}
                  transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
                >
                  <path {...underlinePath} />
                </motion.svg>
              </span>
            </motion.span>{' '}
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
            >
              {profile.hero.headline.secondLine}
            </motion.span>
          </h1>
        )}
        <p className="max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
          {profile.hero.intro}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            to="/work"
            className="inline-flex items-center justify-center rounded-control bg-accent px-5 py-3 text-sm font-medium text-background hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            EXPLORE MY WORK
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center justify-center rounded-control border border-border bg-surface px-5 py-3 text-sm font-medium text-primary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            MORE ABOUT ME
          </Link>
        </div>

        <p className="font-mono text-xs tracking-[0.12em] text-muted">
          {profile.hero.supportingLine}
        </p>
      </div>

      <div
        aria-hidden="true"
        className="relative min-h-64 overflow-hidden rounded-card border border-border bg-surface lg:col-span-5 lg:min-h-80"
      >
        {/* faint grid */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* restrained glow */}
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />

        {/* geometric reticle */}
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative grid h-40 w-40 place-items-center rounded-full border border-border">
            <div className="absolute inset-6 rounded-full border border-accent/30" />
            <div className="absolute h-px w-16 bg-border" />
            <div className="absolute h-16 w-px bg-border" />
            <div className="h-2 w-2 rounded-full bg-accent" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
