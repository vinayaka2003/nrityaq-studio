import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import { EDITORIAL_EASE } from '../Motion/MotionPrimitives';
import './Navbar.css';

const NAV_ITEMS = [{ label: 'Home', to: '/' }, ...siteConfig.navLinks];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [inHero, setInHero] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setInHero(pathname === '/' && y < window.innerHeight - 90);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`nq-navbar ${scrolled ? 'nq-navbar--scrolled' : ''} ${
        inHero ? 'nq-navbar--hero' : ''
      }`}
    >
      <div className="nq-navbar__shell">
        <div className="nq-capsule">
          <Link to="/" className="nq-navbar__brand" aria-label="Nrityaq Studio Home">
            <span className="nq-navbar__logo-frame">
              <img
                src={siteConfig.logoSrc}
                alt={siteConfig.logoAlt}
                className="nq-navbar__logo"
              />
            </span>
            <span className="nq-navbar__name">
              NRITYAQ <span className="nq-navbar__name-accent">STUDIO</span>
            </span>
          </Link>

          <nav className="nq-navbar__nav" aria-label="Primary navigation">
            <ul className="nq-navbar__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `nq-navbar__link ${isActive ? 'is-active' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="nq-nav-underline"
                            className="nq-navbar__underline"
                            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nq-navbar__actions">
            <Link to="/contact" className="nq-navbar__cta">
              Enquire Now
            </Link>
          </div>

          <button
            type="button"
            className="nq-navbar__toggle"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <Icon name={drawerOpen ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="nq-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              className="nq-drawer"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
            >
              <div className="nq-drawer__top">
                <span className="eyebrow">{siteConfig.tagline}</span>
                <button
                  type="button"
                  className="nq-drawer__close"
                  aria-label="Close navigation menu"
                  onClick={() => setDrawerOpen(false)}
                >
                  <Icon name="close" size={24} />
                </button>
              </div>
              <motion.nav
                className="nq-drawer__nav"
                aria-label="Mobile navigation"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
                }}
              >
                {NAV_ITEMS.map((item) => (
                  <motion.div
                    key={item.to}
                    variants={{
                      hidden: { opacity: 0, x: 18 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.32, ease: EDITORIAL_EASE },
                      },
                    }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `nq-drawer__link ${isActive ? 'is-active' : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
              </motion.nav>
              <div className="nq-drawer__footer">
                <Button to="/contact" variant="primary" fullWidth>
                  Enquire Now
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
