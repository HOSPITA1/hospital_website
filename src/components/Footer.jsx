import { Link } from 'react-router-dom'
import { BriefcaseBusiness, Camera, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { hospitalConfig } from '../config/hospitalConfig'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand footer-brand" to="/"><img src={hospitalConfig.logo} alt="" /><div><strong>{hospitalConfig.shortName}</strong><span>HOSPITAL</span></div></Link>
          <p>Compassionate, modern healthcare delivered with dignity, safety and clinical excellence.</p>
          <div className="socials">
            <a href={hospitalConfig.social.facebook} aria-label="Facebook"><Globe size={18}/></a>
            <a href={hospitalConfig.social.instagram} aria-label="Instagram"><Camera size={18}/></a>
            <a href={hospitalConfig.social.linkedin} aria-label="LinkedIn"><BriefcaseBusiness size={18}/></a>
          </div>
        </div>
        <div><h3>Quick Links</h3><Link to="/about">About Us</Link><Link to="/doctors">Our Doctors</Link><Link to="/patient-information">Patient Information</Link><Link to="/news">News & Updates</Link></div>
        <div><h3>Medical Services</h3><Link to="/services">Outpatient Care</Link><Link to="/services">Emergency Services</Link><Link to="/services">Maternity Care</Link><Link to="/departments">View Departments</Link></div>
        <div><h3>Contact Us</h3><p><MapPin size={17}/>{hospitalConfig.address}</p><p><Phone size={17}/>{hospitalConfig.phone}</p><p><Mail size={17}/>{hospitalConfig.email}</p><p className="emergency-footer">Emergency: {hospitalConfig.emergency}</p></div>
      </div>
      <div className="footer-bottom"><div className="container"><span>© 2026 {hospitalConfig.name}. All rights reserved.</span><div><a href="#privacy">Privacy Policy</a><a href="#terms">Terms of Use</a></div></div></div>
    </footer>
  )
}
