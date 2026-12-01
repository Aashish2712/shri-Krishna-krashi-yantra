import HeroSection from '../components/home/HeroSection.tsx'
import ProductShowcase from '../components/home/ProductShowcase.tsx'
import AboutSection from '../components/home/AboutSection.tsx'
import MissionVisionSection from '../components/home/MissionVisionSection.tsx'
import ManufacturingSection from '../components/home/ManufacturingSection.tsx'
import DealerCtaSection from '../components/home/DealerCtaSection.tsx'
import QuoteCtaSection from '../components/home/QuoteCtaSection.tsx'
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts'
import { useLanguage } from '../i18n/useLanguage.ts'

function HomePage() {
  const { t } = useLanguage()
  useDocumentMeta(t.meta.home.title, t.meta.home.description)

  return (
    <>
      <HeroSection />
      <ProductShowcase />
      <AboutSection />
      <MissionVisionSection />
      <ManufacturingSection />
      <DealerCtaSection />
      <QuoteCtaSection />
    </>
  )
}

export default HomePage
