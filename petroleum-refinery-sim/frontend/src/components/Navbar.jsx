import React from 'react'
import { FiSettings, FiInfo, FiActivity } from 'react-icons/fi'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <FiActivity className="navbar-icon" />
        <h1>Petroleum Refinery 3D Simulation</h1>
      </div>
      <div className="navbar-controls">
        <button className="nav-btn">
          <FiSettings />
          <span>Settings</span>
        </button>
        <button className="nav-btn">
          <FiInfo />
          <span>Info</span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
