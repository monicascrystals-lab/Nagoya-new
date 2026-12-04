import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { favourites } from '../data/favourites'
import SpecularButton from './SpecularButton'
import { useTheme } from '../context/ThemeContext'

const slides = [
  { name: 'California Roll', detail: 'Sushi', image: favourites[1].image },
  { name: 'Dragon Roll', detail: 'Chef Special', image: favourites[0].image },
  { name: 'Ramen', detail: 'Chinese Food', image: favourites[4].image },
  { name: 'Steamed Dumplings', detail: 'Chinese Food', image: favourites[5].image },
]

export default function MenuSlider() {
  const navigate = useNavigate()
  const { theme } = useTheme()
  const [index, setIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const move = (delta: number) => setIndex(i => (i + delta + slides.length) % slides.length)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const timer = window.setInterval(() => move(1), 5000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="menu-preview" id="menu-preview">
      <div className="section-heading">
        <p>From our kitchen</p>
        <h2 className="menu-preview-title">A Taste of <img className="menu-preview-wordmark" src="/images/nagoya_wordmark.png" alt="Nagoya" /></h2>
      </div>
      <div className="slider" onTouchStart={e => setTouchStart(e.touches[0].clientX)} onTouchEnd={e => {
        if (touchStart === null) return
        const delta = e.changedTouches[0].clientX - touchStart
        if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1)
      }}>
        <button className="slider-arrow slider-prev" onClick={() => move(-1)} aria-label="Previous menu item"><ChevronLeft /></button>
        <div className="slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map(slide => (
            <article className="slide" key={slide.name}>
              <img src={slide.image} alt={`${slide.name} menu selection`} />
              <div className="slide-caption"><span>{slide.detail}</span><h3>{slide.name}</h3></div>
            </article>
          ))}
        </div>
        <button className="slider-arrow slider-next" onClick={() => move(1)} aria-label="Next menu item"><ChevronRight /></button>
        <div className="slider-dots" aria-label="Menu slider pagination">
          {slides.map((slide, i) => <button key={slide.name} className={i === index ? 'active' : ''} onClick={() => setIndex(i)} aria-label={`Show ${slide.name}`} />)}
        </div>
      </div>
      <SpecularButton
        size="lg"
        radius={40}
        tint="#ef4444"
        tintOpacity={0.04}
        textColor={theme === 'light' ? '#b83232' : '#f5f5f5'}
        lineColor="#8d080d"
        baseColor="#b83232"
        intensity={1}
        idleIntensity={0.35}
        shineSize={14}
        shineFade={40}
        thickness={1.5}
        glow={1.5}
        followMouse
        proximity={250}
        onClick={() => navigate('/menu')}
      >
        View Full Menu
      </SpecularButton>
    </section>
  )
}
