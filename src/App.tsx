import useLenis from './hooks/useLenis'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ValueProp from './components/ValueProp'
import Services from './components/Services'
import Process from './components/Process'
import WhyKoda from './components/WhyKoda'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useLenis()

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main style={{ position: 'relative' }}>
        <Hero />
        <ValueProp />
        <Services />
        <Process />
        <WhyKoda />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
