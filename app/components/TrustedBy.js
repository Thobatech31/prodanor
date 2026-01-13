'use client'

export default function TrustedBy() {
  const icons = ["📦", "🎨", "⚡", "♾️", "🔗", "✨"]
  // Duplicate icons multiple times for seamless loop
  const allIcons = [...icons, ...icons, ...icons, ...icons]

  return (
    <section className="py-16 bg-gray-100 border-y border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-black uppercase tracking-[0.3em] text-gray-400">Trusted By Global Brands</span>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-8 md:gap-16 slider-track">
            {allIcons.map((icon, index) => (
              <div key={index} className="w-32 h-12 flex items-center justify-center bg-transparent border border-gray-300 rounded-lg text-3xl flex-shrink-0 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                {icon}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}