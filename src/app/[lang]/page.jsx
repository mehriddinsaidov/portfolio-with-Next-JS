import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import Contact from '../components/Contact'
import Projects from '../components/Projects'
import Header from '../components/Header'
import About from '../components/About'
import TechMarquee from '../components/TechMarquee'
import Effects from '../components/Effects'
import { getDictionary } from '@/i18n/dictionaries'

const Home = async ({ params }) => {
  const { lang } = await params
  const t = getDictionary(lang)

  return (
    <>
      <Effects />
      <Navbar t={t.nav} lang={lang} />
      <main className="noise relative">
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <Header t={t.header} location={t.contact.locationValue} />
        </section>

        <TechMarquee />

        <section id="about" className="relative py-28">
          <About t={t.about} location={t.contact.location} locationValue={t.contact.locationValue} />
        </section>

        <section id="projects" className="relative py-28 overflow-hidden">
          <div className="aurora w-[30rem] h-[30rem] bg-indigo-700/60 top-20 -left-60" aria-hidden="true" />
          <Projects t={t.projects} />
        </section>

        <section id="contact" className="relative py-28 overflow-hidden">
          <div className="aurora w-[28rem] h-[28rem] bg-fuchsia-700/50 bottom-0 -right-52 [animation-delay:-8s]" aria-hidden="true" />
          <Contact t={t.contact} lang={lang} />
        </section>
      </main>
      <Footer t={t.footer} nav={t.nav} />
    </>
  )
}

export default Home
