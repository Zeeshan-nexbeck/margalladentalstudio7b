import { NavLink } from 'react-router-dom';
import { CalendarCheck, Clock, MapPin, Phone } from 'lucide-react';
import { CLINIC } from '@/lib/clinic';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-plum text-white shadow-md shadow-plum/30">
        <svg viewBox="0 0 100 100" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M50 22c-7 0-11 4-17 4s-12 4-12 15c0 15 6 37 11.5 37 5.5 0 4.5-19 9.5-19h16c5 0 4 19 9.5 19S79 56 79 41c0-11-6-15-12-15s-10-4-17-4z" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block font-display text-lg font-semibold">Margalla</span>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-plum-dark">Dental Studio</span>
        </span>
      )}
    </span>
  );
}

export function TopBar() {
  return (
    <div className="bg-charcoal text-white/90">
      <div className="container-x flex items-center justify-between gap-3 py-2 text-xs">
        <p className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-plum-300" />
          <span className="hidden sm:inline">Jinnah Super Market, F-7 Markaz, Islamabad</span>
          <span className="sm:hidden">F-7, Islamabad</span>
        </p>
        <p className="hidden items-center gap-1.5 md:flex">
          <Clock className="h-3.5 w-3.5 text-plum-300" />
          Open today until 8 PM
        </p>
        <a href={CLINIC.phoneHref} className="flex items-center gap-1.5 font-semibold text-plum-300 transition-colors hover:text-white">
          <Phone className="h-3.5 w-3.5" />
          {CLINIC.phone}
        </a>
      </div>
    </div>
  );
}

export function CallToActionBand() {
  return (
    <section className="bg-plum-dark">
      <div className="container-x flex flex-col items-center gap-4 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">Ready when you are.</h2>
          <p className="mt-1 text-sm text-plum-100/90">Same-week appointments, honest pricing, zero lectures.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <NavLink to="/contact" className="btn-primary bg-ivory !text-plum-dark shadow-none hover:bg-surface">
            <CalendarCheck className="h-4 w-4" /> Book a visit
          </NavLink>
          <a href={CLINIC.phoneHref} className="btn-ghost border-white/30 bg-transparent text-white hover:bg-white/10">
            <Phone className="h-4 w-4" /> {CLINIC.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
