import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { hospitalConfig } from '../config/hospitalConfig'
import { services } from '../data/content'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const headerRef = useRef(null)
  const location = useLocation()
  const links = [
    ['Departments', '/departments'], ['Our Doctors', '/doctors'],
    ['Patient Information', '/patient-information'], ['News', '/news'], ['Contact', '/contact'],
  ]
  const serviceLinks = [
    ...services.filter(({ slug }) => ['outpatient-services', 'maternity-newborn', 'emergency-care', 'radiology-imaging'].includes(slug)),
  ]
  const closeNavigation = () => {
    setOpenDropdown(null)
    setMobileOpen(false)
  }

  useEffect(() => {
    if (!openDropdown) return undefined

    const closeOnOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpenDropdown(null)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setMobileOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [openDropdown])

  const renderDropdown = (id, label, active, items) => {
    const isOpen = openDropdown === id
    const menuId = `${id}-navigation-dropdown`
    return (
      <div className={`nav-dropdown${active ? ' active' : ''}${isOpen ? ' expanded' : ''}`} key={id}>
        <button
          className="nav-dropdown-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={() => setOpenDropdown(isOpen ? null : id)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              setOpenDropdown(id)
              requestAnimationFrame(() => document.querySelector(`#${menuId} a`)?.focus())
            }
          }}
        >
          {label}<ChevronDown size={14} aria-hidden="true"/>
        </button>
        {isOpen && (
          <div className="nav-dropdown-panel" id={menuId}>
            {items.map(({ label: itemLabel, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/about' || to === '/services'}
                onClick={closeNavigation}
                className={({ isActive }) => isActive ? 'active' : ''}
              >
                {itemLabel}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Trusted care, close to home</span>
          <div><a href={`tel:${hospitalConfig.emergency}`}><Phone size={15}/> Emergency: {hospitalConfig.emergency}</a></div>
        </div>
      </div>
      <header className="header" ref={headerRef}>
        <div className="container nav-wrap">
          <Link className="brand" to="/" onClick={closeNavigation}>
            <img src={hospitalConfig.logo} alt="" />
            <div><strong>{hospitalConfig.shortName}</strong><span>HOSPITAL</span></div>
          </Link>
          <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={mobileOpen} aria-controls="main-navigation" onClick={() => {
            setMobileOpen(!mobileOpen)
            setOpenDropdown(null)
          }}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
          <nav className={mobileOpen ? 'nav open' : 'nav'} id="main-navigation" aria-label="Main navigation">
            <NavLink to="/" end onClick={closeNavigation} className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
            {renderDropdown('about', 'About Us', location.pathname === '/about', [
              { label: 'About CityCare', to: '/about' },
              { label: 'Mission & Values', to: '/about#values' },
            ])}
            {renderDropdown('services', 'Services', location.pathname.startsWith('/services'), [
              { label: 'All Services', to: '/services' },
              ...serviceLinks.map(({ name, slug }) => ({ label: name, to: `/services/${slug}` })),
            ])}
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} onClick={closeNavigation} className={({ isActive }) => isActive ? 'active' : ''}>
                {label}
              </NavLink>
            ))}
            <Link className="button nav-appointment" to="/appointment" onClick={closeNavigation}>Book Appointment</Link>
          </nav>
        </div>
      </header>
    </>
  )
}
