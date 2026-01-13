export default function About() {
  return (
    <section className="py-24 bg-gray-100" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-red-600 font-bold uppercase tracking-[0.2em] text-sm mb-2 block">About Us</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">We Are The Brand Boss.</h2>
            <p className="text-gray-600 text-lg mb-6">
              Prodanor Concepts is a leading printing and branding agency incorporated in Nigeria. We are keen to provide innovative and effective visual solutions that help businesses thrive.
            </p>
            <p className="text-gray-600 mb-8">
              Our mission is to be Nigeria's leading and outstanding design and printing agency by 2027, delivering exceptional solutions that make a lasting impact.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4 border-t border-gray-200">
              <div>
                <h4 className="text-4xl font-black text-black mb-1">2020</h4>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Established</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-black mb-1">100%</h4>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Client Satisfaction</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-red-600 transform rotate-3 rounded-2xl opacity-10"></div>
            <div className="relative bg-white p-8 rounded-2xl shadow-xl">
              <div className="grid grid-cols-2 gap-4">
                <img alt="Office" className="rounded-lg h-48 w-full object-cover" src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop"/>
                <img alt="Team" className="rounded-lg h-48 w-full object-cover mt-8" src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}