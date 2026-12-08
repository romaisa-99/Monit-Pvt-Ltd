
import React from 'react'

function NavBar({ goToPage }) {
  return (
    <nav className="navbar">

      <div className="logo">
        <a href="/" onClick={(e) => { e.preventDefault(); goToPage('/') }}>
          <img src="/monit.png" alt="Monit Logo" />
        </a>
      </div>

      <ul className="nav-links">

        <li>
          <a href="/" onClick={(e) => { e.preventDefault(); goToPage('/') }}>
            Home
          </a>
        </li>

        <li>
          <a href="/about" onClick={(e) => { e.preventDefault(); goToPage('/about') }}>
            About Us
          </a>
        </li>

        <li>
          <a href="/solutions" onClick={(e) => { e.preventDefault(); goToPage('/solutions') }}>
            Solutions
          </a>
        </li>

        <li>
          <a href="/industries" onClick={(e) => { e.preventDefault(); goToPage('/industries') }}>
            Industries
          </a>
        </li>

        <li>
          <a href="/technology" onClick={(e) => { e.preventDefault(); goToPage('/technology') }}>
            Technology
          </a>
        </li>

        <li>
          <a href="/contact" onClick={(e) => { e.preventDefault(); goToPage('/contact') }}>
            Contact
          </a>
        </li>

      </ul>
    </nav>
  )
}

export default NavBar
