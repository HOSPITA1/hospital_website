import { Link } from 'react-router-dom'
import { AtSign, MapPin, Phone } from 'lucide-react'
import { hospitalConfig } from '../config/hospitalConfig'
import { services } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand footer-brand" to="/"><img src={hospitalConfig.logo} alt="" /><div><strong>{hospitalConfig.shortName}</strong><span>MEDICAL CENTER · KISUMU</span></div></Link>
          <p>{hospitalConfig.tagline}. Find us near Nyamasaria Market, Kisumu.</p>
          <div className="socials">
            <a href={hospitalConfig.social.facebook} aria-label="Google Maps listing" target="_blank" rel="noreferrer"><MapPin size={18}/></a>
            <a href={hospitalConfig.social.x} aria-label="Google search listing" target="_blank" rel="noreferrer"><AtSign size={18}/></a>
          </div>
        </div>
        <div><h3>Explore</h3><Link to="/about">About the Centre</Link><Link to="/services">Services</Link><Link to="/patient-information">Patient Information</Link><Link to="/contact">Contact & Directions</Link></div>
        <div><h3>Our Services</h3>{services.map(service => <Link key={service.slug} to={`/services/${service.slug}`}>{service.name}</Link>)}</div>
        <div><h3>Contact</h3><p><MapPin size={17}/>{hospitalConfig.address}</p><p><Phone size={17}/><a href={`tel:${hospitalConfig.phone.replace(/\s/g, '')}`}>{hospitalConfig.phone}</a></p><p className="hours-note">{hospitalConfig.openingHours}</p></div>
      </div>
      <div className="footer-bottom"><div className="container"><span>{hospitalConfig.name}</span><span>For appointments, <Link to="/appointment">send a request via WhatsApp</Link>. For other enquiries, call the Centre.</span></div></div>
    </footer>
  )
}
