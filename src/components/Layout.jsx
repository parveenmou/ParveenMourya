import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import ContactModal from './ContactModal.jsx'
import MobileActionBar from './MobileActionBar.jsx'
import useScrollReveal from '../hooks/useScrollReveal.js'
import useSpotlight from '../hooks/useSpotlight.js'

export default function Layout() {
  const [contactOpen, setContactOpen] = useState(false)
  const { pathname } = useLocation()

  // Jump (not smooth-scroll) to the top on every route change.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  useScrollReveal(pathname)
  useSpotlight()

  return (
    <div className="min-h-screen bg-ink text-fg-2">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <MobileActionBar />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  )
}
