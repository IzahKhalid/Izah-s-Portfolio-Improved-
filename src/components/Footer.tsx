import { profile } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__name">{profile.name}</p>
        <p className="footer__note">Designed & built with intention.</p>
        <p className="footer__copy">© {year} — All rights reserved.</p>
      </div>
      <div className="footer__mark" aria-hidden="true">
        IK
      </div>
    </footer>
  )
}
