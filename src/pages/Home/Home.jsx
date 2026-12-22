import About from '../../components/About/About'
import Contact from '../../components/Contact/Contact'
import Hero from '../../components/Hero/Hero'
import PageTransition from '../../components/PageTransition/PageTransition'
import './Home.css'

function Home() {
  return (
    <PageTransition className="home">
      <Hero />
      <About />
      <Contact />
    </PageTransition>
  )
}

export default Home
