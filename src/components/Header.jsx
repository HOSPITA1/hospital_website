import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { hospitalConfig } from '../config/hospitalConfig'

export default function Header() {
  const [open, setOpen] = useState(false)
  const links = [
    ['Home', '/'], ['About Us', '/about'], ['Services', '/services'],
    ['Departments', '/departments'], ['Our Doctors', '/doctors'],
    ['Patient Information', '/patient-information'], ['News', '/news'], ['Contact', '/contact'],
  ]
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Trusted care, close to home</span>
          <div><a href={`tel:${hospitalConfig.emergency}`}><Phone size={15}/> Emergency: {hospitalConfig.emergency}</a></div>
        </div>
      </div>
      <header className="header">
        <div className="container nav-wrap">
          <Link className="brand" to="/" onClick={() => setOpen(false)}>
            <img src={hospitalConfig.logo} alt="" />
            <div><strong>{hospitalConfig.shortName}</strong><span>HOSPITAL</span></div>
          </Link>
          <button className="menu-button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>
                {label}{label === 'About Us' || label === 'Services' ? <ChevronDown size={14}/> : null}
              </NavLink>
            ))}
            <Link className="button nav-appointment" to="/appointment" onClick={() => setOpen(false)}>Book Appointment</Link>
          </nav>
        </div>
      </header>
    </>
  )
}
