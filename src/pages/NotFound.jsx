import { Link } from 'react-router-dom'
import SEOMeta from '../components/SEO/SEOMeta'

const NotFound = () => (
  <main className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
    <SEOMeta title="Page Not Found" description="The page you are looking for does not exist." noindex />
    <p className="text-6xl font-black text-[#034DA2] mb-4">404</p>
    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#231F20] mb-3">Page not found</h1>
    <p className="text-gray-600 mb-8">The address may be mistyped, or the page may have moved.</p>
    <div className="flex flex-wrap justify-center gap-3">
      <Link to="/" className="bg-[#034DA2] hover:bg-[#023585] text-white font-semibold px-6 py-2.5 rounded transition-colors">
        Back to Home
      </Link>
      <Link to="/contact" className="border border-[#034DA2] text-[#034DA2] hover:bg-[#EEF3FA] font-semibold px-6 py-2.5 rounded transition-colors">
        Contact Us
      </Link>
    </div>
  </main>
)

export default NotFound
