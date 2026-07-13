import { HiOutlineEnvelope } from 'react-icons/hi2'
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa'

const cols = [
  { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
  { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
  { title: 'Resources', links: ['Docs', 'Guides', 'API Reference', 'Support'] },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="navbar__logo"><span className="orbit-dot" /> Orbital</div>
          <p>Growth analytics for ambitious startups.</p>
          <div className="footer__socials">
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedin /></a>
            <a href="#"><FaGithub /></a>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title} className="footer__col">
            <h4>{c.title}</h4>
            <ul>
              {c.links.map((l) => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Orbital Inc. All rights reserved.</span>
        <span className="footer__email"><HiOutlineEnvelope /> hello@orbital.io</span>
      </div>
    </footer>
  )
}
