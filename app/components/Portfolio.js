'use client'
import { useState } from 'react'

export default function Portfolio() {
  const [showAll, setShowAll] = useState(false)
  
  const allProjects = [
    {
      title: "Exhibition Banner",
      category: "Large Format",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=600&fit=crop"
    },
    {
      title: "Packaging Mockup",
      category: "Product Branding",
      image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=600&fit=crop"
    },
    {
      title: "Creative Concept",
      category: "Visual Identity",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=600&fit=crop"
    },
    {
      title: "Brand Identity Design",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=600&fit=crop"
    },
    {
      title: "Marketing Collateral",
      category: "Print Design",
      image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=400&h=600&fit=crop"
    },
    {
      title: "Product Photography",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=600&fit=crop"
    }
  ]

  const displayedProjects = showAll ? allProjects : allProjects.slice(0, 3)

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white" id="work">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-red-600 font-bold uppercase tracking-[0.2em] text-xs sm:text-sm">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Selected Works</h2>
          <p className="text-sm sm:text-base text-gray-500 mt-3 sm:mt-4 px-4">A glimpse into our creative journey and the brands we've helped elevate.</p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {displayedProjects.map((project, index) => (
            <div key={index} className={`group relative overflow-hidden rounded-xl bg-gray-100 aspect-[4/5] cursor-pointer ${index === 1 && !showAll ? 'md:-mt-8' : ''}`}>
              <img alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={project.image}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 p-6 sm:p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                <span className="text-red-600 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 block">{project.category}</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8 sm:mt-12">
          <button 
            onClick={() => setShowAll(!showAll)}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-black text-white font-bold rounded-lg hover:bg-red-600 transition-all duration-300 shadow-xl hover:shadow-2xl inline-flex items-center gap-2 text-sm sm:text-base"
          >
            {showAll ? (
              <>
                Show Less
                <span className="transform rotate-180 transition-transform">↓</span>
              </>
            ) : (
              <>
                Show More
                <span>↓</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  )
}