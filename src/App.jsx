import { useEffect } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { Activity, ArrowRight, BedDouble, Building2, ChevronRight, Clock3, ExternalLink, MapPin, Microscope, Phone, ShieldCheck, Stethoscope } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import { PageBanner, ServiceCard } from './components/Cards'
import { hospitalConfig } from './config/hospitalConfig'
import { services } from './data/content'
import './App.css'

const phoneLink = (phone) => `tel:${phone.replace(/\s/g, '')}`

function Seo({ title, description }) {
  const location = useLocation()

  useEffect(() => {
    document.title = `${title} | ${hospitalConfig.name}`
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description
    if (location.hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(location.hash.slice(1))?.scrollIntoView()
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [title, description, location.pathname, location.hash])

  return null
}

function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return (
    <div className={`section-heading${align === 'center' ? ' center' : ''}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function CallLinks({ className = '' }) {
  return (
    <div className={`call-links ${className}`}>
      <a className="button" href={phoneLink(hospitalConfig.phone)}><Phone size={17}/> Call {hospitalConfig.phone}</a>
      <a className="button button-outline" href={phoneLink(hospitalConfig.alternatePhone)}>Call {hospitalConfig.alternatePhone}</a>
    </div>
  )
}

function Home() {
  const serviceIcons = [Stethoscope, BedDouble, Activity, Microscope]

  return (
    <>
      <Seo title="Home" description="Grays Medical Centre in Nyamasaria, Kisumu. Call to confirm current services, opening hours and insurance details."/>
      <section className="hero">
        <img className="hero-image" src="/images/banners/grays-medical-centre-exterior.png" alt="Exterior of Grays Medical Centre in Nyamasaria, Kisumu." fetchPriority="high"/>
        <div className="hero-overlay"/>
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="hero-kicker">NYAMASARIA · KISUMU</span>
            <h1>Excellent Care<br/><em>Closer Home</em></h1>
            <p>Find Grays Medical Centre in Nyamasaria, Kisumu. Call our published contact numbers to confirm current services, hours and appointment availability.</p>
            <div className="hero-actions">
              <a className="button" href={phoneLink(hospitalConfig.phone)}>Call the Centre <Phone size={17}/></a>
              <Link className="button emergency-button" to="/services">Explore Services <ArrowRight size={17}/></Link>
            </div>
            <span className="hero-image-note">Grays Medical Centre · Nyamasaria, Kisumu</span>
          </div>
        </div>
      </section>

      <section className="highlights" aria-label="Publicly listed information">
        <div className="container highlight-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[index]
            return (
              <Link className="highlight" to={`/services/${service.slug}`} key={service.slug}>
                <div className="highlight-icon"><Icon/></div>
                <div><h3>{service.name}</h3><p>{service.status}</p></div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="section about-preview">
        <div className="container about-grid">
          <div className="about-image">
            <img src="/images/banners/hospital-interior.jpg" alt="Illustrative healthcare interior; not confirmed as a Grays Medical Centre facility" loading="lazy"/>
            <span className="photo-caption">Illustrative image</span>
          </div>
          <div className="about-copy">
            <SectionHeading eyebrow="ABOUT GRAYS" title="Local care in Nyamasaria" text="Grays Medical Centre serves the Kisumu area from Nyamasaria, along the Kisumu–Nairobi Road."/>
            <p>The Centre’s public-facing tagline is “Excellent Care Closer Home.” Public facility listings identify Grays Medical Centre Limited as a private Level 3B facility in Kisumu.</p>
            <Link className="button" to="/about">About the Centre <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="PUBLICLY LISTED SERVICES" title="Explore care information" text="These summaries reflect public listings, which can differ or become outdated. Call to confirm service availability before visiting." align="center"/>
          <div className="services-grid">{services.map(service => <ServiceCard service={service} key={service.slug}/>)}</div>
          <p className="image-disclaimer">Service photographs are illustrative and may not depict Grays Medical Centre or its facilities.</p>
        </div>
      </section>

      <section className="facility-strip">
        <div className="container facility-strip-inner">
          <div><span>FACILITY LISTING</span><h2>Private Level 3B · Kisumu</h2><p>Listed by SHA with KMPDC registration number 016219.</p></div>
          <Link className="button button-light" to="/about#facility-records">View public records <ArrowRight size={17}/></Link>
        </div>
      </section>

      <section className="appointment-cta">
        <div className="container appointment-cta-inner">
          <div><span>CONTACT THE CENTRE</span><h2>Confirm before you visit</h2><p>Ask about current hours, services, appointments and insurance coverage.</p></div>
          <CallLinks/>
        </div>
      </section>
    </>
  )
}

function About() {
  return (
    <>
      <Seo title="About Us" description="Learn about Grays Medical Centre in Nyamasaria, Kisumu, and review its public facility and laboratory listings."/>
      <PageBanner eyebrow="ABOUT GRAYS" title="Grays Medical Centre" description="Excellent Care Closer Home · Nyamasaria, Kisumu" image="/images/services/inpatient.jpg"/>
      <section className="section">
        <div className="container content-grid">
          <div>
            <SectionHeading eyebrow="OUR LOCATION" title="Serving Nyamasaria, Kisumu"/>
            <p>Grays Medical Centre is publicly listed in Nyamasaria, along the Kisumu–Nairobi Road, in Kisumu County. The Centre’s social pages use the name “Grays Medical Centre - Kisumu” and the tagline “Excellent Care Closer Home.”</p>
            <p>Public records and provider panels contain useful facility information, but service scope and opening hours are not consistent across every listing. Please contact the Centre to confirm details before travelling.</p>
            <CallLinks/>
          </div>
          <img className="rounded-image" src="/images/banners/hospital-interior.jpg" alt="Illustrative healthcare interior; not confirmed as a Grays Medical Centre facility" loading="lazy"/>
        </div>
      </section>
      <section className="section soft-section" id="facility-records">
        <div className="container">
          <SectionHeading eyebrow="PUBLIC RECORDS" title="Facility and laboratory listings" text="These details are transcribed from public records available in 2026. Confirm current status with the relevant authority."/>
          <div className="values-grid records-grid">
            <article className="value-card">
              <Building2/>
              <h3>SHA facility listing</h3>
              <p>Grays Medical Centre Limited appears as a private Level 3B facility in Kisumu. The 2026 listing shows KMPDC registration 016219, SHA facility ID FID-42-105372-9 and contract CN-21554.</p>
              <a className="text-link" href="https://sha.go.ke/wp-content/uploads/2026/10/SHIF-Contracted-Facilities-2024-2026.pdf" target="_blank" rel="noreferrer">View SHA listing <ExternalLink size={15}/></a>
            </article>
            <article className="value-card">
              <Microscope/>
              <h3>KMLTTB laboratory entry</h3>
              <p>The KMLTTB register lists “GRAYS MEDICAL CENTRE KISUMU” as Class E, active for 2026, with validity through 31 December 2026. The register entry does not specify which tests are currently offered.</p>
              <a className="text-link" href="https://kmlttb.org/labsverification/view_record.php?id=1572" target="_blank" rel="noreferrer">View register record <ExternalLink size={15}/></a>
            </article>
            <article className="value-card">
              <ShieldCheck/>
              <h3>Insurance provider panels</h3>
              <p>CIC provider panels include Grays, but service scope differs by panel. Confirm your policy’s benefits and the Centre’s current contracting status with your insurer before care.</p>
              <a className="text-link" href="https://ke.cicinsurancegroup.com/wp-content/uploads/2026/11/COOPCARE-PROVIDER-PANEL-2026-2-2.pdf" target="_blank" rel="noreferrer">View CIC panel <ExternalLink size={15}/></a>
              <Link className="text-link" to="/patient-information">Patient information <ArrowRight size={15}/></Link>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}

function ServicesPage() {
  return (
    <>
      <Seo title="Services" description="Publicly listed service information for Grays Medical Centre in Kisumu. Call to confirm current availability."/>
      <PageBanner eyebrow="SERVICES" title="Care information" description="Public listings mention the services below. Please call to confirm current availability." image="/images/services/radiology.jpg"/>
      <section className="section">
        <div className="container">
          <div className="services-grid">{services.map(service => <ServiceCard service={service} key={service.slug}/>)}</div>
          <p className="image-disclaimer">These service descriptions are based on public listings and are not a complete or guaranteed service catalogue. Photographs are illustrative.</p>
        </div>
      </section>
    </>
  )
}

function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find(item => item.slug === slug)
  if (!service) return <Navigate to="/services" replace/>

  return (
    <>
      <Seo title={service.name} description={service.description}/>
      <PageBanner eyebrow="SERVICE INFORMATION" title={service.name} description={service.status} image={service.image}/>
      <section className="section">
        <div className="container service-detail-layout">
          <div className="service-detail-main">
            <SectionHeading eyebrow="PUBLIC INFORMATION" title="Please confirm before visiting"/>
            <p className="service-overview">{service.overview}</p>
            <div className="service-feature-grid">{service.highlights.map(item => <div className="service-feature" key={item}><ShieldCheck size={20}/><span>{item}</span></div>)}</div>
            <div className="notice-box"><strong>Important</strong><p>{service.notice}</p></div>
            <a className="text-link source-link" href={service.sourceUrl} target="_blank" rel="noreferrer">View public source <ExternalLink size={15}/></a>
          </div>
          <aside className="service-detail-aside">
            <img src={service.image} alt={`Illustrative image for ${service.name}`} loading="lazy"/>
            <div>
              <span>For current information</span>
              <p>Call Grays Medical Centre to ask about availability, hours, fees, referrals and insurer arrangements.</p>
              <CallLinks className="call-links-stacked"/>
            </div>
          </aside>
        </div>
      </section>
      <section className="section service-detail-cta">
        <div className="container">
          <div><span>VISIT INFORMATION</span><h2>Find us in Nyamasaria, Kisumu</h2></div>
          <div><Link className="button" to="/contact">Contact & Directions <ArrowRight size={17}/></Link></div>
        </div>
      </section>
    </>
  )
}

const patientQuestions = [
  ['Where is Grays Medical Centre?', 'Public listings place the Centre in Nyamasaria, along the Kisumu–Nairobi Road, Kisumu County. Use the map search on our Contact page and call to confirm the exact location before travelling.'],
  ['What are the opening hours?', 'Current hours could not be confirmed from consistent sources. A Centre social post from 2019 stated 8:00 a.m.–9:00 p.m. daily, while a third-party directory lists 24 hours. Please call before visiting.'],
  ['Which services are available?', 'Public listings mention outpatient care, some inpatient scope, physiotherapy and diagnostics. The listings differ and some are historical. Call to confirm the service you need.'],
  ['Can I use my insurance?', 'Grays appears in CIC provider panels, but listed service scope varies by panel. Contact your insurer with your policy details and confirm with the Centre before treatment.'],
  ['Can I book online?', 'Online appointment booking is not currently verified. Please call either published phone number to ask about appointments.'],
]

function PatientInformation() {
  return (
    <>
      <Seo title="Patient Information" description="Contact, hours, service and insurance information for patients visiting Grays Medical Centre in Kisumu."/>
      <PageBanner eyebrow="PATIENT INFORMATION" title="Before you visit" description="A few details to help you confirm your visit with the Centre." image="/images/banners/patient-information.jpg"/>
      <section className="section">
        <div className="container">
          <div className="info-grid">
            <article className="info-card"><MapPin/><h3>Location</h3><p>Nyamasaria, along the Kisumu–Nairobi Road, Kisumu County.</p></article>
            <article className="info-card"><Phone/><h3>Contact</h3><p><a href={phoneLink(hospitalConfig.phone)}>{hospitalConfig.phone}</a><br/><a href={phoneLink(hospitalConfig.alternatePhone)}>{hospitalConfig.alternatePhone}</a></p></article>
            <article className="info-card"><Clock3/><h3>Opening hours</h3><p>Public listings conflict. Call to confirm before travelling.</p></article>
            <article className="info-card"><ShieldCheck/><h3>Insurance</h3><p>Provider-panel scope varies. Check your specific policy with your insurer.</p></article>
          </div>
          <div className="faq-section">
            <SectionHeading eyebrow="COMMON QUESTIONS" title="Plan your visit"/>
            {patientQuestions.map(([question, answer]) => <details key={question}><summary>{question}<ChevronRight size={18}/></summary><p>{answer}</p></details>)}
          </div>
          <div className="hours-source-note">
            <p>Opening-hours references are inconsistent: an older social post dated 11 October 2019 mentions 8:00 a.m.–9:00 p.m. daily; a third-party listing says 24 hours. Neither confirms the current schedule.</p>
            <a className="text-link" href="https://x.com/GraysMedCentre/status/1182545886179659776" target="_blank" rel="noreferrer">View the 2019 post <ExternalLink size={15}/></a>
            <a className="text-link" href="https://dima-health.com/listing/grays-medical-centre-kisumu" target="_blank" rel="noreferrer">View third-party listing <ExternalLink size={15}/></a>
          </div>
        </div>
      </section>
    </>
  )
}

function Contact() {
  return (
    <>
      <Seo title="Contact Us" description="Call Grays Medical Centre in Nyamasaria, Kisumu, for current service availability, opening hours and directions."/>
      <PageBanner eyebrow="CONTACT" title="Contact Grays Medical Centre" description="Call to confirm current services, hours, appointments and insurance details." image="/images/banners/contact.jpg"/>
      <section className="section">
        <div className="container contact-grid">
          <div>
            <SectionHeading eyebrow="GET IN TOUCH" title="We can help you plan your visit"/>
            <div className="contact-details">
              <p><strong>Address</strong><span>{hospitalConfig.address}</span></p>
              <p><strong>Telephone</strong><a href={phoneLink(hospitalConfig.phone)}>{hospitalConfig.phone}</a></p>
              <p><strong>Also listed</strong><a href={phoneLink(hospitalConfig.alternatePhone)}>{hospitalConfig.alternatePhone}</a></p>
              <p><strong>Postal</strong><span>P.O. Box 9505-40141, Kisumu (listed in 2024; confirm before sending mail)</span></p>
              <p><strong>Hours</strong><span>{hospitalConfig.openingHours}</span></p>
            </div>
            <CallLinks/>
            <p className="map-disclaimer">The map below is a search for the publicly listed area, not a verified facility pin. Please call to confirm the exact location.</p>
            <a className="text-link" href={hospitalConfig.mapsUrl} target="_blank" rel="noreferrer">Search directions <ExternalLink size={15}/></a>
            <div className="social-contact">
              <a href={hospitalConfig.social.facebook} target="_blank" rel="noreferrer">Facebook <ExternalLink size={15}/></a>
              <a href={hospitalConfig.social.x} target="_blank" rel="noreferrer">X <ExternalLink size={15}/></a>
            </div>
          </div>
          <div className="map-wrap">
            <iframe title="Map search for Grays Medical Centre in Nyamasaria, Kisumu" src="https://www.google.com/maps?q=Grays+Medical+Centre+Nyamasaria+Kisumu+Kenya&output=embed" loading="lazy"/>
          </div>
        </div>
      </section>
    </>
  )
}

function Appointment() {
  return (
    <>
      <Seo title="Appointment Enquiries" description="Call Grays Medical Centre to ask about appointment availability in Kisumu."/>
      <PageBanner eyebrow="APPOINTMENT ENQUIRIES" title="Speak with the Centre" description="Online booking is not verified. Please call to ask about appointments and current availability." image="/images/banners/contact.jpg"/>
      <section className="section">
        <div className="container appointment-layout appointment-enquiry">
          <div>
            <SectionHeading eyebrow="CALL TO ENQUIRE" title="Confirm availability directly"/>
            <p>Our website does not submit appointment requests. Call Grays Medical Centre to discuss appointment arrangements, service availability, opening hours and insurance questions.</p>
            <div className="appointment-help"><Phone/><div><strong>Primary number</strong><a href={phoneLink(hospitalConfig.phone)}>{hospitalConfig.phone}</a></div></div>
            <div className="appointment-help"><Phone/><div><strong>Alternate listed number</strong><a href={phoneLink(hospitalConfig.alternatePhone)}>{hospitalConfig.alternatePhone}</a></div></div>
          </div>
          <div className="appointment-callout">
            <MapPin size={28}/>
            <h3>Planning a visit?</h3>
            <p>Opening-hour and location listings are not fully consistent. Call before travelling to confirm the current details.</p>
            <Link className="button" to="/contact">Contact & Directions <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default function App() {
  return (
    <>
      <Header/>
      <main>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/services" element={<ServicesPage/>}/>
          <Route path="/services/:slug" element={<ServiceDetail/>}/>
          <Route path="/patient-information" element={<PatientInformation/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/appointment" element={<Appointment/>}/>
          <Route path="/departments" element={<Navigate to="/services" replace/>}/>
          <Route path="/doctors" element={<Navigate to="/about" replace/>}/>
          <Route path="/news/*" element={<Navigate to="/" replace/>}/>
          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
      </main>
      <Footer/>
    </>
  )
}
