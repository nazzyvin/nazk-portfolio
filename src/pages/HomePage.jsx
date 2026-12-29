import Hero from '../components/home/Hero'
import SelectedWork from '../components/home/SelectedWork'
import Capabilities from '../components/home/Capabilities'
import AboutPreview from '../components/home/AboutPreview'
import ContactCta from '../components/home/ContactCta'

function HomePage() {
  return (
    <div className="flex flex-col gap-section">
      <Hero />
      <SelectedWork />
      <Capabilities />
      <AboutPreview />
      <ContactCta />
    </div>
  )
}

export default HomePage