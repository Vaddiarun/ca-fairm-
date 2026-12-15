import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import JskHome from './JskHome'
import AboutPage from './AboutPage'

// The CA & tax site is loaded only when someone opens /ca-firm
const CaApp = lazy(() => import('./ca/CaApp'))

// Scroll to the top when moving between pages (but keep #section links working)
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
    // Links like /#work from another page: wait for the section to render, then scroll to it
    let tries = 0
    const t = setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); clearInterval(t) }
      else if (++tries > 40) clearInterval(t)
    }, 50)
    return () => clearInterval(t)
  }, [pathname, hash])
  return null
}

// Old links from the previous CA-only website
function OldServiceRedirect() {
  const { serviceId } = useParams()
  return <Navigate to={`/ca-firm/services/${serviceId}`} replace />
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<JskHome />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/ca-firm/*"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#04101F]" />}>
              <CaApp />
            </Suspense>
          }
        />
        <Route path="/services/:serviceId" element={<OldServiceRedirect />} />
        <Route path="/admin/login" element={<Navigate to="/ca-firm/admin/login" replace />} />
        <Route path="/admin/dashboard" element={<Navigate to="/ca-firm/admin/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
