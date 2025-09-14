import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './FeatureSection.scss'

gsap.registerPlugin(ScrollTrigger)

const FeatureSection = () => {
  const sectionRef = useRef(null)
  const featuresRef = useRef([])

  const features = [
    {
      title: "Fast and secure",
      description: "Chrome is built for performance. Start up quickly, load web pages in a snap, and run complex web applications lightning fast.",
      icon: (
        <svg viewBox="0 0 24 24" width="48" height="48">
          <path fill="#4285F4" d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z"/>
        </svg>
      ),
      color: "#4285F4"
    },
    {
      title: "Designed for you",
      description: "Chrome puts you in control of your private information while protecting you from security threats on the web.",
      icon: (
        <svg viewBox="0 0 24 24" width="48" height="48">
          <path fill="#34A853" d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11H16V18H8V11H9.2V10C9.2,8.6 10.6,7 12,7M12,8.2C11.2,8.2 10.4,8.7 10.4,10V11H13.6V10C13.6,8.7 12.8,8.2 12,8.2Z"/>
        </svg>
      ),
      color: "#34A853"
    },
    {
      title: "Built-in Google tools",
      description: "Chrome and Google work together to bring you more relevant suggestions, features, and ads across Google products.",
      icon: (
        <svg viewBox="0 0 24 24" width="48" height="48">
          <path fill="#FBBC04" d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6M14.5,8L11,14H13.5L15.5,10.5L17.5,14H20L16.5,8H14.5M9.5,10A1.5,1.5 0 0,1 11,11.5A1.5,1.5 0 0,1 9.5,13A1.5,1.5 0 0,1 8,11.5A1.5,1.5 0 0,1 9.5,10Z"/>
        </svg>
      ),
      color: "#FBBC04"
    },
    {
      title: "Extensions",
      description: "From shopping and entertainment to productivity, find extensions to improve your experience in the Chrome Web Store.",
      icon: (
        <svg viewBox="0 0 24 24" width="48" height="48">
          <path fill="#EA4335" d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6L15.5,10.5L21,9L19,14.5L22.5,18L17,19.5L15.5,24L12,20.5L8.5,24L7,19.5L1.5,18L5,14.5L3,9L8.5,10.5L12,6Z"/>
        </svg>
      ),
      color: "#EA4335"
    }
  ]

  useEffect(() => {
    const features = featuresRef.current

    features.forEach((feature, index) => {
      if (feature) {
        gsap.fromTo(feature, 
          {
            opacity: 0,
            y: 100,
            scale: 0.8
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: feature,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            },
            delay: index * 0.2
          }
        )

        // Hover animation
        const handleMouseEnter = () => {
          gsap.to(feature, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out"
          })
        }

        const handleMouseLeave = () => {
          gsap.to(feature, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          })
        }

        feature.addEventListener('mouseenter', handleMouseEnter)
        feature.addEventListener('mouseleave', handleMouseLeave)

        return () => {
          feature.removeEventListener('mouseenter', handleMouseEnter)
          feature.removeEventListener('mouseleave', handleMouseLeave)
        }
      }
    })

    // Cleanup ScrollTrigger on unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section className="features" ref={sectionRef}>
      <div className="features__container">
        <div className="features__header">
          <h2 className="features__title">The fast way to do things online</h2>
          <p className="features__subtitle">
            Chrome can help you find info fast, fill out forms, translate pages, and more.
          </p>
        </div>

        <div className="features__grid">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="feature-card"
              ref={el => featuresRef.current[index] = el}
              style={{ '--accent-color': feature.color }}
            >
              <div className="feature-card__icon">
                {feature.icon}
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__description">{feature.description}</p>
              <div className="feature-card__arrow">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path fill="currentColor" d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"/>
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="features__cta">
          <h3 className="features__cta-title">Take your browser with you</h3>
          <p className="features__cta-description">
            Sync Chrome across all your devices so your bookmarks, passwords, and more are always with you.
          </p>
          <button className="features__cta-button">
            Sign in to Chrome
          </button>
        </div>
      </div>
    </section>
  )
}

export default FeatureSection