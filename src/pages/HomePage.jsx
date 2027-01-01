import Reveal from '../components/ui/Reveal'
import Hero from '../components/home/Hero'
import SelectedWork from '../components/home/SelectedWork'
import Skills from '../components/home/Skills'
import AboutPreview from '../components/home/AboutPreview'
import ContactSection from '../components/home/ContactSection'

function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Reveal className="mt-[calc(var(--spacing-section)_/_2)] border-t border-border pt-[calc(var(--spacing-section)_/_2)]">
        <SelectedWork />
      </Reveal>
      <Reveal className="mt-[calc(var(--spacing-section)_/_2)] border-t border-border pt-[calc(var(--spacing-section)_/_2)]">
        <Skills />
      </Reveal>
      <Reveal className="mt-[calc(var(--spacing-section)_/_2)] border-t border-border pt-[calc(var(--spacing-section)_/_2)]">
        <AboutPreview />
      </Reveal>
      <Reveal className="mt-[calc(var(--spacing-section)_/_2)] border-t border-border pt-[calc(var(--spacing-section)_/_2)]">
        <ContactSection />
      </Reveal>
    </div>
  )
}

export default HomePage