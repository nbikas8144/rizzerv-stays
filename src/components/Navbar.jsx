import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { hotel, navigation } from '../data/websiteData'
import { AudioControl } from './AudioControl'
import { MobileMenu } from './MobileMenu'

export function Brand({ onClick }) {
  return <Link to="/" className="brand" onClick={onClick}>
    <img className="brand-monogram" src={import.meta.env.BASE_URL + 'images/logo/monogram.webp'} alt="" width="" height="" />
    {/* <span>
      <span className="brand-name">{hotel.name}</span>
      <span className="brand-tag block">{hotel.tagline}</span>
    </span> */}
  </Link>
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)

  useEffect(() => {
    if (!open) return
    function handleEscape(event) {
      if (event.key !== 'Escape') return
      setOpen(false)
      trigger.current.focus()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open])

  return <header className="site-header">
    <div className="container-wide header-inner">
      <Brand onClick={() => setOpen(false)} />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, path]) => <NavLink key={path} to={path} end className="nav-link">{label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <AudioControl />
        <Link to="/rooms" className="button button-gold header-book" onClick={() => setOpen(false)}>Book Your Stay <ArrowUpRight /></Link>
        <button type="button" ref={trigger} className="header-icon mobile-trigger"
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}>
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>
    </div>
    <MobileMenu open={open} onNavigate={() => setOpen(false)} />
  </header>
}
