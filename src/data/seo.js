// Shared SEO data: used by the React pages and by scripts/prerender.js (Node).
export const SITE_URL = 'https://hreedrak.com'
export const SITE_NAME = 'Hreedrak Bioscience'
export const DEFAULT_IMAGE = `${SITE_URL}/12577-comp-image.png`

export const pages = {
  '/': {
    title: 'Blood Collection Tube Manufacturer in India',
    heading: 'Blood Collection Tube Manufacturer in India',
    description: 'Hreedrak Bioscience is a CDSCO certified maker of vacuum and non-vacuum blood collection tubes in Surat, Gujarat. ISO 13485 certified. OEM available.',
  },
  '/about': {
    title: 'About Us: Blood Collection Tube Maker',
    heading: 'About Hreedrak Bioscience',
    description: 'Learn about Hreedrak Bioscience, a CDSCO certified blood collection tube manufacturer in Surat, Gujarat, with ISO 9001 and ISO 13485 certification.',
  },
  '/oem-services': {
    title: 'OEM Blood Collection Tube Manufacturing',
    heading: 'OEM & Private Label Services',
    description: 'OEM and private label blood collection tubes from Hreedrak Bioscience: custom branding, packaging and specifications, made in a CDSCO certified unit.',
  },
  '/contact': {
    title: 'Contact Our Blood Collection Tube Team',
    heading: 'Contact Us',
    description: 'Contact Hreedrak Bioscience for blood collection tube enquiries. Call +91 98251 56800 or email info@hreedrak.com. Based in Surat, Gujarat, India.',
  },
  '/catalogue': {
    title: 'Blood Collection Tube Catalogue',
    heading: 'Product Catalogue',
    description: 'Browse the Hreedrak Bioscience catalogue of vacuum, non-vacuum, single cap and micro pediatric blood collection tubes, plus disposable ESR pipettes.',
  },
  '/request-quote': {
    title: 'Request a Blood Collection Tube Quote',
    heading: 'Request a Quote',
    description: 'Request a quotation for blood collection tubes and ESR pipettes from Hreedrak Bioscience, Surat. We respond within 24 hours on business days.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    heading: 'Privacy Policy',
    description: 'How Hreedrak Bioscience collects and uses information on hreedrak.com, including enquiry forms, cookies, Google Analytics and how to ask for deletion.',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions',
    heading: 'Terms and Conditions',
    description: 'Terms for using hreedrak.com, the website of Hreedrak Bioscience: product information, enquiries and quotations, intellectual property and liability.',
  },
  '/products/vacuum-blood-collection-tubes': {
    title: 'Vacuum Blood Collection Tubes',
    heading: 'Vacuum Blood Collection Tubes',
    description: 'Vacuum blood collection tubes from Hreedrak Bioscience: clot activator, EDTA, fluoride, heparin, citrate and gel tubes, made in Surat, India.',
    category: 'vacuum-blood-collection-tubes',
  },
  '/products/non-vacuum-blood-collection-tubes': {
    title: 'Non-Vacuum Safety Cap Blood Tubes',
    heading: 'Non-Vacuum Safety Cap Blood Collection Tubes',
    description: 'Non-vacuum safety cap blood collection tubes from Hreedrak Bioscience: clot activator, EDTA, fluoride, heparin, citrate and gel tubes, made in Surat.',
    category: 'non-vacuum-blood-collection-tubes',
  },
  '/products/single-cap-blood-collection-tubes': {
    title: 'Single Cap Blood Collection Tubes',
    heading: 'Non-Vacuum Single Cap Blood Collection Tubes',
    description: 'Single cap non-vacuum blood collection tubes from Hreedrak Bioscience: clot activator, sodium fluoride, K2 EDTA, K3 EDTA and plain serum, from Surat.',
    category: 'single-cap-blood-collection-tubes',
  },
  '/products/micro-pediatric-tubes': {
    title: 'Micro Pediatric Blood Collection Tubes',
    heading: 'Micro / Pediatric Blood Collection Tubes',
    description: 'Micro and pediatric blood collection tubes from Hreedrak Bioscience for low-volume pediatric and neonatal samples. Made in Surat, Gujarat, India.',
    category: 'micro-pediatric-tubes',
  },
}

export const productPath = (p) => `/products/${p.categorySlug}/${p.slug}`
// Adds the brand, in its short form when the full one would push the title past 60 characters.
export const fullTitle = (title) =>
  `${title} | ${`${title} | ${SITE_NAME}`.length <= 60 ? SITE_NAME : 'Hreedrak'}`

export const productTitle = (p) => `${p.name} — ${p.categoryName}`

const SHORT_KIND = {
  'vacuum-blood-collection-tubes': 'Vacuum Blood Collection Tube',
  'non-vacuum-blood-collection-tubes': 'Non-Vacuum Safety Cap Tube',
  'single-cap-blood-collection-tubes': 'Single Cap Blood Collection Tube',
  'micro-pediatric-tubes': 'Micro Pediatric Blood Tube',
}
// Page title: names repeat across categories, so the category has to be part of it.
export const productMetaTitle = (p) =>
  SHORT_KIND[p.categorySlug] ? `${p.name} ${SHORT_KIND[p.categorySlug]}` : `${p.name} for Laboratories`
export const productImage = (p) => (p.image ? `${SITE_URL}${encodeURI(p.image)}` : DEFAULT_IMAGE)
export const productDescription = (p) => {
  const text = `${productMetaTitle(p)} from Hreedrak Bioscience. CDSCO certified, CE marked, made in an ISO 7 clean room in Surat, India.`
  return text.length < 140 ? `${text} Request a quote.` : text
}

export const productJsonLd = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: productTitle(p),
  image: productImage(p),
  description: p.description,
  brand: { '@type': 'Brand', name: SITE_NAME },
  offers: {
    '@type': 'Offer',
    url: `${SITE_URL}${productPath(p)}`,
    priceCurrency: 'INR',
    price: p.price.replace(/[₹\s]/g, '').split('–')[0],
    availability: 'https://schema.org/InStock',
    seller: { '@type': 'Organization', name: 'Hreedrak Bioscience Private Limited' },
  },
})

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Hreedrak Bioscience Private Limited',
  url: SITE_URL,
  logo: DEFAULT_IMAGE,
  email: 'info@hreedrak.com',
  telephone: '+91-98251-56800',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '166, First Floor, SITP-1, RJD Park, Ichchhapor',
    addressLocality: 'Surat',
    addressRegion: 'Gujarat',
    postalCode: '394510',
    addressCountry: 'IN',
  },
}
