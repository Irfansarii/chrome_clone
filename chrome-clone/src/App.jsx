import React from 'react'
import Header from './components/Header/Header'
import HeroSection from './components/HeroSection/HeroSection'
import FeatureSection from './components/FeatureSection/FeatureSection'
import './App.scss'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <HeroSection />
        <FeatureSection />
      </main>
    </div>
  )
}

export default App
