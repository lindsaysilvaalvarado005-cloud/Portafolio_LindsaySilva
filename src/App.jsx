import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import Experience from './pages/Experience/Experience'
import Home from './pages/Home/Home'
import NotFound from './pages/NotFound/NotFound'
import ProjectDetail from './pages/ProjectDetail/ProjectDetail'
import Projects from './pages/Projects/Projects'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experiencia" element={<Experience />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/proyectos/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
