import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [sticky, setSticky] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  const goHomeSection = (id: string) => {
    setOpen(false)
    if (location.pathname !== '/') navigate('/')
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60)
  }

  return (
    <header className={`header ${sticky ? 'header-sticky' : ''}`}>
      <Link className="header-brand" to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Nagoya Restaurant home">
        <img src="/images/nagoya_wordmark.png" alt="Nagoya" />
      </Link>
      <button className="menu-toggle" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav-open' : ''} aria-label="Primary navigation">
        <button onClick={() => { setOpen(false); navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Home</button>
        <button onClick={() => goHomeSection('about')}>Our Story</button>
        <button onClick={() => goHomeSection('favourites')}>Customer Favourites</button>
        <Link to="/menu" onClick={() => setOpen(false)}>Menu</Link>
        <button onClick={() => goHomeSection('contact')}>Contact Us</button>
      </nav>
    </header>
  )
}
