import { Link } from 'react-router'
import { profile } from '../../data/profile'

function AboutPreview() {
  return (
    <section
      aria-labelledby="about-preview-heading"
      className="grid gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <div className="lg:col-span-5">
        <h2
          id="about-preview-heading"
          className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl"
        >
          About
        </h2>
      </div>

      <div className="flex flex-col items-start gap-5 lg:col-span-7">
        <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
          {profile.about.intro}
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
         {profile.about.paragraphs[0]}
        </p>
        <Link
          to="/about"
          className="font-mono text-xs uppercase tracking-[0.18em] text-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          More about me
        </Link>
      </div>
    </section>
  )
}

export default AboutPreview