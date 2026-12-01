// English dictionary. It also defines the shape (Translations) that every other
// language must match, so a missing or extra key is a TypeScript error.
//
// Page copy for About, Manufacturing, Dealers, Quote, Contact, Home and the shared
// form wording is kept in src/data/*Content.ts (the English source) and reused here,
// so the text is written once.
import { aboutContent } from '../../data/aboutContent.ts'
import { company } from '../../data/company.ts'
import { contactContent } from '../../data/contactContent.ts'
import { dealerContent } from '../../data/dealerContent.ts'
import { formContent } from '../../data/formContent.ts'
import { homeContent } from '../../data/homeContent.ts'
import { manufacturingContent } from '../../data/manufacturingContent.ts'
import { quoteContent } from '../../data/quoteContent.ts'
import { indianStates } from '../../data/states.ts'
import type { StateName } from '../../data/states.ts'
import type { PhraseKey } from '../../types/forms.ts'
import type { ProductSlug, ProductText } from '../../types/product.ts'

const brandName = 'Shree Krishna Krashi Yantra'

export const en = {
  brandName,

  language: {
    groupLabel: 'Choose language',
    hindi: 'हिन्दी',
    english: 'English',
  },

  company: {
    tagline: company.tagline,
    location: company.location,
  },

  common: {
    skipToContent: 'Skip to main content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNavigation: 'Main navigation',
    footerNavigation: 'Footer navigation',
    productLinks: 'Product links',
    breadcrumb: 'Breadcrumb',
    viewDetails: 'View Details',
    buttons: {
      requestQuote: 'Request a Quote',
      exploreProducts: 'Explore Products',
      contactUs: 'Contact Us',
      messageOnWhatsApp: 'Message on WhatsApp',
      contactDetails: 'Contact details',
    },
  },

  nav: {
    header: {
      home: 'Home',
      products: 'Products',
      about: 'About',
      manufacturing: 'Manufacturing',
      dealers: 'Dealers',
      contact: 'Contact',
    },
    footer: {
      home: 'Home',
      productCatalogue: 'Product Catalogue',
      aboutUs: 'About Us',
      manufacturingQuality: 'Manufacturing & Quality',
      becomeDealer: 'Become a Dealer',
      requestQuote: 'Request a Quote',
      contactUs: 'Contact Us',
    },
  },

  footer: {
    explore: 'Explore',
    products: 'Products',
    contact: 'Contact',
    whatsappHelpline: 'WhatsApp / Helpline',
    email: 'Email',
    instagram: 'Instagram',
    manufacturingUnit: 'Manufacturing unit',
    logoAlt: (name: string) => `${name} logo`,
    rights: (year: number, name: string) => `© ${year} ${name}. All rights reserved.`,
  },

  meta: {
    home: {
      title: 'Shree Krishna Krashi Yantra | Agricultural Implements, Tirla, Dhar',
      description:
        'Shree Krishna Krashi Yantra manufactures agricultural implements in Tirla, District Dhar, Madhya Pradesh. Explore the Seed Drill, Cultivator and Duck Foot, and request a quotation.',
    },
    products: {
      title: 'Agricultural Implements | Shree Krishna Krashi Yantra',
      description:
        'Explore agricultural implements from Shree Krishna Krashi Yantra. View available product information and request a quotation.',
    },
    productTitle: (name: string) => `${name} | Shree Krishna Krashi Yantra`,
    productFallback: {
      title: 'Product Not Found | Shree Krishna Krashi Yantra',
      description: 'Explore agricultural implements from Shree Krishna Krashi Yantra.',
    },
    about: {
      title: 'About Us | Shree Krishna Krashi Yantra',
      description:
        'Shree Krishna Krashi Yantra is an agricultural machinery manufacturer in Tirla, District Dhar, Madhya Pradesh, growing from Shree Krishna Welding Workshop.',
    },
    manufacturing: {
      title: 'Manufacturing & Quality | Shree Krishna Krashi Yantra',
      description:
        'How Shree Krishna Krashi Yantra builds agricultural implements in Tirla, Dhar: fabrication experience, our approach, and construction details from our catalogue.',
    },
    dealers: {
      title: 'Become a Dealer | Shree Krishna Krashi Yantra',
      description:
        'Interested in dealing in agricultural implements from Shree Krishna Krashi Yantra, Tirla, Dhar? Send a dealer enquiry. Submitting does not guarantee a dealership.',
    },
    quote: {
      title: 'Request a Quote | Shree Krishna Krashi Yantra',
      description:
        'Request a quotation for agricultural implements from Shree Krishna Krashi Yantra, Tirla, Dhar. Choose a product and tell us your requirement.',
    },
    contact: {
      title: 'Contact Us | Shree Krishna Krashi Yantra',
      description:
        'Contact Shree Krishna Krashi Yantra, Tirla, District Dhar, Madhya Pradesh, by WhatsApp, phone, email or Instagram, or send a message.',
    },
    notFound: {
      title: 'Page Not Found | Shree Krishna Krashi Yantra',
      description: 'The page you are looking for does not exist.',
    },
  },

  home: homeContent,
  about: aboutContent,
  manufacturing: manufacturingContent,
  dealers: dealerContent,
  quote: quoteContent,
  contact: contactContent,

  productsPage: {
    eyebrow: 'Our Products',
    title: 'Implements built for the field',
    intro:
      'Prices depend on the model and your requirements. Open a product to see its details, then request a quotation.',
    note: 'Product information is provided as a guide. Please contact us to confirm the configuration suitable for your tractor and farming requirements.',
  },

  productDetail: {
    home: 'Home',
    products: 'Products',
    specsTitle: 'Available product information',
    pendingSummary: 'Product description and specifications will be added after confirmation.',
    pendingSpecs:
      'Detailed specifications and a product photograph are not yet available. Please contact us for current information.',
    photoPending: 'Product photograph to be supplied',
    priceNote: 'Pricing is quotation-based and depends on the model and your requirements.',
  },

  productCard: {
    photoPending: 'Photograph to be supplied',
    detailsPending: 'Product details to be added.',
  },

  // Text for each product. Numbers are NOT here: they come from data/products.ts.
  productItems: {
    'seed-drill': {
      name: 'Seed Drill',
      summary: null,
      imageAlt: 'Seed Drill',
    },
    cultivator: {
      name: 'Cultivator',
      tagline: '7 tynes, 2-in-1 convertible',
      summary:
        'Built as a 2-in-1 convertible system that changes between a standard cultivator and a duck foot implement.',
      imageAlt: 'Grey and orange seven-tyne cultivator frame with black tynes, photographed outdoors',
    },
    'duck-foot': {
      name: 'Duck Foot',
      summary:
        'Commonly used in row crops, horticultural farming and general field preparation, with a simple design and low maintenance requirements.',
      imageAlt: 'Blue-grey and yellow duck foot cultivator with flat triangular points, photographed outdoors',
    },
  } as Record<ProductSlug, ProductText>,

  // Specification lines, built from the numbers in data/products.ts.
  productSpecs: {
    tyneThickness: (mm: number) => `${mm} mm thick tynes`,
    tractorHp: (hp: number) => `Tractors ${hp} HP and above`,
    approxWeight: (kg: number) => `Approx. ${kg} kg`,
  },

  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist.',
    back: 'Back to Home',
  },

  forms: {
    ...formContent,
    select: 'Select',
    optional: '(optional)',
    errorPrefix: 'Error: ',
    clear: 'Clear form',
    fallbackContacts: {
      whatsapp: (phone: string) => `WhatsApp ${phone}`,
      call: (phone: string) => `Call ${phone}`,
      email: (email: string) => `Email ${email}`,
    },
    selectedProduct: { label: 'Selected product', viewDetails: 'View product details' },
    otherProduct: 'Other or not sure (describe in the message)',
    placeholders: { mobile: '98765 43210', quantity: 'For example 1' },
    fields: {
      fullName: 'Full name',
      yourName: 'Your name',
      mobile: 'Mobile number',
      email: 'Email',
      state: 'State',
      district: 'District',
      product: 'Product',
      quantity: 'Quantity',
      tractorHp: 'Tractor HP',
      message: 'Additional requirements or message',
      businessName: 'Business or shop name',
      city: 'City or town',
      businessDetails: 'Existing business details',
      dealerMessage: 'Message',
      yourMessage: 'Your message',
    },
    hints: {
      tractorHp: 'Helps us confirm the right configuration.',
      businessDetails: 'For example, what your business currently deals in.',
    },
    submit: {
      quote: 'Check my request',
      dealer: 'Check my enquiry',
      contact: 'Check my message',
    },
  },

  validation: {
    // Used in "Enter ___." / "Select ___."
    phrases: {
      fullName: 'your full name',
      yourName: 'your name',
      mobile: 'your mobile number',
      email: 'your email address',
      state: 'your state',
      district: 'your district',
      product: 'a product',
      quantity: 'the quantity',
      tractorHp: 'the tractor HP',
      businessName: 'your business or shop name',
      city: 'your city or town',
      message: 'your message',
      optionalMessage: 'a message',
      businessDetails: 'your business details',
    } satisfies Record<PhraseKey, string>,
    // Used at the start of a sentence: "___ must be at least 2 characters."
    subjects: {
      fullName: 'Your full name',
      yourName: 'Your name',
      mobile: 'Your mobile number',
      email: 'Email',
      state: 'Your state',
      district: 'Your district',
      product: 'The product',
      quantity: 'Quantity',
      tractorHp: 'Tractor HP',
      businessName: 'Your business or shop name',
      city: 'Your city or town',
      message: 'Your message',
      optionalMessage: 'Message',
      businessDetails: 'Existing business details',
    } satisfies Record<PhraseKey, string>,
    required: (phrase: string) => `Enter ${phrase}.`,
    select: (phrase: string) => `Select ${phrase}.`,
    tooShort: (subject: string, min: number) => `${subject} must be at least ${min} characters.`,
    tooLong: (subject: string, max: number) => `${subject} must be ${max} characters or fewer.`,
    mobile: 'Enter a valid 10-digit Indian mobile number, for example 98765 43210.',
    email: 'Enter a valid email address, for example name@example.com.',
    wholeNumber: (subject: string, min: number, max: number) =>
      `${subject} must be a whole number from ${min} to ${max}.`,
    invalidChoice: (phrase: string) => `Choose one of the listed options for ${phrase}.`,
  },

  // Display names for the State field. Option values stay in English.
  states: Object.fromEntries(indianStates.map((state) => [state, state])) as Record<StateName, string>,
}

export type Translations = typeof en
