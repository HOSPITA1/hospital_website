import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'

export function PageBanner({ eyebrow, title, description, image }) {
  return <section className="page-banner" style={{ '--banner-image': `url("${image}")` }}><div className="page-banner-overlay"></div><div className="container"><span>{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div></section>
}

export function ServiceCard({ service }) {
  const Icon = Icons[service.icon] || Icons.Cross
  return <article className="service-card"><div className="service-image"><img src={service.image} alt={`${service.name} at CityCare Hospital`} loading="lazy"/><div className="service-icon"><Icon size={24}/></div></div><div className="service-card-body"><h3>{service.name}</h3><p>{service.description}</p><Link to={`/services/${service.slug}`}>Learn More <Icons.ArrowRight size={16}/></Link></div></article>
}

export function DoctorCard({ doctor }) {
  return <article className="doctor-card"><div className="doctor-photo"><img src={doctor.image} alt={doctor.name} loading="lazy"/></div><div className="doctor-body"><span>{doctor.specialty}</span><h3>{doctor.name}</h3><p className="doctor-title">{doctor.title}</p><p>{doctor.qualifications}</p><Link className="text-link" to="/appointment">Book Appointment <Icons.ArrowRight size={16}/></Link></div></article>
}
