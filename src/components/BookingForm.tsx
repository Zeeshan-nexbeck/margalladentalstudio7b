import { useState } from 'react';
import { AlertCircle, CalendarCheck, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { services } from '@/lib/services';

const TIME_SLOTS = ['Morning (10 AM–12 PM)', 'Midday (12–4 PM)', 'Evening (4–8 PM)'];

export default function BookingForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus('sending');

    try {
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
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="card flex flex-col items-center gap-4 p-8 text-center sm:p-10">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-plum/10 text-plum">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <div>
          <h3 className="font-display text-2xl font-semibold">Request received</h3>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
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
          <label htmlFor="bf-name" className="field-label">
            Full name <span className="text-berry">*</span>
          </label>
          <input id="bf-name" name="name" required placeholder="Ali Hassan" className="field" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="bf-phone" className="field-label">
            Phone <span className="text-berry">*</span>
          </label>
          <input id="bf-phone" name="phone" type="tel" required placeholder="0300 0000000" className="field" autoComplete="tel" />
        </div>
      </div>

      <div>
        <label htmlFor="bf-email" className="field-label">
          Email <span className="text-berry">*</span>
        </label>
        <input id="bf-email" name="email" type="email" required placeholder="you@example.com" className="field" autoComplete="email" />
      </div>

      <div>
        <label htmlFor="bf-service" className="field-label">
          What can we help with?
        </label>
        <select id="bf-service" name="service" className="field" defaultValue="">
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
          <label htmlFor="bf-date" className="field-label">
            Preferred date
          </label>
          <input id="bf-date" name="preferred_date" type="date" className="field" />
        </div>
        <div>
          <label htmlFor="bf-time" className="field-label">
            Preferred time
          </label>
          <select id="bf-time" name="preferred_time" className="field" defaultValue="">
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
        <label htmlFor="bf-message" className="field-label">
          Anything we should know? <span className="font-normal text-charcoal/50">(optional)</span>
        </label>
        <textarea id="bf-message" name="message" rows={4} placeholder="Nervous patient, pain when chewing, insurance questions…" className="field resize-none" />
      </div>

      {status === 'error' && (
        <p className="flex items-start gap-2 rounded-xl bg-berry/10 px-4 py-3 text-sm font-medium text-berry">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          Something went wrong sending your request — please try again or call us.
        </p>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70">
        {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <CalendarCheck className="h-4 w-4" />}
        {status === 'sending' ? 'Sending…' : 'Request appointment'}
      </button>
      <p className="text-center text-xs text-charcoal/50">We reply within one business hour. No spam, no follow-up calls you did not ask for.</p>
    </form>
  );
}
