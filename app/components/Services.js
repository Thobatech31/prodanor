export default function Services() {
  const services = [
    {
      title: "Branding & Identity",
      description: "Logo design, brand guidelines, and visual strategy to set you apart.",
      icon: "🎨",
      link: "/services#branding"
    },
    {
      title: "Printing Services",
      description: "High-quality offset and digital printing for all your business needs.",
      icon: "🖨️",
      link: "/services#printing"
    },
    {
      title: "Packaging Design",
      description: "Custom packaging that protects your product and enhances value.",
      icon: "📦",
      link: "/services#packaging"
    },
    {
      title: "Marketing Materials",
      description: "Flyers, banners, and promotional items that drive engagement.",
      icon: "📢",
      link: "/services#marketing"
    }
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-black text-white relative overflow-hidden" id="services">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#111] -skew-x-12 pointer-events-none hidden sm:block"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-16 lg:mb-20">
          <div className="max-w-2xl">
            <span className="text-red-600 font-bold uppercase tracking-[0.2em] text-xs sm:text-sm">What We Do</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 sm:mt-4">Crafting Your Identity</h2>
          </div>
          <div className="hidden md:block w-32 h-1 bg-white/10 mt-6 md:mt-0 relative overflow-hidden">
            <div className="absolute inset-0 bg-red-600 w-1/2"></div>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <div key={index} className="group bg-[#151515] p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-white/5 hover:border-red-600/50 transition-all duration-300 hover:-translate-y-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 rounded-lg flex items-center justify-center text-red-600 mb-4 sm:mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors text-xl sm:text-2xl">
                {service.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-red-600 transition-colors">{service.title}</h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">{service.description}</p>
              <a className="inline-flex items-center text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white hover:text-red-600 transition-colors" href={service.link}>
                Learn More <span className="ml-1">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}