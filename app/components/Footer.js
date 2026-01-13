export default function Footer() {
  return (
    <footer className="bg-[#050505] text-white pt-16 sm:pt-20 pb-10 border-t border-white/5" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 mb-12 sm:mb-16">
          {/* Logo Section */}
          <div className="col-span-2 lg:col-span-1 space-y-6 mb-6 lg:mb-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-black text-xl">P</div>
              <span className="font-bold text-xl tracking-tight">PRODANOR</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Elevate your brand, ignite your prints. Your trusted partner for innovative visual solutions.
            </p>
            <div className="flex gap-4">
              <a className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 transition-colors" href="#">
                🌐
              </a>
              <a className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 transition-colors" href="#">
                📷
              </a>
            </div>
          </div>

          {/* Company Section */}
          <div>
            <h4 className="font-bold text-white mb-4 sm:mb-6 text-sm sm:text-base">Company</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-400">
              <li><a className="hover:text-red-600 transition-colors" href="#about">About Us</a></li>
              <li><a className="hover:text-red-600 transition-colors" href="#services">Our Services</a></li>
              <li><a className="hover:text-red-600 transition-colors" href="#work">Portfolio</a></li>
              <li><a className="hover:text-red-600 transition-colors" href="#team">Our Team</a></li>
            </ul>
          </div>

          {/* Contact Us Section */}
          <div>
            <h4 className="font-bold text-white mb-4 sm:mb-6 text-sm sm:text-base">Contact Us</h4>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <span className="text-red-600 mt-1 text-base sm:text-lg">📍</span>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-white mb-1">Head Office</p>
                  <p className="text-xs sm:text-sm text-gray-400">13 Poopola Banjoko Soluyi, Gbagada Lagos Nigeria.</p>
                </div>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <span className="text-red-600 mt-1 text-base sm:text-lg">✉️</span>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-white mb-1">Email</p>
                  <p className="text-xs sm:text-sm text-gray-400">prodanorc@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <span className="text-red-600 mt-1 text-base sm:text-lg">📞</span>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-white mb-1">Call</p>
                  <p className="text-xs sm:text-sm text-gray-400">08168659469</p>
                </div>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <span className="text-red-600 mt-1 text-base sm:text-lg">💬</span>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-white mb-1">WhatsApp</p>
                  <p className="text-xs sm:text-sm text-gray-400">07050624985, 09096877115</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2023 Prodanor Concepts. All rights reserved.</p>
          <p>Designed with precision.</p>
        </div>
      </div>
    </footer>
  )
}