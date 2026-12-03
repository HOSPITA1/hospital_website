import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { ArrowRight, Award, CalendarCheck, ChevronRight, Clock3, HeartPulse, Hospital, ShieldCheck, Stethoscope, Users } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import AppointmentForm from './components/AppointmentForm'
import { DoctorCard, PageBanner, ServiceCard } from './components/Cards'
import { hospitalConfig } from './config/hospitalConfig'
import { departments, doctors, news, services, testimonials } from './data/content'
import './App.css'

function Seo({ title, description }) {
  const location = useLocation()
  useEffect(() => {
    document.title = `${title} | ${hospitalConfig.name}`
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta) }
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
  return <div className={`section-heading ${align === 'center' ? 'center' : ''}`}><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function Home() {
  const [testimonial, setTestimonial] = useState(0)
  return <>
    <Seo title="Home" description="CityCare Hospital provides compassionate emergency, inpatient and specialist healthcare."/>
    <section className="hero"><div className="hero-overlay"></div><div className="container hero-content"><div className="hero-copy"><span className="hero-kicker">COMPASSIONATE CARE. CLINICAL EXCELLENCE.</span><h1>Your Health,<br/><em>Our Priority</em></h1><p>Modern healthcare, trusted specialists and personalised support for every stage of your family's health.</p><div className="hero-actions"><Link className="button" to="/appointment">Book Appointment <ArrowRight size={17}/></Link><a className="button emergency-button" href={`tel:${hospitalConfig.emergency}`}>Emergency: {hospitalConfig.emergency}</a></div></div></div></section>
    <section className="highlights"><div className="container highlight-grid">
      {[['Emergency Care', 'Around-the-clock response', HeartPulse], ['Experienced Doctors', 'Specialist-led expertise', Stethoscope], ['Modern Facilities', 'Advanced diagnostic care', Hospital], ['Patient-Centred', 'Respectful, personalised care', Users]].map(([title, text, Icon]) => <div className="highlight" key={title}><div className="highlight-icon"><Icon/></div><div><h3>{title}</h3><p>{text}</p></div></div>)}
    </div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="WHAT WE OFFER" title="Our Medical Services" text="Comprehensive healthcare services designed around your needs." align="center"/><div className="services-grid">{services.slice(0, 6).map(service => <ServiceCard service={service} key={service.name}/>)}</div><div className="center-action"><Link className="button button-outline" to="/services">View All Services <ArrowRight size={17}/></Link></div></div></section>
    <section className="section about-preview"><div className="container about-grid"><div className="about-image"><img src="/images/banners/hospital-hero.jpg" alt="CityCare Hospital team in a bright clinical environment" loading="lazy"/><div className="experience-badge"><strong>20+</strong><span>Years of care</span></div></div><div className="about-copy"><SectionHeading eyebrow="ABOUT CITYCARE" title="Healthcare with a human touch"/><p>CityCare Hospital brings together skilled clinicians, modern facilities and a commitment to treating every patient with respect and compassion.</p><div className="mission-list"><div><strong>Our Mission</strong><p>To provide safe, accessible and personalised healthcare.</p></div><div><strong>Our Vision</strong><p>To be a trusted healthcare partner for our community.</p></div></div><Link className="button" to="/about">Learn More <ArrowRight size={17}/></Link></div></div></section>
    <section className="section why-us"><div className="container why-grid"><div><SectionHeading eyebrow="WHY CHOOSE US" title="Care you can trust" text="Our teams combine clinical expertise with a welcoming, reassuring experience."/><div className="why-list">{['Experienced specialists', 'Modern, purpose-built infrastructure', 'Qualified healthcare professionals', 'Strong patient safety standards', 'Consistent quality of care'].map(item => <div key={item}><ShieldCheck/><span>{item}</span></div>)}</div></div><div className="why-image"><img src="/images/departments/orthopaedics.jpg" alt="Doctor consulting with a patient" loading="lazy"/></div></div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="MEET OUR TEAM" title="Experienced medical specialists" text="Our specialist doctors work together to deliver coordinated, thoughtful care." align="center"/><div className="doctors-grid">{doctors.map(doctor => <DoctorCard doctor={doctor} key={doctor.name}/>)}</div></div></section>
    <section className="section testimonial-section"><div className="container testimonial-layout"><SectionHeading eyebrow="PATIENT STORIES" title="What our patients say"/><div className="testimonial-card"><span className="quote-mark">“</span><blockquote>{testimonials[testimonial].quote}</blockquote><div className="testimonial-person"><div className="avatar">{testimonials[testimonial].name[0]}</div><div><strong>{testimonials[testimonial].name}</strong><span>{testimonials[testimonial].detail}</span></div></div><div className="testimonial-controls">{testimonials.map((item, index) => <button key={item.name} aria-label={`View testimonial ${index + 1}`} className={testimonial === index ? 'active' : ''} onClick={() => setTestimonial(index)}/>)}</div></div></div></section>
    <section className="appointment-cta"><div className="container appointment-cta-inner"><div><span>READY WHEN YOU ARE</span><h2>Book Your Appointment Today</h2><p>Find the right specialist and request a convenient appointment time.</p></div><div><Link className="button" to="/appointment">Book Appointment <CalendarCheck size={17}/></Link><a href={`tel:${hospitalConfig.phone}`}><PhoneIcon/> {hospitalConfig.phone}</a></div></div></section>
  </>
}
function PhoneIcon(){ return <Clock3 size={17}/> }

function About() { return <><Seo title="About Us" description="Learn about CityCare Hospital's history, values and clinical leadership."/><PageBanner eyebrow="ABOUT US" title="Care built around people" description="Discover the people, purpose and principles behind CityCare Hospital." image="/images/services/inpatient.jpg"/><section className="section"><div className="container content-grid"><div><SectionHeading eyebrow="OUR HOSPITAL" title="A trusted partner for lifelong health"/><p>CityCare Hospital is a modern healthcare centre committed to delivering safe, accessible and patient-centred care. Our multidisciplinary teams work together to support patients and families with clarity and compassion.</p><p>We combine a welcoming environment with advanced clinical resources, while keeping respect, dignity and communication at the centre of every interaction.</p></div><img className="rounded-image" src="/images/banners/hospital-interior.jpg" alt="Modern CityCare Hospital interior" loading="lazy"/></div></section><section className="section soft-section" id="values"><div className="container values-grid">{[['Our Mission','To deliver safe, accessible and personalised healthcare to every patient.'],['Our Vision','To be a trusted healthcare partner recognised for quality and compassion.'],['Our Values','Respect, integrity, teamwork, excellence and patient safety.']].map(([title,text]) => <article className="value-card" key={title}><Award/><h3>{title}</h3><p>{text}</p></article>)}</div></section></> }

function ServicesPage() { return <><Seo title="Our Services" description="Explore CityCare Hospital medical and support services."/><PageBanner eyebrow="OUR SERVICES" title="Complete care for every need" image="/images/services/radiology.jpg"/><section className="section"><div className="container"><div className="services-grid">{services.map(service => <ServiceCard service={service} key={service.name}/>)}</div></div></section></> }

function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find(item => item.slug === slug)
  if (!service) return <Navigate to="/services" replace />
  return <>
    <Seo title={service.name} description={service.description}/>
    <PageBanner eyebrow="MEDICAL SERVICE" title={service.name} description={service.description} image={service.image}/>
    <section className="section">
      <div className="container service-detail-layout">
        <div className="service-detail-main">
          <SectionHeading eyebrow="ABOUT THIS SERVICE" title="Care designed around you"/>
          <p className="service-overview">{service.overview}</p>
          <div className="service-feature-grid">
            {service.highlights.map(item => <div className="service-feature" key={item}><ShieldCheck size={20}/><span>{item}</span></div>)}
          </div>
        </div>
        <aside className="service-detail-aside">
          <img src={service.image} alt={`${service.name} at CityCare Hospital`} loading="lazy"/>
          <div>
            <span>Prepare for your visit</span>
            <p>{service.preparation}</p>
            <Link className="button" to="/appointment">Request Appointment <CalendarCheck size={17}/></Link>
          </div>
        </aside>
      </div>
    </section>
    <section className="section service-detail-cta">
      <div className="container">
        <div><span>NEED HELP?</span><h2>Speak with our patient services team</h2></div>
        <div><Link className="button" to="/appointment">Book Your Visit <ArrowRight size={17}/></Link><a href={`tel:${hospitalConfig.phone}`}>{hospitalConfig.phone}</a></div>
      </div>
    </section>
  </>
}

function DepartmentsPage() { return <><Seo title="Departments" description="Explore medical departments and specialist teams at CityCare Hospital."/><PageBanner eyebrow="DEPARTMENTS" title="Specialist care, coordinated" image="/images/banners/departments-banner.jpg"/><section className="section"><div className="container department-list">{departments.map((department, index) => <article className="department-row" key={department.name}><img src={department.image} alt={`${department.name} department`} loading="lazy"/><div><span>0{index + 1}</span><h2>{department.name}</h2><p>{department.description}</p><div className="department-tags">{department.services.map(item => <span key={item}>{item}</span>)}</div><p className="specialists">Specialists: {department.specialists.join(', ')}</p><Link className="text-link" to="/appointment">Request an appointment <ArrowRight size={16}/></Link></div></article>)}</div></section></> }

function DoctorsPage() { return <><Seo title="Our Doctors" description="Meet the medical specialists at CityCare Hospital."/><PageBanner eyebrow="OUR DOCTORS" title="Expertise you can trust" image="/images/banners/doctors-banner.jpg"/><section className="section"><div className="container"><div className="doctors-grid large">{doctors.map(doctor => <DoctorCard doctor={doctor} key={doctor.name}/>)}</div></div></section></> }

function PatientInformation() { const faqs=[['What are the visiting hours?','General visiting hours are 10:00 AM–8:00 PM daily. Times may vary for specialist or intensive care areas.'],['How do I prepare for admission?','Please bring identification, insurance information, a medication list and any relevant referral documents.'],['What payment options are available?','We accept major cards and approved insurance plans. Please confirm coverage with our patient services team.'],['How can I get a copy of my discharge report?','Your treating team will explain the discharge process. Copies can be requested through patient records.']]; return <><Seo title="Patient Information" description="Practical information for patients and visitors to CityCare Hospital."/><PageBanner eyebrow="PATIENT INFORMATION" title="Everything you need to know" image="/images/banners/patient-information.jpg"/><section className="section"><div className="container info-grid">{[['Visiting Hours','General visiting: 10:00 AM–8:00 PM. Please check with individual departments before arrival.'],['Admission','Bring identification, referral documents, insurance details and an updated medication list.'],['Discharge','Your care team will explain medications, follow-up appointments and ongoing support before leaving.'],['Patient Rights','Every patient has the right to dignity, privacy, clear information and respectful participation in care.']].map(([title,text]) => <article className="info-card" key={title}><Clock3/><h3>{title}</h3><p>{text}</p></article>)}</div><div className="faq-section"><SectionHeading eyebrow="FAQ" title="Frequently asked questions"/>{faqs.map(([q,a]) => <details key={q}><summary>{q}<ChevronRight size={18}/></summary><p>{a}</p></details>)}</div></section></> }

function NewsPage() { return <><Seo title="News & Updates" description="Health education and hospital updates from CityCare Hospital."/><PageBanner eyebrow="NEWS & UPDATES" title="Health news and hospital stories" image="/images/news/news-banner.jpg"/><section className="section"><div className="container news-grid">{news.map(article => <article className="news-card" key={article.id}><img src={article.image} alt="" loading="lazy"/><div><span>{article.category}</span><small>{article.date}</small><h3>{article.title}</h3><p>{article.excerpt}</p><Link className="text-link" to={`/news/${article.id}`}>Read Article <ArrowRight size={16}/></Link></div></article>)}</div></section></> }
function NewsArticle() { const { id } = useParams(); const article = news.find(item => item.id === id) || news[0]; return <><Seo title={article.title} description={article.excerpt}/><PageBanner eyebrow={article.category} title={article.title} description={article.date} image={article.image}/><section className="section"><div className="container article-content"><p className="article-lead">{article.excerpt}</p><p>Good health is shaped by everyday choices, informed decisions and access to the right support. CityCare Hospital is committed to sharing practical, understandable information that helps patients and families make confident choices.</p><p>Our clinical teams encourage everyone to speak with a qualified healthcare professional about symptoms or concerns and to attend regular, appropriate health checks.</p><Link className="button button-outline" to="/news">Back to News</Link></div></section></> }

function Contact() { return <><Seo title="Contact Us" description="Contact CityCare Hospital or find directions and opening information."/><PageBanner eyebrow="CONTACT US" title="We're here to help" image="/images/banners/contact.jpg"/><section className="section"><div className="container contact-grid"><div><SectionHeading eyebrow="GET IN TOUCH" title="Contact CityCare Hospital"/><div className="contact-details"><p><strong>Address</strong>{hospitalConfig.address}</p><p><strong>Telephone</strong>{hospitalConfig.phone}</p><p><strong>Email</strong>{hospitalConfig.email}</p><p><strong>Emergency</strong>{hospitalConfig.emergency}</p><p><strong>Hours</strong>{hospitalConfig.openingHours}</p></div></div><form className="contact-form" onSubmit={event => event.preventDefault()}><h3>Send an enquiry</h3><div className="form-grid"><label>Full name *<input required placeholder="Your name"/></label><label>Email address *<input required type="email" placeholder="you@example.com"/></label></div><label>Phone number<input type="tel" placeholder="+1 (555) 000-0000"/></label><label>Message *<textarea required rows="5" placeholder="How can we help?"/></label><button className="button" type="submit">Send Message</button></form></div><div className="map-wrap"><iframe title="CityCare Hospital map" src="https://www.google.com/maps?q=125+Health+Avenue&output=embed" loading="lazy"/></div></section></> }

function Appointment() { return <><Seo title="Book Appointment" description="Request an appointment with a CityCare Hospital specialist."/><PageBanner eyebrow="BOOK APPOINTMENT" title="Request an appointment" image="/images/departments/orthopaedics.jpg"/><section className="section"><div className="container appointment-layout"><aside><SectionHeading eyebrow="PATIENT SERVICES" title="Let us help you find the right care"/><p>Complete the form and our patient services team will contact you to confirm availability.</p><div className="appointment-help"><PhoneIcon/><div><strong>Call us</strong><span>{hospitalConfig.phone}</span></div></div><div className="appointment-help"><Clock3/><div><strong>Opening hours</strong><span>{hospitalConfig.openingHours}</span></div></div></aside><AppointmentForm/></div></section></> }

export default function App() {
  return <><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<ServicesPage/>}/><Route path="/services/:slug" element={<ServiceDetail/>}/><Route path="/departments" element={<DepartmentsPage/>}/><Route path="/doctors" element={<DoctorsPage/>}/><Route path="/patient-information" element={<PatientInformation/>}/><Route path="/news" element={<NewsPage/>}/><Route path="/news/:id" element={<NewsArticle/>}/><Route path="/contact" element={<Contact/>}/><Route path="/appointment" element={<Appointment/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main><Footer/></>
}
