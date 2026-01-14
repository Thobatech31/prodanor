import Navbar from '../components/Navbar'
import CTA from '../components/CTA'
import Footer from '../components/Footer'
import Link from 'next/link'

export default function ServicesPage() {
  return (
    <div className="font-sans antialiased text-slate-800 bg-white selection:bg-primary selection:text-white">
      <Navbar />
      
      {/* Header Section */}
      <header className="relative pt-32 pb-20 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-600 via-transparent to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="flex mb-8">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <Link href="/" className="text-sm font-medium text-gray-400 hover:text-white">Home</Link>
                </li>
                <li>
                  <div className="flex items-center">
                    <span className="text-gray-600 text-sm mx-2">›</span>
                    <span className="text-sm font-medium text-red-600">Services Overview</span>
                  </div>
                </li>
              </ol>
            </nav>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
              Detailed <span className="text-red-600">Services</span> <br/>Overview.
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 border-l-4 border-red-600 pl-6 leading-relaxed">
              Explore our comprehensive range of branding and printing solutions. From initial concept to final production, we deliver excellence at every step.
            </p>
          </div>
        </div>
      </header>

      <main className="py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* Branding & Identity Section */}
        <section id="branding" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-red-600/5 rounded-3xl group-hover:bg-red-600/10 transition-colors duration-500"></div>
              <img 
                alt="Branding & Identity Showcase" 
                className="relative rounded-2xl w-full h-[400px] sm:h-[500px] object-cover shadow-2xl" 
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop"
              />
              <div className="absolute bottom-6 left-6 bg-black/90 backdrop-blur-md p-4 sm:p-6 rounded-xl border border-white/10 text-white max-w-xs">
                <span className="text-red-600 font-black text-2xl sm:text-3xl block mb-1">01</span>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-gray-400">Visual Strategy</p>
              </div>
            </div>
            <div className="space-y-6">
              <span className="inline-block px-4 py-1 rounded-full bg-red-600/10 text-red-600 text-xs font-black uppercase tracking-widest">Core Service</span>
              <h2 className="text-3xl sm:text-4xl font-black text-black leading-tight">
                Branding & <span className="text-red-600">Identity</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                Your brand is more than just a logo; it's the soul of your business. We craft cohesive identities that communicate your values and resonate with your target audience.
              </p>
              <ul className="space-y-4 pt-4">
                <li className="flex items-start gap-3">
                  <span className="text-red-600 text-xl">✓</span>
                  <div>
                    <h4 className="font-bold text-black">Logo Design & Development</h4>
                    <p className="text-sm text-gray-500">Unique, memorable marks that embody your brand's essence.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 text-xl">✓</span>
                  <div>
                    <h4 className="font-bold text-black">Brand Style Guides</h4>
                    <p className="text-sm text-gray-500">Comprehensive rules for typography, color palettes, and imagery.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 text-xl">✓</span>
                  <div>
                    <h4 className="font-bold text-black">Typography & Visual Language</h4>
                    <p className="text-sm text-gray-500">Curating a distinct voice through expert font selection and layout.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Printing Services Section */}
        <section id="printing" className="bg-gray-100 py-16 sm:py-24 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="order-2 lg:order-1 space-y-6">
                <span className="inline-block px-4 py-1 rounded-full bg-black text-white text-xs font-black uppercase tracking-widest">High Precision</span>
                <h2 className="text-3xl sm:text-4xl font-black text-black leading-tight">
                  Premium <span className="text-red-600">Printing</span> Services
                </h2>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  We utilize state-of-the-art technology to ensure your print materials are of the highest quality. Our precision and attention to detail are unmatched in the industry.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 pt-4">
                  <div className="p-4 sm:p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                    <span className="text-red-600 text-3xl mb-4 block">🖨️</span>
                    <h4 className="font-bold mb-2">Offset Printing</h4>
                    <p className="text-xs text-gray-500">Perfect for high-volume orders with consistent color accuracy.</p>
                  </div>
                  <div className="p-4 sm:p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                    <span className="text-red-600 text-3xl mb-4 block">⚡</span>
                    <h4 className="font-bold mb-2">Digital Printing</h4>
                    <p className="text-xs text-gray-500">Fast turnaround for small to medium runs with sharp detail.</p>
                  </div>
                </div>
                <ul className="space-y-3 sm:space-y-4 pt-4">
                  <li className="flex items-center gap-3 text-gray-700 font-medium text-sm sm:text-base">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span> Large Format Printing
                  </li>
                  <li className="flex items-center gap-3 text-gray-700 font-medium text-sm sm:text-base">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span> Corporate Stationery
                  </li>
                  <li className="flex items-center gap-3 text-gray-700 font-medium text-sm sm:text-base">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span> Custom Special Finishes (Foil, Spot UV)
                  </li>
                </ul>
              </div>
              <div className="order-1 lg:order-2 relative">
                <div className="aspect-square overflow-hidden rounded-3xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)]">
                  <img 
                    alt="Printing Production" 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&h=800&fit=crop"
                  />
                </div>
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-red-600/10 rounded-full -z-10 animate-pulse"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Packaging Design Section */}
        <section id="packaging" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative grid grid-cols-2 gap-4">
              <img 
                alt="Packaging Design 1" 
                className="rounded-2xl h-64 sm:h-80 w-full object-cover shadow-xl" 
                src="https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=600&fit=crop"
              />
              <img 
                alt="Packaging Design 2" 
                className="rounded-2xl h-64 sm:h-80 w-full object-cover shadow-xl mt-8 sm:mt-12" 
                src="https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=600&fit=crop"
              />
            </div>
            <div className="space-y-6">
              <span className="inline-block px-4 py-1 rounded-full bg-red-600/10 text-red-600 text-xs font-black uppercase tracking-widest">Innovation</span>
              <h2 className="text-3xl sm:text-4xl font-black text-black leading-tight">
                Packaging <span className="text-red-600">Design</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                Great packaging tells a story. We design packaging that not only protects your product but also creates an unboxing experience that builds customer loyalty.
              </p>
              <div className="space-y-6 sm:space-y-8 pt-6">
                <div className="flex gap-4 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-black text-white rounded-full flex items-center justify-center font-bold">A</div>
                  <div>
                    <h4 className="font-bold text-black mb-1">Structural Design</h4>
                    <p className="text-sm text-gray-500">Ensuring durability and functionality for secure transport.</p>
                  </div>
                </div>
                <div className="flex gap-4 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-black text-white rounded-full flex items-center justify-center font-bold">B</div>
                  <div>
                    <h4 className="font-bold text-black mb-1">Shelf Presence</h4>
                    <p className="text-sm text-gray-500">Strategic visual elements that make your product pop in retail environments.</p>
                  </div>
                </div>
                <div className="flex gap-4 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-black text-white rounded-full flex items-center justify-center font-bold">C</div>
                  <div>
                    <h4 className="font-bold text-black mb-1">Sustainable Solutions</h4>
                    <p className="text-sm text-gray-500">Eco-friendly material sourcing and minimalist design approaches.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Marketing Materials Section */}
        <section id="marketing" className="bg-black py-16 sm:py-24 relative overflow-hidden scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12 sm:mb-16">
              <span className="text-red-600 font-bold uppercase tracking-[0.2em] text-xs sm:text-sm">Grow Your Reach</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
                Marketing <span className="text-red-600">Materials</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="group bg-white/5 border border-white/10 p-6 sm:p-10 rounded-2xl hover:bg-white/10 transition-all">
                <span className="text-red-600 text-4xl sm:text-5xl mb-4 sm:mb-6 block">📢</span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Promotion</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 sm:mb-6">
                  Flyers, brochures, and catalogs that clearly communicate your value proposition.
                </p>
                <ul className="text-xs text-gray-500 space-y-2 uppercase tracking-widest font-bold">
                  <li>• Event Flyers</li>
                  <li>• Trifold Brochures</li>
                  <li>• Direct Mailers</li>
                </ul>
              </div>
              <div className="group bg-white/5 border border-white/10 p-6 sm:p-10 rounded-2xl hover:bg-white/10 transition-all">
                <span className="text-red-600 text-4xl sm:text-5xl mb-4 sm:mb-6 block">🏪</span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Exhibition</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 sm:mb-6">
                  Large scale banners, pull-ups, and booth designs for maximum impact at trade shows.
                </p>
                <ul className="text-xs text-gray-500 space-y-2 uppercase tracking-widest font-bold">
                  <li>• X-Banners</li>
                  <li>• Pop-up Stands</li>
                  <li>• Wall Murals</li>
                </ul>
              </div>
              <div className="group bg-white/5 border border-white/10 p-6 sm:p-10 rounded-2xl hover:bg-white/10 transition-all sm:col-span-2 md:col-span-1">
                <span className="text-red-600 text-4xl sm:text-5xl mb-4 sm:mb-6 block">🎁</span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Merchandise</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 sm:mb-6">
                  Customized corporate gifts and apparel that keep your brand in mind.
                </p>
                <ul className="text-xs text-gray-500 space-y-2 uppercase tracking-widest font-bold">
                  <li>• Branded Tees</li>
                  <li>• Custom Mugs</li>
                  <li>• Stationery Kits</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-red-600/20 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-red-600/10 blur-[100px] rounded-full"></div>
        </section>
      </main>

      <CTA />
      <Footer />
    </div>
  )
}
