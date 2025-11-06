import React from 'react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import Contact from './components/Contact'
import Projects from './components/Projects'
import Header from './components/Header'
import About from './components/About'

const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="min-h-screen flex items-center justify-center pt-16">
          <Header />
        </section>

        <section id="about" className="py-20 bg-white">
          <About />
        </section>

        <section id="projects" className="py-20 bg-gray-50">
          <Projects />
        </section>

        <section id="contact" className="py-20 bg-white">
          <Contact />
        </section>
      </main>
      <Footer />
    </>
  )
}

export default Home