import { NavLink } from 'react-router-dom'
import { navigation } from '../data/websiteData'

export function MobileMenu({ open, onNavigate }) {
  return <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation"
    data-open={open} inert={!open}>
    <div className="container-wide">
      {navigation.map(([label, path]) => <NavLink key={path} to={path} end className="mobile-link" onClick={onNavigate}>{label}</NavLink>)}
    </div>
  </nav>
}
