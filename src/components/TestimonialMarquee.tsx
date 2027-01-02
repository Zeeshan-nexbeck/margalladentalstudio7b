import { Star } from 'lucide-react';
import { testimonials } from '@/lib/testimonials';

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="card flex w-[320px] shrink-0 flex-col p-6 sm:w-[380px] sm:p-7">
      <span className="flex text-champagne">
        {[...Array(5)].map((_, s) => (
          <Star key={s} className="h-4 w-4 fill-current" />
        ))}
      </span>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/80">"{t.quote}"</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-plum/10 font-display text-base font-semibold text-plum-dark">
          {t.name.charAt(0)}
        </span>
        <div>
          <p className="text-sm font-bold">{t.name}</p>
          <p className="text-xs text-charcoal/55">{t.detail}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function TestimonialMarquee() {
  return (
    <div className="relative overflow-hidden" dir="ltr">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ivory to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ivory to-transparent sm:w-20" />
      <div className="marquee-track flex w-max gap-5">
        {[...testimonials, ...testimonials].map((t, i) => (
          <TestimonialCard key={`${t.name}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}
