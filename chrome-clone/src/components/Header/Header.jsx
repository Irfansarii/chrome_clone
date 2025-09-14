import React, { useState } from 'react'
import './Header.scss'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="chr-header" role="banner">
      <div className="chr-header__wrapper">
        <div className="chr-header__hamburger">
          <button 
            type="button" 
            className="chr-header__hamburger-button"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label="Open the navigation drawer"
          >
            <svg className="chr-header__hamburger-icon">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" fill="currentColor"/>
            </svg>
          </button>
        </div>
        
        <div className="chr-header__lockup">
          <div className="chr-header__logo">
            <a href="#" className="chr-header__logo-link" title="Google Chrome">
              <svg className="chr-header__logo-icon" viewBox="0 0 134 36" width="134" height="36">
                <defs>
                  <linearGradient id="linear-gradient" x1="23.9" y1="1076.02" x2="5.15" y2="1043.54" gradientTransform="translate(0 -1034)" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#1e8e3e"/>
                    <stop offset="1" stopColor="#34a853"/>
                  </linearGradient>
                  <linearGradient id="linear-gradient-2" x1="18.32" y1="1077.42" x2="37.07" y2="1044.93" gradientTransform="translate(0 -1034)" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#fcc934"/>
                    <stop offset="1" stopColor="#fbbc04"/>
                  </linearGradient>
                  <linearGradient id="linear-gradient-3" x1="2.87" y1="1047.56" x2="40.19" y2="1047.56" gradientTransform="translate(0 -1034)" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#d93025"/>
                    <stop offset="1" stopColor="#ea4335"/>
                  </linearGradient>
                </defs>
                <circle cx="21" cy="21" r="8" fill="#4285f4"/>
                <path d="M21 8a13 13 0 1 0 13 13 13 13 0 0 0-13-13zm0 21a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" fill="url(#linear-gradient)"/>
                <path d="M21 16a5 5 0 1 0 5 5 5 5 0 0 0-5-5z" fill="url(#linear-gradient-2)"/>
                <path d="M21 13a8 8 0 1 0 8 8 8 8 0 0 0-8-8zm0 13a5 5 0 1 1 5-5 5 5 0 0 1-5 5z" fill="url(#linear-gradient-3)"/>
                <text x="50" y="26" fill="#5f6368" fontSize="20" fontFamily="'Google Sans', sans-serif" fontWeight="400">Chrome</text>
              </svg>
            </a>
          </div>
        </div>

        <nav className="chr-header__nav" aria-label="navigation menu">
          <ul className="chr-header__nav-list" role="menu">
            <li className="chr-header__nav-li" role="menuitem">
              <a href="#" className="chr-header__nav-link">Safety</a>
            </li>
            <li className="chr-header__nav-li" role="menuitem">
              <a href="#" className="chr-header__nav-link">By Google</a>
            </li>
            <li className="chr-header__nav-li" role="menuitem">
              <a href="#" className="chr-header__nav-link" target="_blank" rel="noopener">
                Extensions
                <svg className="chr-icon chr-icon--link" aria-hidden="true">
                  <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" fill="currentColor"/>
                </svg>
              </a>
            </li>
          </ul>
        </nav>

        <div className={`chr-header__drawer ${isMenuOpen ? 'chr-header__drawer--open' : ''}`}>
          <div className="chr-header__drawer-close">
            <button 
              type="button" 
              className="chr-btn-close-drawer"
              onClick={toggleMenu}
              aria-label="close the navigation drawer"
            >
              <svg className="chr-header__drawer-close-icon">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/>
              </svg>
            </button>
          </div>
          <div className="chr-header__drawer-content">
            <nav className="chr-header__drawer-nav">
              <a href="#" className="chr-header__drawer-link">Safety</a>
              <a href="#" className="chr-header__drawer-link">By Google</a>
              <a href="#" className="chr-header__drawer-link">Extensions</a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header