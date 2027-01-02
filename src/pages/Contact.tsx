import { Clock, ExternalLink, Mail, MapPin, Phone, Siren } from 'lucide-react';
import BookingForm from '@/components/BookingForm';
import { CLINIC } from '@/lib/clinic';

const CLINIC_FRONT_IMG = '/assets/aistudio/exterior.webp';

const MAPS_LINK = 'https://www.google.com/maps/search/?api=1&query=Jinnah+Super+Market+F-7+Markaz+Islamabad';

export default function Contact() {
  return (
    <div>
      <section className="bg-ivory py-12 sm:py-16">
        <div className="container-x max-w-3xl text-center">
          <p className="chip justify-center">Contact & booking</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-balance sm:text-5xl">Let's get you in the chair</h1>
          <p className="mt-4 text-charcoal/65">
            Request an appointment below, or reach us directly — a person answers the phone during opening hours, not a phone tree.
          </p>
        </div>
      </section>

      <section className="container-x py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div id="book">
            <div className="mb-5">
              <h2 className="font-display text-3xl font-semibold">Request an appointment</h2>
              <p className="mt-2 text-sm text-charcoal/65">
                Tell us what you need and when suits you. We confirm within one business hour.
              </p>
            </div>
            <BookingForm />
          </div>

          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <a href={CLINIC.phoneHref} className="card group p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-charcoal/5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-plum/10 text-plum transition-colors group-hover:bg-plum group-hover:text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold">Call us</h3>
                <p className="mt-1 text-sm text-charcoal/65">{CLINIC.phone}</p>
              </a>
              <a href={`mailto:${CLINIC.email}`} className="card group p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-charcoal/5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-plum/10 text-plum transition-colors group-hover:bg-plum group-hover:text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold">Email us</h3>
                <p className="mt-1 break-all text-sm text-charcoal/65">{CLINIC.email}</p>
              </a>
            </div>

            <div className="card p-6 sm:p-8">
              <h3 className="flex items-center gap-2 font-bold">
                <Clock className="h-5 w-5 text-plum" /> Opening hours
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CLINIC.hours.map((h) => (
                  <li key={h.days} className="flex items-center justify-between gap-4 border-b border-linen/70 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-charcoal/70">{h.days}</span>
                    <span className="font-semibold">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card overflow-hidden">
              <img
                src={CLINIC_FRONT_IMG}
                alt="Exterior front view of Margalla Dental Studio in F-7 Markaz, Islamabad"
                className="aspect-[16/9] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="p-6 sm:p-8">
                <h3 className="flex items-center gap-2 font-bold">
                  <MapPin className="h-5 w-5 text-plum" /> Find us
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{CLINIC.address}</p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/60">
                  Free parking in the Jinnah Super basement, step-free access from the plaza, a kids' corner by reception. A short walk from the F-7 Metro Bus stop; landmarks include Islamabad Hotel and Kuch Khaas.
                </p>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-5 w-full sm:w-auto"
                >
                  <MapPin className="h-4 w-4" /> Open in Google Maps <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>
            </div>

            <div className="card border-berry/30 bg-berry/5 p-6 sm:p-8">
              <h3 className="flex items-center gap-2 font-bold text-berry">
                <Siren className="h-5 w-5" /> Dental emergency?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                Call <a href={CLINIC.phoneHref} className="font-semibold underline underline-offset-2">{CLINIC.phone}</a> before 2 PM and you will be seen today — we hold emergency slots every day, six days a week.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
