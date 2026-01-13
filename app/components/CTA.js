export default function CTA() {
  return (
    <section className="py-20 bg-red-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="absolute -right-20 -top-20 w-96 h-96 bg-black/10 rounded-full blur-3xl"></div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Ready to stand out?</h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
          Let's collaborate to bring your brand vision to life with premium quality printing and design.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-black hover:text-white transition-all shadow-xl hover:shadow-2xl" href="#contact">
            Start a Project
          </a>
          <a className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-red-600 transition-all flex items-center justify-center gap-2" href="https://wa.me/2347050624985">
            <span>💬</span> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  )
}