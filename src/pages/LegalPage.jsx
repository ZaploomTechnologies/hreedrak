import SEOMeta from '../components/SEO/SEOMeta'
import { pages } from '../data/seo'
import { legal, LAST_UPDATED } from '../data/legal'

// Privacy Policy and Terms share this layout; the text lives in src/data/legal.js.
const LegalPage = ({ path }) => (
  <div className="bg-white">
    <SEOMeta {...pages[path]} canonical={path} />
    <div className="py-10 text-center px-4" style={{ background: 'linear-gradient(135deg, #034DA2 0%, #023585 55%, #231F20 100%)' }}>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{pages[path].heading}</h1>
    </div>
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-gray-700 leading-relaxed">
      <p className="text-sm text-gray-500 mb-8">Last updated: {LAST_UPDATED}</p>
      {legal[path].map(({ heading, text }) => (
        <section key={heading} className="mb-8">
          <h2 className="text-lg font-extrabold text-[#231F20] mb-2">{heading}</h2>
          {text.map((paragraph) => <p key={paragraph} className="mb-3">{paragraph}</p>)}
        </section>
      ))}
    </main>
  </div>
)

export default LegalPage
