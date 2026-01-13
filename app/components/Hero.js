export default function Hero() {
  return (
    <header className="relative pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      <div className="absolute top-0 right-0 w-[60%] sm:w-[40%] h-full bg-gray-100 -skew-x-12 translate-x-20 sm:translate-x-32 z-0"></div>
      <div className="absolute bottom-10 left-10 w-48 h-48 sm:w-64 sm:h-64 bg-red-600/5 rounded-full blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 rounded-full bg-black text-white text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-2 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              Premium Printing & Branding
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-black leading-[1.05] tracking-tight">
              We build <br/>
              <span className="relative inline-block text-red-600">
                Brands
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-black opacity-10" preserveAspectRatio="none" viewBox="0 0 100 10">
                  <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="8"></path>
                </svg>
              </span> that <br/>Stand Out.
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-500 max-w-lg leading-relaxed border-l-4 border-red-600 pl-4 sm:pl-6">
              From innovative printing solutions to compelling brand identities, we are <span className="text-black font-semibold">The Brand Boss</span>. We turn your vision into tangible success.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <a className="px-6 sm:px-8 py-3 sm:py-4 bg-black text-white font-bold rounded-lg hover:bg-red-600 transition-all duration-300 shadow-xl hover:shadow-2xl flex justify-center items-center gap-2 group text-sm sm:text-base" href="#services">
                Explore Services
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a className="px-6 sm:px-8 py-3 sm:py-4 bg-white border-2 border-gray-200 text-black font-bold rounded-lg hover:border-black hover:bg-gray-50 transition-all flex justify-center items-center gap-2 text-sm sm:text-base" href="#work">
                View Portfolio
              </a>
            </div>
          </div>
          <div className="relative mt-8 lg:mt-0">
            <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4 mt-8 sm:mt-12">
                <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl h-48 sm:h-64 group">
                  <img alt="Business Cards" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=300&fit=crop"/>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                </div>
                <div className="bg-black p-4 sm:p-6 rounded-xl sm:rounded-2xl text-white shadow-xl">
                  <span className="block text-3xl sm:text-4xl font-black text-red-600 mb-1">5K+</span>
                  <span className="text-xs sm:text-sm text-gray-400 font-medium">Projects Delivered</span>
                </div>
              </div>
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-red-600 p-4 sm:p-6 rounded-xl sm:rounded-2xl text-white shadow-xl h-32 sm:h-40 flex flex-col justify-end relative overflow-hidden">
                  <span className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white/20 text-4xl sm:text-6xl">🖨️</span>
                  <span className="block text-lg sm:text-2xl font-bold leading-tight">High Quality<br/>Printing</span>
                </div>
                <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl h-56 sm:h-80 group">
                  <img alt="Branding" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=500&fit=crop"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-white">
                    <p className="font-bold text-xs sm:text-sm">Vibrant Colors</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-48 h-48 sm:w-72 sm:h-72 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 sm:w-72 sm:h-72 bg-red-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 -z-10"></div>
          </div>
        </div>
      </div>
    </header>
  )
}