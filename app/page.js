import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Portfolio from './components/Portfolio'
import VideoSection from './components/VideoSection'
import Team from './components/Team'
import TrustedBy from './components/TrustedBy'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function Home() {
  return (
    <div className="font-sans antialiased text-slate-800 bg-white selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Portfolio />
      <VideoSection />
      <Team />
      <TrustedBy />
      <CTA />
      <Footer />
    </div>
  )
}