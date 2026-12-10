
import React, { useState } from 'react'

function NavBar({ goToPage, currentPath }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'Industries', path: '/industries' },
    { name: 'Technology', path: '/technology' }
  ]

  const navigate = (path) => {
    goToPage(path)
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="navbar-container">

        <div className="navbar-logo" onClick={() => goToPage('/')}>
  <img src="/monit.png" alt="Monit Logo" />
</div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
          {links.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className={currentPath === link.path ? 'nav-active' : ''}
              onClick={(e) => {
                e.preventDefault()
                navigate(link.path)
              }}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          className="navbar-contact"
          onClick={() => navigate('/contact')}
        >
          Let's Talk <span>↗</span>
        </button>

      </div>
    </header>
  )
}

export default NavBar
