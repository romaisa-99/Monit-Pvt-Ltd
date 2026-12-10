
import React, { useState, useEffect } from 'react'

import NavBar from './components/NavBar'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Solutions from './pages/Solutions'
import SolutionDetails from './pages/SolutionDetails'
import Industries from './pages/Industries'
import Technology from './pages/Technology'
import Contact from './pages/Contact'

import './App.css'

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  useEffect(() => {
    const handleBack = () => {
      setCurrentPath(window.location.pathname)
    }

    window.addEventListener('popstate', handleBack)

    return () => {
      window.removeEventListener('popstate', handleBack)
    }
  }, [])

  const goToPage = (path) => {
    window.history.pushState({}, '', path)
    setCurrentPath(path)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPage = () => {
    if (currentPath === '/') {
      return <Home goToPage={goToPage} />
    }

    if (currentPath === '/about') {
      return <About goToPage={goToPage} />
    }

    if (currentPath === '/solutions') {
      return <Solutions goToPage={goToPage} />
    }

    if (currentPath.startsWith('/solution/')) {
      const solutionKey = currentPath.split('/')[2]
      return (
        <SolutionDetails
          solutionKey={solutionKey}
          goToPage={goToPage}
        />
      )
    }

    if (currentPath === '/industries') {
      return <Industries goToPage={goToPage} />
    }

    if (currentPath === '/technology') {
      return <Technology goToPage={goToPage} />
    }

    if (currentPath === '/contact') {
      return <Contact goToPage={goToPage} />
    }

    return <Home goToPage={goToPage} />
  }

  return (
    <>
      <NavBar goToPage={goToPage} currentPath={currentPath} />

      <main>
        {renderPage()}
      </main>

      <Footer goToPage={goToPage} />
    </>
  )
}

export default App
