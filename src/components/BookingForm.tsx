import { useState } from 'react';
import { AlertCircle, CalendarCheck, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { services } from '@/lib/services';

const TIME_SLOTS = ['Morning (8–11 AM)', 'Midday (11 AM–2 PM)', 'Afternoon (2–6 PM)'];

const inputClasses =
  'w-full rounded-xl border border-sand bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink/35 outline-none transition-all duration-200 focus:border-teal focus:ring-4 focus:ring-teal/15';

export default function BookingForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus('sending');

    const { error } = await supabase.from('appointment_requests').insert({
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      service: String(data.get('service') || '') || null,
      preferred_date: String(data.get('preferred_date') || '') || null,
      preferred_time: String(data.get('preferred_time') || '') || null,
      message: String(data.get('message') || '').trim() || null,
    });

    if (error) {
      setStatus('error');
      return;
    }
    form.reset();
    setStatus('sent');
  }

  if (status === 'sent') {
    return (
      <div className="card flex flex-col items-center gap-4 p-8 text-center sm:p-10">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-teal/10 text-teal">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <div>
          <h3 className="font-display text-2xl font-semibold">Request received</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            Thank you — we will confirm your appointment by phone or email within one business hour.
          </p>
        </div>
        <button onClick={() => setStatus('idle')} className="btn-ghost">
          Book another visit
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bf-name" className="mb-1.5 block text-sm font-semibold text-ink">
            Full name <span className="text-coral">*</span>
          </label>
          <input id="bf-name" name="name" required placeholder="Jamie Rivera" className={inputClasses} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="bf-phone" className="mb-1.5 block text-sm font-semibold text-ink">
            Phone <span className="text-coral">*</span>
          </label>
          <input id="bf-phone" name="phone" type="tel" required placeholder="(555) 000-0000" className={inputClasses} autoComplete="tel" />
        </div>
      </div>

      <div>
        <label htmlFor="bf-email" className="mb-1.5 block text-sm font-semibold text-ink">
          Email <span className="text-coral">*</span>
        </label>
        <input id="bf-email" name="email" type="email" required placeholder="you@example.com" className={inputClasses} autoComplete="email" />
      </div>

      <div>
        <label htmlFor="bf-service" className="mb-1.5 block text-sm font-semibold text-ink">
          What can we help with?
        </label>
        <select id="bf-service" name="service" className={inputClasses} defaultValue="">
          <option value="">Not sure yet — first visit</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Emergency">Emergency (toothache, chip, knock)</option>
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bf-date" className="mb-1.5 block text-sm font-semibold text-ink">
            Preferred date
          </label>
          <input id="bf-date" name="preferred_date" type="date" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="bf-time" className="mb-1.5 block text-sm font-semibold text-ink">
            Preferred time
          </label>
          <select id="bf-time" name="preferred_time" className={inputClasses} defaultValue="">
            <option value="">Any time</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="bf-message" className="mb-1.5 block text-sm font-semibold text-ink">
          Anything we should know? <span className="font-normal text-ink/50">(optional)</span>
        </label>
        <textarea id="bf-message" name="message" rows={4} placeholder="Nervous patient, pain when chewing, insurance questions…" className={`${inputClasses} resize-none`} />
      </div>

      {status === 'error' && (
        <p className="flex items-start gap-2 rounded-xl bg-coral/10 px-4 py-3 text-sm font-medium text-coral">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          Something went wrong sending your request — please try again or call us.
        </p>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70">
        {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <CalendarCheck className="h-4 w-4" />}
        {status === 'sending' ? 'Sending…' : 'Request appointment'}
      </button>
      <p className="text-center text-xs text-ink/50">We reply within one business hour. No spam, no follow-up calls you did not ask for.</p>
    </form>
  );
}
