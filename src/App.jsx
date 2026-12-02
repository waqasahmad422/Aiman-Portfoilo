import { useEffect, useState } from 'react'
import { HashRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Background } from './components/Shared'
import { Home, AboutPage, ServicesPage, SkillsPage, PortfolioPage, ContactPage } from './pages/Pages'

function Chrome() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const f = () => setP(window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight))
    f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <>
      <div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent" style={{ transform: `scaleX(${p})` }} />
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-30 grid h-12 w-12 place-items-center border-2 border-soft bg-burgundy text-soft transition duration-300 hover:bg-soft hover:text-ink ${p > 0.12 ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}><ArrowUp size={20} /></button>
    </>
  )
}

function Layout() {
  const { pathname } = useLocation()
  return (<><Background /><Chrome /><Navbar /><main key={pathname} className="animate-fadeup"><Outlet /></main><Footer /></>)
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="skills" element={<SkillsPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
