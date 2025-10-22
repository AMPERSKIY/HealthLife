import React from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Tips from './components/Tips'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100" lang="ru">
      <Navbar />
      <main>
        <Home />
        <About />
        <Tips />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
