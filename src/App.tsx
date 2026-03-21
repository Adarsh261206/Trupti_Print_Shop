import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { Analytics } from '@vercel/analytics/react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FloatingButtons from './components/layout/FloatingButtons'
import HomePage from './pages/HomePage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import SplashScreen from './components/common/SplashScreen'

function App() {
  const [showSplash, setShowSplash] = useState(() => {
    // Check if we've already shown the splash screen in this session
    return !sessionStorage.getItem('splashShown')
  })

  useEffect(() => {
    if (!showSplash) {
      // CRITICAL FIX: If we skip the splash screen, let the hero section know immediately!
      window.dispatchEvent(new Event('splashComplete'))
      return
    }

    // Show splash screen for 3 seconds on initial load
    const timer = setTimeout(() => {
      setShowSplash(false)
      sessionStorage.setItem('splashShown', 'true')
    }, 3000)

    return () => clearTimeout(timer)
  }, [showSplash])
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    // @ts-ignore
    window.lenis = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <Router>
      <div className="bg-white text-black overflow-hidden relative min-h-screen">
        <AnimatePresence mode="wait" onExitComplete={() => window.dispatchEvent(new Event('splashComplete'))}>
          {showSplash && <SplashScreen key="splash" />}
        </AnimatePresence>

        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/service/:id" element={<ServiceDetailPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingButtons />
        <SpeedInsights />
        <Analytics />
      </div>
    </Router>
  )
}

export default App
