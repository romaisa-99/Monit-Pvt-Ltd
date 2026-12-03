import React from 'react'

function NavBar({ goToPage }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <a href="/">
          <img src="/monit.png" alt="Monit Logo" />
        </a>
      </div>

      <ul className="nav-links">
        <li>
          <a href="/about">About Us</a>
        </li>

       <li className="dropdown">
 <a href="#" onClick={(e) => { e.preventDefault(); goToPage('/solutions') }}>
    Solutions ▾
  </a>

  <ul className="dropdown-menu">
    <li><a href="#" onClick={(e) => { e.preventDefault(); goToPage('/solutions') }}>Energy</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); goToPage('/solutions') }}>Smart Utilities</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); goToPage('/solutions') }}>Industry 4.0</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); goToPage('/solutions') }}>Road Safety</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); goToPage('/solutions') }}>Connected Shipping</a></li>
    <li><a href="#" onClick={(e) => { e.preventDefault(); goToPage('/solutions') }}>Smart Cities</a></li>
  </ul>
</li>

        <li className="dropdown">
          <a href="/industries">Industries ▾</a>

          <ul className="dropdown-menu">
            <li><a href="/industries">Industrial</a></li>
            <li><a href="/industries">Construction</a></li>
            <li><a href="/industries">Utilities</a></li>
            <li><a href="/industries">Government</a></li>
            <li><a href="/industries">Logistics</a></li>
          </ul>
        </li>

        <li className="dropdown">
          <a href="/technology">Technology ▾</a>

          <ul className="dropdown-menu">
            <li><a href="/technology">Analytics</a></li>
            <li><a href="/technology">Cloud Integration</a></li>
            <li><a href="/technology">Connectivity</a></li>
            <li><a href="/technology">Edge Computing</a></li>
            <li><a href="/technology">Sensor Technology</a></li>
          </ul>
        </li>

        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar
