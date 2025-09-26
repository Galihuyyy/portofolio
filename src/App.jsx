import React, { useState, useEffect, useRef } from 'react'
import { LandingPage } from './pages/LandingPage'
import AboutMe from './pages/AboutMe/AboutMe'
import StackV2 from './pages/Stack/StackV2'
import ProjectV2 from './pages/Project/ProjectV2'
import Navbar from './components/fragments/Navbar'

import AOS from 'aos'
import 'aos/dist/aos.css'
import Footer from './components/fragments/Footer'

AOS.init()

const App = () => {
  const [page, setPage] = useState("home")
  const [navbarCollapse, setNavbarCollapse] = useState(false)

  // bikin ref untuk tiap section
  const homeRef = useRef(null)
  const aboutRef = useRef(null)
  const stackRef = useRef(null)
  const projectRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { name: "home", ref: homeRef },
        { name: "about", ref: aboutRef },
        { name: "stack", ref: stackRef },
        { name: "project", ref: projectRef }
      ]

      const scrollPos = window.scrollY + window.innerHeight / 2

      for (let section of sections) {
        const el = section.ref.current
        if (el) {
          const top = el.offsetTop
          const bottom = top + el.offsetHeight
          if (scrollPos >= top && scrollPos < bottom) {
            setPage(section.name)
            break
          }
        }
      }

      // contoh: collapse navbar kalau scroll > 300
      if (window.scrollY >= 300) {
        setNavbarCollapse(true)
      } else {
        setNavbarCollapse(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className='w-full h-auto bg-zinc-900'>
      <Navbar page={page} collapse={navbarCollapse} />

      <div ref={homeRef}>
        <LandingPage />
      </div>

      <div ref={aboutRef}>
        <AboutMe />
        <StackV2 />
      </div>

      <div ref={projectRef}>
        <ProjectV2 />
      </div>

      <Footer/>
    </div>
  )
}

export default App
