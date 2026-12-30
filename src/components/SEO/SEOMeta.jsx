import { Helmet } from 'react-helmet-async'

import { SITE_URL, DEFAULT_IMAGE, fullTitle as withBrand } from '../../data/seo'

const SEOMeta = ({
  title,
  description,
  canonical,
  ogImage = DEFAULT_IMAGE,
  structuredData = null,
  noindex = false,
}) => {
  const fullTitle = title
    ? withBrand(title)
    : 'Hreedrak Bioscience Private Limited | Blood Collection Tube Manufacturer'

  const fullCanonical = `${SITE_URL}${canonical || '/'}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex
        ? <meta name="robots" content="noindex" />
        : <link rel="canonical" href={fullCanonical} />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Hreedrak Bioscience" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  )
}

export default SEOMeta
