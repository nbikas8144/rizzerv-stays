import { Link } from 'react-router-dom'
import { hotel, navigation } from '../data/websiteData'
import { Brand } from './Navbar'

const footerLinks = [
  ['Contact us', '/contact'],
  ['Privacy policy', '/privacy'],
  ['Terms & conditions', '/terms'],
  ['Cancellation policy', '/cancellation'],
]

export function Footer() {
  return <footer className="site-footer">
    <div className="container-wide footer-grid">
      <div>
        <Brand />
        <p className="mt-6 max-w-64">Your comfort is our priority. Experience a relaxing and memorable stay in Bhubaneswar.</p>
      </div>
      <div>
        <h4>Discover</h4>
        <div className="footer-links">{navigation.slice(1, 5).map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}</div>
      </div>
      <div>
        <h4>Good to know</h4>
        <div className="footer-links">{footerLinks.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}</div>
      </div>
      <div>
        <h4>Visit &amp; connect</h4>
        <p>{hotel.address}</p>
        <a href={hotel.phoneHref}>{hotel.phone}</a><br />
        <a href={'mailto:' + hotel.email}>{hotel.email}</a>
      </div>
    </div>
    <div className="container-wide footer-bottom">
      <span>© {new Date().getFullYear()} {hotel.name}. All rights reserved.</span>
      <span>Bhubaneswar, Odisha · Luxury &amp; Comfort</span>
    </div>
  </footer>
}
