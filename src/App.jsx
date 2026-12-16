import About from './components/About/About'
// import Contact from './components/Contact/Contact'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
// import Projects from './components/Projects/Projects'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        {/* <Projects /> */}
        {/* <Contact /> */}
      </main>
    </div>
  )
}

export default App
