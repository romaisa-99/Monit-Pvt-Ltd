
function Navbar() {
  return (
    <nav className="navbar">
    <div className="logo">
  <img src="/monit.png" alt="Monit Logo" />
</div>

      <ul className="nav-links">
        <li>
          <a href="#about">About Us</a>
        </li>

        <li className="dropdown">
          <a href="#solutions">Solutions ▾</a>

          <ul className="dropdown-menu">
            <li><a href="#smart-utilities">Smart Utilities</a></li>
            <li><a href="#road-safety">Road Safety</a></li>
            <li><a href="#industry">Industry 4.0</a></li>
            <li><a href="#energy">Energy</a></li>
            <li><a href="#shipping">Connected Shipping</a></li>
            <li><a href="#smart-cities">Smart Cities</a></li>
          </ul>
        </li>

        <li className="dropdown">
          <a href="#industries">Industries ▾</a>

          <ul className="dropdown-menu">
            <li><a href="#industrial">Industrial</a></li>
            <li><a href="#construction">Construction</a></li>
            <li><a href="#utilities">Utilities</a></li>
            <li><a href="#government">Government</a></li>
            <li><a href="#logistics">Logistics</a></li>
          </ul>
        </li>

        <li className="dropdown">
          <a href="#technology">Technology ▾</a>

          <ul className="dropdown-menu">
            <li><a href="#analytics">Analytics</a></li>
            <li><a href="#cloud">Cloud Integration</a></li>
            <li><a href="#connectivity">Connectivity</a></li>
            <li><a href="#edge">Edge Computing</a></li>
            <li><a href="#sensor">Sensor Technology</a></li>
          </ul>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
