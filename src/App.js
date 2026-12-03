
import React, { useState, useEffect } from 'react'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import About from './pages/About'
import Solutions from './pages/Solutions'
import Industries from './pages/Industries'
import Technology from './pages/Technology'
import Contact from './pages/Contact'
import './App.css'

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const changePage = () => {
      setPath(window.location.pathname)
    }

    window.addEventListener('popstate', changePage)

    return () => {
      window.removeEventListener('popstate', changePage)
    }
  }, [])

  const goToPage = (newPath) => {
    window.history.pushState({}, '', newPath)
    setPath(newPath)
  }

  let page = <Home goToPage={goToPage} />

  if (path === '/about') {
    page = <About />
  } else if (path === '/solutions') {
    page = <Solutions />
  } else if (path === '/industries') {
    page = <Industries />
  } else if (path === '/technology') {
    page = <Technology />
  } else if (path === '/contact') {
    page = <Contact />
  }

  return (
    <>
      <NavBar goToPage={goToPage} />
      {page}
    </>
  )
}

export default App
