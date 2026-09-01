import { useLenis } from './lib/useLenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyBeeline from './components/WhyBeeline'
import Gallery from './components/Gallery'
import Process from './components/Process'
import CTA from './components/CTA'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

function App() {
  useLenis()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyBeeline />
        <Gallery />
        <Process />
        <CTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

export default App
