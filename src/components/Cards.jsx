import { Link } from 'react-router-dom'
import { Activity, ArrowRight, BedDouble, Building2, Cross, Microscope, Stethoscope } from 'lucide-react'

const serviceIcons = { Activity, BedDouble, Building2, Cross, Microscope, Stethoscope }

export function PageBanner({ eyebrow, title, description, image }) {
  return <section className="page-banner" style={{ '--banner-image': `url("${image}")` }}><div className="page-banner-overlay"></div><div className="container"><span>{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div></section>
}

export function ServiceCard({ service }) {
  const Icon = serviceIcons[service.icon] || Cross
  return <article className="service-card"><div className="service-image"><img src={service.image} alt={`Illustrative image for ${service.name}`} loading="lazy"/><div className="service-icon"><Icon size={24}/></div></div><div className="service-card-body"><span className="service-status">{service.summary}</span><h3>{service.name}</h3><p>{service.description}</p><Link to={`/services/${service.slug}`}>Learn More <ArrowRight size={16}/></Link></div></article>
}
