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

function AssuranceSection() {
  const commitments = [
    ['Dignity and respect', 'We will listen to patients and treat each person with dignity, courtesy and respect.'],
    ['Clear explanations', 'We will explain clinical findings, care options, relevant costs and next steps in language patients can understand.'],
    ['Informed choices', 'Before a procedure, including theatre care, we will discuss the plan, preparation, relevant risks and consent.'],
    ['Continuity of care', 'We will provide guidance on follow-up, recovery and referral when another level of care is needed.'],
  ]

  return (
    <section className="section assurance-section" id="care-assurance">
      <div className="container">
        <SectionHeading eyebrow="OUR PATIENT CARE ASSURANCE" title="Respect, clarity and accountability" text="Our commitment is to make every stage of care understandable, respectful and centred on the patient." align="center"/>
        <p className="assurance-statement">At Grays Medical Centre, our assurance is to treat every patient with dignity, protect confidentiality, listen with care and explain each step in clear language. Before treatment or a theatre procedure, we will discuss the proposed plan, preparation, relevant risks, consent, expected costs and insurer requirements. We will explain follow-up and help patients understand the next step when specialist or higher-level care is needed. Care decisions are based on clinical assessment; outcomes differ by person, and no ethical provider can guarantee a particular result.</p>
        <div className="assurance-grid">
          {commitments.map(([title, text]) => <article className="assurance-card" key={title}><ShieldCheck/><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>
  )
}

function Home() {
  const serviceIcons = [Stethoscope, BedDouble, Activity, Microscope, Building2]

  return (
    <>
      <Seo title="Home" description="Grays Medical Centre in Nyamasaria, Kisumu provides outpatient and inpatient care, physiotherapy, laboratory and diagnostic services, and theatre-based surgical care."/>
      <section className="hero">
        <img className="hero-image" src="/images/banners/grays-medical-centre-exterior.png" alt="Exterior of Grays Medical Centre in Nyamasaria, Kisumu." fetchPriority="high"/>
        <div className="hero-overlay"/>
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="hero-kicker">NYAMASARIA · KISUMU</span>
            <h1>Excellent Care<br/><em>Closer Home</em></h1>
            <p>Grays Medical Centre provides outpatient and inpatient care, physiotherapy, laboratory and diagnostic services, and theatre-based surgical care in Nyamasaria, Kisumu.</p>
            <div className="hero-actions">
              <a className="button" href={phoneLink(hospitalConfig.phone)}>Call the Centre <Phone size={17}/></a>
              <Link className="button emergency-button" to="/services">Explore Services <ArrowRight size={17}/></Link>
            </div>
            <span className="hero-image-note">Grays Medical Centre · Nyamasaria, Kisumu</span>
          </div>
        </div>
      </section>

      <section className="highlights" aria-label="Grays Medical Centre services">
        <div className="container highlight-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[index]
            return (
              <Link className="highlight" to={`/services/${service.slug}`} key={service.slug}>
                <div className="highlight-icon"><Icon/></div>
                <div><h3>{service.name}</h3><p>{service.summary}</p></div>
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
            <p>The Centre’s tagline is “Excellent Care Closer Home.” SHA lists Grays Medical Centre Limited as a private Level 3B facility in Kisumu.</p>
            <Link className="button" to="/about">About the Centre <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="OUR SERVICES" title="Care from assessment through recovery" text="Outpatient consultations, inpatient care, physiotherapy, laboratory and diagnostic services, and surgical care in our theatre." align="center"/>
          <div className="services-grid">{services.map(service => <ServiceCard service={service} key={service.slug}/>)}</div>
          <p className="image-disclaimer">Service photographs are illustrative. Contact the Centre for procedure lists, clinic times and appointment arrangements.</p>
        </div>
      </section>

      <AssuranceSection/>

      <section className="facility-strip">
        <div className="container facility-strip-inner">
          <div><span>FACILITY REGISTRATION</span><h2>Private Level 3B · Kisumu</h2><p>SHA facility listing · KMPDC registration 016219.</p></div>
          <Link className="button button-light" to="/about#facility-records">View public records <ArrowRight size={17}/></Link>
        </div>
      </section>

      <section className="appointment-cta">
        <div className="container appointment-cta-inner">
          <div><span>CONTACT THE CENTRE</span><h2>We’re here to help</h2><p>Ask about opening hours, appointment arrangements and insurance coverage.</p></div>
          <CallLinks/>
        </div>
      </section>
    </>
  )
}

function About() {
  return (
    <>
      <Seo title="About Us" description="Learn about Grays Medical Centre in Nyamasaria, Kisumu, its care commitments and facility registrations."/>
      <PageBanner eyebrow="ABOUT GRAYS" title="Grays Medical Centre" description="Excellent Care Closer Home · Nyamasaria, Kisumu" image="/images/services/inpatient.jpg"/>
      <section className="section">
        <div className="container content-grid">
          <div>
            <SectionHeading eyebrow="OUR LOCATION" title="Serving Nyamasaria, Kisumu"/>
            <p>Grays Medical Centre is in Nyamasaria, Kolwa Central, Kisumu East, along the Kisumu–Nairobi Road. Its Google Maps Plus Code is VQMP+9V, and its tagline is “Excellent Care Closer Home.”</p>
            <p>The Centre provides outpatient and inpatient care, physiotherapy, laboratory and diagnostic services, and theatre-based surgical care. It is open 24 hours daily.</p>
            <CallLinks/>
          </div>
          <img className="rounded-image" src="/images/banners/hospital-interior.jpg" alt="Illustrative healthcare interior; not confirmed as a Grays Medical Centre facility" loading="lazy"/>
        </div>
      </section>
      <AssuranceSection/>
      <section className="section soft-section" id="facility-records">
        <div className="container">
          <SectionHeading eyebrow="REGISTRATION & PARTNERS" title="Facility and laboratory records" text="Key registration and provider details for Grays Medical Centre."/>
          <div className="values-grid records-grid">
            <article className="value-card">
              <Building2/>
              <h3>SHA facility listing</h3>
              <p>SHA’s 2026 contracted-facility listing identifies Grays Medical Centre Limited as a private Level 3B facility in Kisumu. The record shows KMPDC registration 016219, SHA facility ID FID-42-105372-9 and contract CN-21554.</p>
              <a className="text-link" href="https://sha.go.ke/wp-content/uploads/2026/10/SHIF-Contracted-Facilities-2024-2026.pdf" target="_blank" rel="noreferrer">View SHA listing <ExternalLink size={15}/></a>
            </article>
            <article className="value-card">
              <Microscope/>
              <h3>KMLTTB laboratory entry</h3>
              <p>The KMLTTB 2026 register lists “GRAYS MEDICAL CENTRE KISUMU” as a Class E laboratory, active through 31 December 2026. The Centre’s laboratory and diagnostic services support clinical assessment and treatment decisions.</p>
              <a className="text-link" href="https://kmlttb.org/labsverification/view_record.php?id=1572" target="_blank" rel="noreferrer">View register record <ExternalLink size={15}/></a>
            </article>
            <article className="value-card">
              <ShieldCheck/>
              <h3>Insurance provider panels</h3>
              <p>CIC provider panels include Grays Medical Centre. Coverage and service categories depend on the specific policy, so confirm your benefits with CIC and the Centre before treatment.</p>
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
      <Seo title="Services" description="Explore outpatient and inpatient care, physiotherapy, laboratory and diagnostic services, and theatre-based surgical care at Grays Medical Centre."/>
      <PageBanner eyebrow="SERVICES" title="Care for every stage" description="Outpatient consultations, inpatient care, rehabilitation, diagnostics and theatre-based procedures." image="/images/services/radiology.jpg"/>
      <section className="section">
        <div className="container">
          <div className="services-grid">{services.map(service => <ServiceCard service={service} key={service.slug}/>)}</div>
          <p className="image-disclaimer">Photographs are illustrative. Contact the Centre for procedure lists, clinic times and appointment arrangements.</p>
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
      <PageBanner eyebrow="SERVICE INFORMATION" title={service.name} description={service.description} image={service.image}/>
      <section className="section">
        <div className="container service-detail-layout">
          <div className="service-detail-main">
            <SectionHeading eyebrow="ABOUT THIS SERVICE" title="Care planned around your needs"/>
            <p className="service-overview">{service.overview}</p>
            <div className="service-feature-grid">{service.highlights.map(item => <div className="service-feature" key={item}><ShieldCheck size={20}/><span>{item}</span></div>)}</div>
            <div className="notice-box"><strong>Before your visit</strong><p>{service.visitInfo}</p></div>
            {service.sourceUrl && <a className="text-link source-link" href={service.sourceUrl} target="_blank" rel="noreferrer">{service.sourceLabel} <ExternalLink size={15}/></a>}
          </div>
          <aside className="service-detail-aside">
            <img src={service.image} alt={`Illustrative image for ${service.name}`} loading="lazy"/>
            <div>
              <span>For current information</span>
              <p>Call Grays Medical Centre about clinic times, procedure arrangements, fees, referrals and insurer cover.</p>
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
  ['Where is Grays Medical Centre?', 'Grays Medical Centre is in Nyamasaria, Kolwa Central, Kisumu East, Kisumu County. The Google Maps Plus Code is VQMP+9V.'],
  ['What are the opening hours?', 'The Google Maps listing shows Grays Medical Centre as open 24 hours daily. Call the Centre if you need to confirm arrangements for a specific service or appointment.'],
  ['Which services are available?', 'Grays Medical Centre provides outpatient and inpatient care, physiotherapy, laboratory and diagnostic services, and theatre-based surgical care. Contact the Centre for specific procedure lists, clinic times and appointment arrangements.'],
  ['Can I use my insurance?', 'Grays Medical Centre is included in CIC provider panels. Benefits depend on your specific policy and service, so confirm cover with CIC and the Centre before treatment.'],
  ['Can I book online?', 'This website does not provide online appointment booking. Please call either published phone number to arrange an appointment.'],
]

function PatientInformation() {
  return (
    <>
      <Seo title="Patient Information" description="Contact, hours, service and insurance information for patients visiting Grays Medical Centre in Kisumu."/>
      <PageBanner eyebrow="PATIENT INFORMATION" title="Before you visit" description="Contact, opening hours, insurance and service information for patients." image="/images/banners/patient-information.jpg"/>
      <section className="section">
        <div className="container">
          <div className="info-grid">
            <article className="info-card"><MapPin/><h3>Location</h3><p>Nyamasaria, Kolwa Central, Kisumu East. Plus Code VQMP+9V.</p></article>
            <article className="info-card"><Phone/><h3>Contact</h3><p><a href={phoneLink(hospitalConfig.phone)}>{hospitalConfig.phone}</a><br/><a href={phoneLink(hospitalConfig.alternatePhone)}>{hospitalConfig.alternatePhone}</a></p></article>
            <article className="info-card"><Clock3/><h3>Opening hours</h3><p>Open 24 hours, daily.</p></article>
            <article className="info-card"><ShieldCheck/><h3>Insurance</h3><p>Provider-panel scope varies. Check your specific policy with your insurer.</p></article>
          </div>
          <div className="faq-section">
            <SectionHeading eyebrow="COMMON QUESTIONS" title="Plan your visit"/>
            {patientQuestions.map(([question, answer]) => <details key={question}><summary>{question}<ChevronRight size={18}/></summary><p>{answer}</p></details>)}
          </div>
          <div className="hours-source-note"><p>The Google Maps listing shows the Centre as open 24 hours daily.</p><a className="text-link" href={hospitalConfig.mapsUrl} target="_blank" rel="noreferrer">View Grays Medical Centre on Google Maps <ExternalLink size={15}/></a></div>
        </div>
      </section>
    </>
  )
}

function Contact() {
  return (
    <>
      <Seo title="Contact Us" description="Call Grays Medical Centre in Nyamasaria, Kisumu, for current service availability, opening hours and directions."/>
      <PageBanner eyebrow="CONTACT" title="Contact Grays Medical Centre" description="Call us about opening hours, appointments and insurance details." image="/images/banners/contact.jpg"/>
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
            <p className="map-disclaimer">Grays Medical Centre, Nyamasaria · Plus Code VQMP+9V.</p>
            <a className="text-link" href={hospitalConfig.mapsUrl} target="_blank" rel="noreferrer">Search directions <ExternalLink size={15}/></a>
            <div className="social-contact">
              <a href={hospitalConfig.social.facebook} target="_blank" rel="noreferrer">Facebook <ExternalLink size={15}/></a>
              <a href={hospitalConfig.social.x} target="_blank" rel="noreferrer">X <ExternalLink size={15}/></a>
            </div>
          </div>
          <div className="map-wrap">
            <iframe title="Map showing Grays Medical Centre at Plus Code VQMP+9V in Kisumu" src="https://www.google.com/maps?q=VQMP%2B9V%20Kisumu%20Kenya&output=embed" loading="lazy"/>
          </div>
        </div>
      </section>
    </>
  )
}

function Appointment() {
  return (
    <>
      <Seo title="Appointment Enquiries" description="Call Grays Medical Centre in Kisumu to arrange an appointment."/>
      <PageBanner eyebrow="APPOINTMENT ENQUIRIES" title="Speak with the Centre" description="Call Grays Medical Centre to arrange an appointment." image="/images/banners/contact.jpg"/>
      <section className="section">
        <div className="container appointment-layout appointment-enquiry">
          <div>
            <SectionHeading eyebrow="CALL TO ENQUIRE" title="Confirm availability directly"/>
            <p>Call Grays Medical Centre to arrange an appointment and discuss clinic times, opening hours or insurance questions. Online appointment requests are not submitted through this website.</p>
            <div className="appointment-help"><Phone/><div><strong>Primary number</strong><a href={phoneLink(hospitalConfig.phone)}>{hospitalConfig.phone}</a></div></div>
            <div className="appointment-help"><Phone/><div><strong>Alternate listed number</strong><a href={phoneLink(hospitalConfig.alternatePhone)}>{hospitalConfig.alternatePhone}</a></div></div>
          </div>
          <div className="appointment-callout">
            <MapPin size={28}/>
            <h3>Planning a visit?</h3>
            <p>The Centre is open 24 hours daily and is located at Plus Code VQMP+9V, Nyamasaria, Kisumu.</p>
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
