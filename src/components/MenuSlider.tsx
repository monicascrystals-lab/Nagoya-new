import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const slides = [
  { name: 'California Roll', detail: 'Sushi', image: '/images/fixed-back.jpg' },
  { name: 'Dragon Roll', detail: 'Chef Special', image: '/images/fixed-back.jpg' },
  { name: 'Ramen', detail: 'Chinese Food', image: '/images/fixed-back.jpg' },
  { name: 'Steamed Dumplings', detail: 'Chinese Food', image: '/images/fixed-back.jpg' },
]

export default function MenuSlider() {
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
      <div className="section-heading"><p>From our kitchen</p><h2>A Taste of Nagoya</h2></div>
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
      <Link className="button button-primary" to="/menu">View Full Menu</Link>
    </section>
  )
}
