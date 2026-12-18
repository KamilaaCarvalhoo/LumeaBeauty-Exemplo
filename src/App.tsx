23
import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import ColorLab from './components/ColorLab'
import About from './components/about'
import Team from './components/Team'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Intro from './components/Intro'
import Footer from './components/Footer'

export default function App() {
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    document.documentElement.style.overflow = showIntro ? 'hidden' : ''
    document.body.style.overflow = showIntro ? 'hidden' : ''

    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [showIntro])

  return (
    <>
      {showIntro ? (
        <Intro onEnter={() => setShowIntro(false)} />
      ) : (
        <>
          <Header />

          <main>
            <Hero />
            <Services />
            <About />
            <ColorLab />
            <Gallery />
            <Team />
            <Contact />
            <Footer />
          </main>
        </>
      )}
    </>
  )
}
