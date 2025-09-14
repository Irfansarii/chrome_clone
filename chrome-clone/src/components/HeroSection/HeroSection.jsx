import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import './HeroSection.scss'

const HeroSection = () => {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const actionsRef = useRef(null)
  const downloadBtnRef = useRef(null)
  const browserMockupRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    
    // Set initial states
    gsap.set([titleRef.current, actionsRef.current, downloadBtnRef.current], {
      opacity: 0,
      y: 30
    })

    // Animate elements in sequence
    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"
    })
    .to(actionsRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out"
    }, "-=0.4")
    .to(downloadBtnRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power2.out"
    }, "-=0.2")

    // Floating animation for browser mockup
    if (browserMockupRef.current) {
      gsap.to(browserMockupRef.current, {
        y: -10,
        duration: 2,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      })
    }
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__logo">
            <svg className="chrome-logo-hero" width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="30" fill="#4285F4"/>
              <circle cx="32" cy="32" r="24" fill="#34A853"/>
              <circle cx="32" cy="32" r="18" fill="#FBBC04"/>
              <circle cx="32" cy="32" r="12" fill="#EA4335"/>
              <circle cx="32" cy="32" r="8" fill="white"/>
            </svg>
          </div>
          
          <h1 className="hero__title" ref={titleRef}>
            The browser<br />built to be yours
          </h1>
          
          <div className="hero__actions" ref={actionsRef}>
            <button className="hero__download-btn" ref={downloadBtnRef}>
              <svg className="download-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 12l-4-4h3V4h2v4h3l-4 4z"/>
              </svg>
              Download Chrome
            </button>
            
            <div className="hero__update-link">
              <a href="#" className="update-link">I want to update Chrome</a>
            </div>
            
            <p className="hero__download-info">
              For Windows 11/10 64-bit
            </p>
            
            <div className="hero__terms">
              <label className="terms-checkbox">
                <input type="checkbox" />
                <span className="terms-text">
                  Help make Google Chrome better by automatically sending usage statistics and crash reports to Google. <a href="#" className="terms-link">Learn more</a>
                </span>
              </label>
              
              <p className="terms-agreement">
                By downloading Chrome, you agree to the <a href="#" className="terms-link">Google Terms of Service</a> and <a href="#" className="terms-link">Chrome and ChromeOS Additional Terms of Service</a>
              </p>
            </div>
          </div>
        </div>
        
        <div className="hero__qr-section">
          <div className="qr-code">
            <svg className="qr-svg" width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="120" height="120" fill="white"/>
              <rect x="10" y="10" width="30" height="30" fill="black"/>
              <rect x="80" y="10" width="30" height="30" fill="black"/>
              <rect x="10" y="80" width="30" height="30" fill="black"/>
              <rect x="15" y="15" width="20" height="20" fill="white"/>
              <rect x="85" y="15" width="20" height="20" fill="white"/>
              <rect x="15" y="85" width="20" height="20" fill="white"/>
              <rect x="20" y="20" width="10" height="10" fill="black"/>
              <rect x="90" y="20" width="10" height="10" fill="black"/>
              <rect x="20" y="90" width="10" height="10" fill="black"/>
              {/* QR code pattern */}
              <rect x="50" y="20" width="5" height="5" fill="black"/>
              <rect x="60" y="20" width="5" height="5" fill="black"/>
              <rect x="50" y="30" width="5" height="5" fill="black"/>
              <rect x="70" y="30" width="5" height="5" fill="black"/>
              <rect x="50" y="50" width="20" height="20" fill="black"/>
              <rect x="55" y="55" width="10" height="10" fill="white"/>
              <rect x="60" y="60" width="5" height="5" fill="black"/>
            </svg>
          </div>
          <p className="qr-text">
            Get Chrome for<br />your phone
          </p>
        </div>
      </div>
    </section>
  )
}

export default HeroSection