import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Pause, Play, MapPin, Phone } from 'lucide-react'
import { business } from '../data/business'
import { favourites } from '../data/favourites'
import MenuSlider from '../components/MenuSlider'
import CircularGallery from '../components/CircularGallery'
import SpecularButton from '../components/SpecularButton'
import { useTheme } from '../context/ThemeContext'

const galleryTitles = [
  'Salmon roses.',
  'Sweet and Sour pork',
  'Chicken Chop Suey.',
  'Egg Foo Yong.',
  'Deep Fried Ice Cream.',
  'Steamed Dumplings.',
  'Prawn Spring Rolls.',
]

const favouriteGalleryItems = favourites.map(({ image, alt }, index) => ({
  image,
  text: galleryTitles[index],
  alt,
}))

export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const { theme } = useTheme()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const toggleVideo = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setPlaying(true)
    } else {
      videoRef.current.pause()
      setPlaying(false)
    }
  }
  const specularTextColor = theme === 'light' ? '#b83232' : '#f5f5f5'

  return (
    <main>
      <section className="hero" id="home">
        <video ref={videoRef} className="hero-video" autoPlay loop muted playsInline poster="/images/fixed-back.jpg" aria-label="Nagoya restaurant video">
          <source src="/vids/nagoya.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Sushi · Japanese · Chinese</p>
          <h1>Where tradition<br /><em>meets the table.</em></h1>
          <p className="hero-copy">Authentic Japanese sushi and Chinese cuisine, served in the heart of Westdene.</p>
          <div className="hero-actions">
            <SpecularButton
              className="hero-specular-button"
              size="md"
              radius={40}
              tint="#ef4444"
              tintOpacity={0.04}
              textColor={specularTextColor}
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
              View Menu
            </SpecularButton>
            <SpecularButton
              className="hero-specular-button"
              size="md"
              radius={40}
              tint="#ef4444"
              tintOpacity={0.04}
              textColor={specularTextColor}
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
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Us
            </SpecularButton>
          </div>
        </div>
        <button className="video-control" onClick={toggleVideo} aria-label={playing ? 'Pause background video' : 'Play background video'}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
      </section>

      <section className="about section" id="about">
        <div className="about-mark"><img src="/images/nagoya_black_characters.png" alt="Nagoya Japanese characters" /></div>
        <div className="about-copy">
          <p className="eyebrow">Our story</p>
          <h2>Japanese craft.<br />Chinese warmth.</h2>
          <p>Nagoya brings the precision of Japanese sushi together with the rich, comforting flavours of Chinese cuisine.</p>
          <p className="muted">The full restaurant story is available for the owner to add.</p>
        </div>
      </section>

      <section className="favourites" id="favourites">
        <div className="favourites-heading">
          <p className="eyebrow">A selection of favourites</p>
          <h2>Discover the menu</h2>
        </div>
        <div className="favourites-gallery">
          <CircularGallery
            items={favouriteGalleryItems}
            bend={0}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.05}
            itemSize={0.7}
            itemAspect={0.8}
            gap={0.1}
            wave={0}
            fadeEdges={0.2}
            shadow={0.25}
            scrollSpeed={2.5}
            autoScroll={1.1}
            snap
            grayscale={false}
            showTitles
            openOnClick
            intro
          />
        </div>
      </section>

      <section className="hours section">
        <div className="hours-card">
          <p className="eyebrow">Opening hours</p>
          <h2>Join us today</h2>
          {business.openingHours.map(row => <div className="hours-row" key={row.days}><span>{row.days}</span><strong>{row.hours}</strong></div>)}
        </div>
      </section>

      <MenuSlider />

      <section className="contact section" id="contact">
        <div className="contact-details">
          <p className="eyebrow">Visit Nagoya</p>
          <h2>Find us in Westdene</h2>
          <div className="contact-row"><MapPin /><div><strong>Address</strong><p>{business.address}</p></div></div>
        <div className="contact-row"><Phone /><div><strong>Telephone</strong><p><a href={`tel:${business.telephone.replace(/\s/g, '')}`}>{business.telephone}</a>{business.alternateTelephone && <><br /><a href={`tel:${business.alternateTelephone.replace(/\s/g, '')}`}>{business.alternateTelephone}</a></>}</p></div></div>
        <div className="contact-actions">
          <SpecularButton
            size="lg"
            radius={40}
            tint="#ef4444"
            tintOpacity={0.04}
            textColor={specularTextColor}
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
            onClick={() => { window.location.href = `tel:${business.telephone.replace(/\s/g, '')}` }}
          >
            Call Us
          </SpecularButton>
          <SpecularButton
            size="lg"
            radius={40}
            tint="#ef4444"
            tintOpacity={0.04}
            textColor={specularTextColor}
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
            onClick={() => window.open(business.mapsUrl, '_blank', 'noopener,noreferrer')}
          >
            Get Directions
          </SpecularButton>
        </div>
        </div>
        <div className="map">
          <iframe title="Nagoya Restaurant location" src="https://www.google.com/maps?q=49%202nd%20Avenue%2C%20Westdene%2C%20Bloemfontein%2C%20South%20Africa&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </main>
  )
}
