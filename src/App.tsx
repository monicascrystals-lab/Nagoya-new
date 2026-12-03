import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ThemeToggle from './components/ThemeToggle'
import Home from './pages/Home'
import MenuPage from './pages/Menu'
import { TermsPage, PrivacyPage } from './pages/Legal'

function ScrollAndMeta() {
  const location = useLocation()
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])
  useEffect(() => {
    const titles: Record<string, [string, string]> = {
      '/': ['Nagoya Restaurant | Sushi & Asian Cuisine in Bloemfontein', 'Japanese sushi and Chinese cuisine in Westdene, Bloemfontein.'],
      '/menu': ['Menu | Nagoya Restaurant', 'Explore the Nagoya Restaurant sushi, Chinese food, platters and desserts menu.'],
      '/terms-of-service': ['Terms of Service | Nagoya Restaurant', 'Terms of Service for the Nagoya Restaurant website.'],
      '/privacy-policy': ['Privacy Policy | Nagoya Restaurant', 'Privacy Policy for the Nagoya Restaurant website.'],
    }
    const meta = titles[location.pathname] ?? titles['/']
    document.title = meta[0]
    let description = document.querySelector('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.setAttribute('name', 'description')
      document.head.appendChild(description)
    }
    description.setAttribute('content', meta[1])
  }, [location.pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAndMeta />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/terms-of-service" element={<TermsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPage />} />
      </Routes>
      <Footer />
      <ThemeToggle />
    </BrowserRouter>
  )
}
