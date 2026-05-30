import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">THE DARK <span>KNIGHT</span></div>

      <ul className="nav-links">
        <li><a href="#hero">THE CITY</a></li>
        <li><a href="#about">THE KNIGHT</a></li>
        <li><a href="#innovations">THE CREATIONS</a></li>
        <li><a href="#achievements">THE LEGACY</a></li>
        <li><a href="#allies">THE ALLIES</a></li>
        <li><a href="#contact">THE SIGNAL</a></li>
      </ul>
    </nav>
  )
}

export default Navbar