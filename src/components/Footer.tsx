import { Link } from 'react-router-dom'
import { business } from '../data/business'
import { social } from '../data/social'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <img className="footer-logo" src="/images/nagoya_wordmark.png" alt="Nagoya Restaurant" />
          <p>{business.address}</p>
          <a href={`tel:${business.telephone.replace(/\s/g, '')}`}>{business.telephone}</a>
          {business.alternateTelephone && <a href={`tel:${business.alternateTelephone.replace(/\s/g, '')}`}>{business.alternateTelephone}</a>}
        </div>
        <div>
          <h3>Opening Hours</h3>
          {business.openingHours.map(row => <p key={row.days}><strong>{row.days}</strong><br />{row.hours}</p>)}
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/">Home</Link><Link to="/#about">Our Story</Link><Link to="/menu">Full Menu</Link>
          <Link to="/terms-of-service">Terms of Service</Link><Link to="/privacy-policy">Privacy Policy</Link>
        </div>
        <div>
          <h3>Follow Us</h3>
          <div className="social-links" aria-label="Social media links">
            {social.facebook && <a href={social.facebook} aria-label="Facebook"><span aria-hidden="true">f</span></a>}
            {social.instagram && <a href={social.instagram} aria-label="Instagram"><span aria-hidden="true">ig</span></a>}
            {social.tiktok && <a href={social.tiktok} aria-label="TikTok"><span aria-hidden="true">t</span></a>}
            {!social.facebook && !social.instagram && !social.tiktok && <p className="muted">Social links pending confirmation</p>}
          </div>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Nagoya Restaurant. All rights reserved.</p>
    </footer>
  )
}
