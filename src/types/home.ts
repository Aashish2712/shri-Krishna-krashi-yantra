export interface Fact {
  label: string
  value: string
}

export interface HomeContent {
  hero: {
    headline: string
    supporting: string
    facts: Fact[]
    imageAlt: string
    primaryCta: string
    secondaryCta: string
  }
  products: { eyebrow: string; title: string; intro: string; viewAll: string }
  about: { eyebrow: string; title: string; paragraphs: string[]; moreCta: string }
  missionVision: {
    eyebrow: string
    title: string
    missionTitle: string
    visionTitle: string
    mission: string
    vision: string
    beliefsTitle: string
    beliefs: string[]
  }
  manufacturing: {
    eyebrow: string
    title: string
    paragraphs: string[]
    stepsTitle: string
    steps: string[]
    imageAlt: string
    cta: string
  }
  dealer: { title: string; text: string; cta: string; whatsappCta: string }
  quote: { title: string; text: string; cta: string; whatsappCta: string }
}
