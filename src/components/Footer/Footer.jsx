import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';
import Icon from '../Icon/Icon';
import './Footer.css';

export default function Footer() {
  const youtube = siteConfig.socials.find((s) => s.label === 'YouTube');
  const facebook = siteConfig.socials.find((s) => s.label === 'Facebook');

  return (
    <footer className="nq-footer">
      <div className="container">
        {/* Main 4-Column Navigation & Info Grid */}
        <div className="nq-footer__grid">
          <div className="nq-footer__brand">
            <Link to="/" className="nq-footer__logo-link">
              <span className="nq-footer__logo-frame">
                <img
                  src={siteConfig.logoSrc}
                  alt={siteConfig.logoAlt}
                  className="nq-footer__logo"
                />
              </span>
              <span className="nq-footer__brand-title">
                Nrityaq <span className="nq-footer__brand-accent">STUDIO</span>
              </span>
            </Link>
            <p className="nq-footer__desc">
              Dance, fitness, and wellness for every age and fitness level.
            </p>
            <div className="nq-footer__icon-row">
              <a href={siteConfig.contact.phoneHref} className="nq-footer__icon-btn" aria-label="Phone">
                <img src="/icons/footer-phone.png" alt="" className="nq-footer__color-icon" />
              </a>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nq-footer__icon-btn"
                aria-label="WhatsApp"
              >
                <img src="/icons/footer-whatsapp.png" alt="" className="nq-footer__color-icon" />
              </a>
              <a href={siteConfig.contact.emailHref} className="nq-footer__icon-btn" aria-label="Email">
                <img src="/icons/footer-gmail.png" alt="" className="nq-footer__color-icon" />
              </a>
              <a
                href={siteConfig.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nq-footer__icon-btn"
                aria-label="Location"
              >
                <img src="/icons/footer-location.png" alt="" className="nq-footer__color-icon" />
              </a>
              <a
                href={youtube?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="nq-footer__icon-btn"
                aria-label="YouTube"
              >
                <img src="/icons/footer-youtube.png" alt="" className="nq-footer__color-icon" />
              </a>
              <a
                href={facebook?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="nq-footer__icon-btn"
                aria-label="Facebook"
              >
                <img src="/icons/footer-facebook.png" alt="" className="nq-footer__color-icon" />
              </a>
            </div>
          </div>

          <div className="nq-footer__col">
            <h3 className="nq-footer__heading">Explore</h3>
            <ul className="nq-footer__list nq-footer__list--two-col">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/facilities">Facilities</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="nq-footer__col">
            <h3 className="nq-footer__heading">Studio Hours</h3>
            <ul className="nq-footer__hours">
              <li>
                <span>Mon – Sat</span>
                <strong>6:00 AM – 9:30 PM</strong>
              </li>
              <li>
                <span>Morning</span>
                <strong>6:00 AM – 10:30 AM</strong>
              </li>
              <li>
                <span>Evening</span>
                <strong>4:30 PM – 9:30 PM</strong>
              </li>
              <li>
                <span>Sunday</span>
                <strong>Workshops &amp; Events</strong>
              </li>
            </ul>
          </div>

          <div className="nq-footer__col">
            <h3 className="nq-footer__heading">Connect</h3>
            <ul className="nq-footer__contact-list">
              <li>
                <img src="/icons/contact-phone.png" alt="" className="nq-footer__custom-icon" />
                <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>
              </li>
              <li>
                <img src="/icons/contact-email.png" alt="" className="nq-footer__custom-icon" />
                <a href={siteConfig.contact.emailHref}>{siteConfig.contact.email}</a>
              </li>
              <li>
                <img src="/icons/contact-location.png" alt="" className="nq-footer__custom-icon" />
                <span>
                  {siteConfig.contact.addressLines[0]}
                  <br />
                  {siteConfig.contact.addressLines[1]}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="nq-footer__bottom">
          <p>© {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</p>
          <button
            type="button"
            className="nq-footer__back-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span>Back to top</span>
            <Icon name="arrow_upward" size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
