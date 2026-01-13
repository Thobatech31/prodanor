export default function Team() {
  const teamMembers = [
    {
      name: "Samuel Adeleke",
      role: "Chief Creative Director",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop"
    },
    {
      name: "Tunde Bakare",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop"
    },
    {
      name: "Chioma Okoro",
      role: "Lead Brand Strategist",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop"
    },
    {
      name: "David Olatunji",
      role: "Senior Print Technician",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=400&fit=crop"
    }
  ]

  return (
    <section className="py-24 bg-white" id="team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <span className="text-red-600 font-bold uppercase tracking-[0.2em] text-sm">The Creative Minds</span>
            <h2 className="text-4xl font-bold text-black mt-2">Meet the Brand Bosses</h2>
          </div>
          <p className="text-gray-500 max-w-sm mt-4 md:mt-0">Our diverse team of designers and print specialists are dedicated to bringing your vision to life.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-4 grayscale hover:grayscale-0 transition-all duration-500">
                <img alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={member.image}/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h4 className="text-xl font-bold text-black group-hover:text-red-600 transition-colors">{member.name}</h4>
              <p className="text-sm text-gray-500 font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}