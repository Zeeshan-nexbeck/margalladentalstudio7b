import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, BadgeCheck, CalendarCheck, Clock, CreditCard, HeartPulse, ShieldCheck, Star,
} from 'lucide-react';
import { services } from '@/lib/services';
import { CLINIC } from '@/lib/clinic';
import TestimonialMarquee from '@/components/TestimonialMarquee';

const HERO_IMG = '/assets/aistudio/reception.webp';
const CONSULT_IMG = '/assets/aistudio/consultation.webp';

const STATS = [
  { value: '12k+', label: 'Healthy smiles' },
  { value: '4.9', label: 'Average rating', suffix: 'star' },
  { value: '98%', label: 'Same-week slots' },
  { value: '15+', label: 'Years in Islamabad' },
];

const DIFFERENT = [
  {
    icon: Clock,
    title: 'Appointments that start on time',
    text: 'Our schedule has breathing room built in. If we are running more than 15 minutes late, your visit fee is 50% off. That has happened twice in five years.',
  },
  {
    icon: CreditCard,
    title: 'Prices before we begin',
    text: 'Every treatment comes with a printed quote first. No surprises, no "we will see what insurance says" — and interest-free payment plans on anything over Rs 50,000.',
  },
  {
    icon: HeartPulse,
    title: 'Anxiety-free by design',
    text: 'Noise-cancelling headphones, weighted blankets, numbing before the numbing, and a stop signal that pauses everything instantly. Nervous patients are our specialty.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Tell us about you',
    text: 'Book online in two minutes or call. Tell us what is bothering you — or just that it has been a while.',
  },
  {
    num: '02',
    title: 'Meet, look, listen',
    text: 'Your first visit is a relaxed exam and a real conversation. We look together on the screen so you see exactly what we see.',
  },
  {
    num: '03',
    title: 'Choose your plan',
    text: 'You leave with a written plan, honest pricing, and zero pressure. You decide what happens next and when.',
  },
];

const FAQS = [
  {
    q: 'Do you accept my insurance?',
    a: 'We work with most corporate panels and insurance plans, and file the paperwork for you. We also have a Rs 2,500/month in-house plan covering two cleanings, exams and X-rays a year, plus 15% off other treatments — popular with patients without insurance.',
  },
  {
    q: 'I have not seen a dentist in years. Will I be judged?',
    a: 'Never. Roughly a third of our new patients say the same thing. Our first job is to understand where you are and make the next step easy — guilt is not a treatment plan.',
  },
  {
    q: 'How do you handle nervous patients?',
    a: 'Longer appointments, a clear stop signal that pauses everything instantly, numbing gel before any injection, and options ranging from headphones to mild sedation. You stay in control the whole time.',
  },
  {
    q: 'What does a first visit cost?',
    a: 'A new-patient exam, X-rays and cleaning starts at Rs 5,000 — and we tell you the exact amount before you commit to anything.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-plum/10 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-32 h-72 w-72 rounded-full bg-champagne/10 blur-3xl" />
        <div className="container-x relative grid gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:py-24">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.p variants={item} className="chip">
              <BadgeCheck className="h-3.5 w-3.5" /> Accepting new patients this week
            </motion.p>
            <motion.h1 variants={item} className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-balance sm:text-5xl lg:text-6xl">
              Dentistry that starts with <span className="text-plum">listening</span>, not lecturing.
            </motion.h1>
            <motion.p variants={item} className="mt-5 max-w-lg text-base leading-relaxed text-charcoal/70 sm:text-lg">
              Margalla Dental Studio is a small, calm practice in Islamabad's F-7 Markaz. Same-week appointments, honest prices before we begin, and a team that is genuinely good with nervous patients.
            </motion.p>
            <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                <CalendarCheck className="h-4 w-4" /> Book your visit
              </Link>
              <Link to="/services" className="btn-ghost">
                Explore services <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
            <motion.div variants={item} className="mt-8 flex items-center gap-3 text-sm text-charcoal/60">
              <span className="flex text-champagne">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </span>
              4.9 from 800+ local reviews
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl border border-linen shadow-2xl shadow-charcoal/10">
              <img
                src={HERO_IMG}
                alt="The modern reception and waiting lounge at Margalla Dental Studio"
                className="aspect-[16/10] w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="animate-float absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-linen bg-surface px-4 py-3 shadow-xl shadow-charcoal/10 sm:left-8">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-plum/10 text-plum">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold">Late? Your visit is 50% off.</p>
                <p className="text-xs text-charcoal/60">That is our on-time promise.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-linen bg-surface">
        <div className="container-x grid grid-cols-2 gap-6 py-10 sm:py-12 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="flex items-center justify-center gap-1.5 font-display text-3xl font-semibold text-plum-dark sm:text-4xl">
                {s.value}
                {s.suffix === 'star' && <Star className="h-5 w-5 fill-champagne text-champagne" />}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-charcoal/55 sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="container-x py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="chip">What we do</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">Complete care, one familiar team</h2>
          <p className="mt-3 text-charcoal/65">
            From six-month checkups to full smile restorations — you see the same faces every time, and everything is planned under one roof.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <Link
                to={`/services#${service.slug}`}
                className="card group block h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-charcoal/5"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-surface/95 px-3 py-1 text-xs font-semibold text-plum-dark backdrop-blur-sm">
                    From {service.priceFrom}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="flex items-center justify-between gap-2 text-lg font-bold">
                    {service.name}
                    <ArrowRight className="h-4 w-4 shrink-0 text-plum transition-transform duration-300 group-hover:translate-x-1" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{service.tagline}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/services" className="btn-ghost">
            See all services in detail <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* The difference */}
      <section className="bg-plum-dark py-16 text-white sm:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-plum-100">
              Why Margalla
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">Three promises we put in writing</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {DIFFERENT.map((d, i) => (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-plum text-white">
                  <d.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum-100/85">{d.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story split */}
      <section className="container-x grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2">
        <div className="order-2 overflow-hidden rounded-3xl border border-linen shadow-xl shadow-charcoal/5 lg:order-1">
          <img
            src={CONSULT_IMG}
            alt="A dentist walking a patient through a 3D dental treatment plan on screen at Margalla Dental Studio"
            className="aspect-[16/10] w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="order-1 lg:order-2">
          <p className="chip">Our philosophy</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">
            Built around the two sentences we hear most in Islamabad
          </h2>
          <p className="mt-5 leading-relaxed text-charcoal/70">
            "I'm scared of the dentist." And "I didn't know it would cost that much." Nearly everything about our studio — the longer appointment slots, the quotes before treatment, the stop signal, the quiet equipment — exists because of those two sentences.
          </p>
          <ul className="mt-6 space-y-3.5">
            {[
              'Treatment plans in plain language, on screen, always',
              'Interest-free installment plans on treatment over Rs 50,000',
              'A Rs 2,500/month plan for uninsured patients',
              'Same-day emergency slots held open every single day',
            ].map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm font-medium">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-plum/15 text-plum-dark">
                  <BadgeCheck className="h-3.5 w-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <Link to="/about" className="btn-ghost mt-8">
            Meet the team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="chip">How it works</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">Your first visit, in three easy steps</h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-2xl border border-linen bg-ivory p-7"
              >
                <span className="font-display text-5xl font-semibold text-plum/25">{step.num}</span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials — continuous scroll */}
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="chip justify-center">Kind words</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">What Islamabad says about us</h2>
            <p className="mt-3 text-sm text-charcoal/65">Hover to pause and read.</p>
          </div>
        </div>
        <div className="mt-10">
          <TestimonialMarquee />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div>
            <p className="chip">Good to know</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">Questions we hear every week</h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/65">
              Something else on your mind? Call us at {CLINIC.phone} or send a message — a human answers, usually within the hour.
            </p>
          </div>
          <div className="lg:col-span-2">
            {FAQS.map((faq, i) => (
              <details key={faq.q} className="group border-b border-linen py-5" open={i === 0}>
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-left font-semibold marker:content-none">
                  {faq.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-linen text-plum-dark transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
