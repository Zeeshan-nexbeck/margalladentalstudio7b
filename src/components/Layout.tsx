import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, ChevronRight, Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { CLINIC } from '@/lib/clinic';
import { Logo, TopBar, CallToActionBand } from '@/components/shared';
import { NAV_LINKS } from '@/lib/nav';

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const close = () => setOpen(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-linen/70 bg-ivory/90 backdrop-blur-md">
      <TopBar />
      <div className="container-x flex items-center justify-between py-3">
        <Link to="/" onClick={close} aria-label="Margalla Dental Studio home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? 'bg-plum/10 text-plum-dark' : 'text-charcoal/70 hover:bg-plum/5 hover:text-charcoal'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-primary hidden !px-5 !py-2.5 lg:inline-flex">
            <CalendarCheck className="h-4 w-4" /> Book a visit
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-linen bg-surface text-charcoal lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-linen/70 bg-ivory lg:hidden"
          >
            <nav className="container-x flex flex-col gap-1 py-4" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={close}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                      isActive ? 'bg-plum/10 text-plum-dark' : 'text-charcoal/80 hover:bg-plum/5'
                    }`
                  }
                >
                  {link.label}
                  <ChevronRight className="h-4 w-4 opacity-40" />
                </NavLink>
              ))}
              <Link to="/contact" onClick={close} className="btn-primary mt-3 w-full">
                <CalendarCheck className="h-4 w-4" /> Book a visit
              </Link>
              <a href={CLINIC.phoneHref} className="btn-ghost mt-2 w-full">
                <Phone className="h-4 w-4" /> Call {CLINIC.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal text-white/75">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="[&_span]:text-white">
            <Logo />
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            A small, calm dental studio in the heart of Islamabad, where modern technology meets old-fashioned listening.
          </p>
          <p className="mt-4 flex items-start gap-2 text-sm">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-plum-300" />
            {CLINIC.address}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-colors hover:text-plum-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Hours</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CLINIC.hours.map((h) => (
              <li key={h.days} className="flex items-center justify-between gap-3">
                <span>{h.days}</span>
                <span className="text-white/90">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={CLINIC.phoneHref} className="flex items-center gap-2 transition-colors hover:text-plum-300">
                <Phone className="h-4 w-4 text-plum-300" /> {CLINIC.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CLINIC.email}`} className="flex items-center gap-2 transition-colors hover:text-plum-300">
                <Mail className="h-4 w-4 text-plum-300" /> {CLINIC.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-plum-300" /> Emergencies seen same-day
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Margalla Dental Studio. All rights reserved.</p>
          <p>
            This site contains placeholder content and is a design sample by{' '}
            <a
              href="https://nexbeck.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-plum-300 underline decoration-plum-300/40 underline-offset-2 transition-colors hover:text-white"
            >
              Nexbeck
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <CallToActionBand />
      <Footer />
    </div>
  );
}
