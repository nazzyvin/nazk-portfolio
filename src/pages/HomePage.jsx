import Reveal from '../components/ui/Reveal'
import Hero from '../components/home/Hero'
import SelectedWork from '../components/home/SelectedWork'
import Skills from '../components/home/Skills'
import AboutPreview from '../components/home/AboutPreview'
import ContactCta from '../components/home/ContactCta'

function HomePage() {
  return (
    <div className="flex flex-col gap-section">
      <Hero />
      <Reveal>
        <SelectedWork />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <AboutPreview />
      </Reveal>
      <Reveal>
        <ContactCta />
      </Reveal>
    </div>
  )
}

export default HomePage