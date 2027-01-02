import { motion } from 'framer-motion';
import {
  Anchor, ArrowRight, Baby, Check, Clock, CreditCard, Droplets, HeartPulse, Phone, ShieldCheck, ShieldPlus, Siren, Smile, Sparkles, Stethoscope,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '@/lib/services';
import { CLINIC } from '@/lib/clinic';

const ICONS: Record<string, typeof Stethoscope> = {
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  anchor: Anchor,
  smile: Smile,
  siren: Siren,
  baby: Baby,
  'heart-pulse': HeartPulse,
  droplets: Droplets,
  'shield-plus': ShieldPlus,
};

const TECH = [
  { icon: ShieldCheck, title: 'Low-dose digital X-rays', text: 'Up to 90% less radiation than traditional film, with images on screen in seconds.' },
  { icon: Anchor, title: '3D cone-beam imaging', text: 'A full three-dimensional map of your jaw for implant and aligner planning.' },
  { icon: Clock, title: 'Same-visit crowns', text: 'Designed and milled in-studio, so most crowns are done in one appointment.' },
  { icon: CreditCard, title: 'Transparent pricing, always', text: 'We check your coverage in real time and quote the exact remainder before you say yes — printed, in writing.' },
];

const INSURANCE = [
  'Corporate panels & major insurance plans — we file for you',
  'Rs 2,500/month Margalla Smile Plan (no insurance needed)',
  'Interest-free installments on treatment over Rs 50,000',
  'Seniors 65+ receive 10% off all treatments',
];

export default function Services() {
  return (
    <div>
      <section className="bg-ivory py-12 sm:py-16">
        <div className="container-x max-w-3xl text-center">
          <p className="chip justify-center">Services</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-balance sm:text-5xl">
            Everything your smile needs, explained in plain English
          </h1>
          <p className="mt-4 text-charcoal/65">
            No jargon, no mystery pricing. Here is exactly what we offer, what it involves, and where the numbers start.
          </p>
        </div>
      </section>

      <section className="container-x divide-y divide-linen py-12 sm:py-16">
        {services.map((service, i) => {
          const Icon = ICONS[service.icon] ?? Stethoscope;
          const flip = i % 2 === 1;
          return (
            <motion.article
              key={service.slug}
              id={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55 }}
              className="grid scroll-mt-32 items-center gap-8 py-12 first:pt-0 lg:grid-cols-2 lg:gap-14 lg:py-16"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`overflow-hidden rounded-3xl border border-linen shadow-xl shadow-charcoal/5 ${flip ? 'lg:order-2' : ''}`}
              >
                <img
                  src={service.image}
                  alt={`${service.name} at Margalla Dental Studio`}
                  className="aspect-[4/3] w-full object-cover"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </motion.div>

              <div className={flip ? 'lg:order-1' : ''}>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-plum/10 text-plum">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-plum-dark">
                    {String(i + 1).padStart(2, '0')} — Margalla signature
                  </p>
                </div>
                <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">{service.name}</h2>
                <p className="mt-2 font-medium text-plum-dark">{service.tagline}</p>
                <p className="mt-4 leading-relaxed text-charcoal/70">{service.description}</p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {service.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-sm text-charcoal/80">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-plum/15 text-plum-dark">
                        <Check className="h-3 w-3" />
                      </span>
                      {inc}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">Starting from</p>
                    <p className="mt-0.5 font-display text-2xl font-semibold text-plum-dark">{service.priceFrom}</p>
                  </div>
                  {service.slug === 'emergency' ? (
                    <a href={CLINIC.phoneHref} className="btn-primary bg-berry shadow-berry/25 hover:bg-berry/90 hover:shadow-berry/35">
                      <Phone className="h-4 w-4" /> Get seen today
                    </a>
                  ) : (
                    <Link to="/contact" className="btn-primary">
                      Book this service <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                  <p className="w-full text-xs text-charcoal/55 sm:w-auto">Exact quote given before any treatment begins.</p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="chip">Technology</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">Modern tools, quietly used</h2>
            <p className="mt-3 text-charcoal/65">We invest in technology only where it makes your visit shorter, gentler, or cheaper.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {TECH.map((t) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
                className="flex gap-4 rounded-2xl border border-linen bg-ivory p-6"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-plum/10 text-plum">
                  <t.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/65">{t.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="chip">Paying for care</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">Insurance, membership, and honest math</h2>
            <p className="mt-4 leading-relaxed text-charcoal/70">
              Dentistry should not be a financial surprise. We check your coverage before your visit, quote the exact remainder in writing, and offer a simple plan for anyone without insurance.
            </p>
            <ul className="mt-6 space-y-3.5">
              {INSURANCE.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm font-medium">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-plum/15 text-plum-dark">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="card bg-plum-dark p-8 text-white sm:p-10">
            <h3 className="font-display text-2xl font-semibold">The Margalla Smile Plan</h3>
            <p className="mt-2 text-sm leading-relaxed text-plum-100/90">
              For Rs 2,500 a month — no deductibles, no claim forms, no waiting periods:
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {['Two comprehensive exams per year', 'Two professional cleanings per year', 'Annual X-rays included', '15% off all other treatments', 'Emergency exam priority'].map((perk) => (
                <li key={perk} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-plum-300" />
                  {perk}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl bg-white/10 p-4 text-xs leading-relaxed text-plum-100/80">
              The Smile Plan covers the listed preventive care only and is not dental insurance. Ask the front desk for full terms.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
