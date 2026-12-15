import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import JskHome from './JskHome'

// The CA & tax site is loaded only when someone opens /ca-firm
const CaApp = lazy(() => import('./ca/CaApp'))

// Scroll to the top when moving between pages (but keep #section links working)
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (!hash) window.scrollTo(0, 0) }, [pathname, hash])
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
