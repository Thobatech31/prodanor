export default function VideoSection() {
  return (
    <section className="py-24 bg-black text-white overflow-hidden relative">
      <div className="absolute top-1/2 left-0 w-full h-px bg-white/5"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative group rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(230,0,0,0.15)] aspect-video bg-black">
              <iframe 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen 
                className="absolute inset-0 w-full h-full" 
                frameBorder="0" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                title="Prodanor Concepts Brand Story"
              ></iframe>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <span className="text-red-600 font-bold uppercase tracking-[0.2em] text-sm">Experience Quality</span>
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Seeing is <span className="text-red-600">Believing.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Step inside our creative laboratory and witness the precision behind every print. Our video showcase highlights our state-of-the-art facility, our meticulous process, and the passion we pour into every project.
            </p>
            <div className="flex items-center gap-4 py-4">
              <div className="flex -space-x-4">
                <div className="w-12 h-12 rounded-full border-2 border-black bg-gray-200"></div>
                <div className="w-12 h-12 rounded-full border-2 border-black bg-gray-300"></div>
                <div className="w-12 h-12 rounded-full border-2 border-black bg-gray-400"></div>
              </div>
              <p className="text-sm font-medium text-gray-400">
                <span className="text-white font-bold">1k+</span> Happy clients have watched this
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}