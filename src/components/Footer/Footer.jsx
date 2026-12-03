import { profile } from '../../data/portfolio'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>React · GSAP · Node.js · Express · MongoDB · MySQL</span>
      </div>
    </footer>
  )
}
