import { motion } from 'framer-motion';
import { GraduationCap, HeartHandshake, Leaf, MapPin } from 'lucide-react';
import { CLINIC } from '@/lib/clinic';

const CLINIC_IMG = '/assets/aistudio/treatment-room.webp';

const EXTERIOR_IMG = '/assets/aistudio/exterior.webp';

const TEAM = [
  {
    name: 'Dr. Ayesha Malik',
    role: 'Founder & Principal Dentist',
    img: 'https://images.pexels.com/photos/5355860/pexels-photo-5355860.jpeg?auto=compress&cs=tinysrgb&w=600&fm=webp&q=75',
    bio: 'Founded Margalla Dental in 2011 after a decade in hospital dentistry at PIMS. Her rule: no treatment plan she would not choose for her own family. BDS, Islamabad Medical & Dental College; advanced restorative fellowship.',
  },
  {
    name: 'Dr. Hassan Raza',
    role: 'Implant & Restorative Specialist',
    img: 'https://images.pexels.com/photos/19438566/pexels-photo-19438566.jpeg?auto=compress&cs=tinysrgb&w=600&fm=webp&q=75',
    bio: 'Places over 200 implants a year using 3D-guided surgery, and trains dentists nationally in the technique. Known for explaining everything twice, without being asked. BDS, FCPS (Prosthodontics).',
  },
  {
    name: 'Dr. Sana Qureshi',
    role: 'Orthodontics & Aligners',
    img: 'https://images.pexels.com/photos/38250866/pexels-photo-38250866.jpeg?auto=compress&cs=tinysrgb&w=600&fm=webp&q=75',
    bio: 'Leads our clear-aligner program and growth monitoring for our youngest patients. Believes braces should fit a life, not take it over. BDS, MCPS (Orthodontics).',
  },
];

const VALUES = [
  {
    icon: HeartHandshake,
    title: 'Kindness first',
    text: 'We treat the person, not just the tooth. That means listening fully, explaining calmly, and never judging the gap since your last visit.',
  },
  {
    icon: Leaf,
    title: 'Gentle by default',
    text: 'Quiet equipment, warmed numbing gel, and appointments long enough that nothing feels rushed — including you.',
  },
  {
    icon: GraduationCap,
    title: 'Always learning',
    text: 'The whole team completes 40+ hours of continuing education a year, so the care you get keeps getting better.',
  },
];

export default function About() {
  return (
    <div>
      <section className="bg-ivory py-12 sm:py-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="chip">About us</p>
            <h1 className="mt-4 font-display text-4xl font-semibold text-balance sm:text-5xl">
              A small studio with a long memory
            </h1>
            <p className="mt-4 leading-relaxed text-charcoal/70">
              We opened in 2011 with one chair, one hygienist, and a stubborn idea: a dental visit should feel like being taken care of, not processed. Fifteen years later we are still deliberately small — three dentists, six chairs, and patients we have known since their baby teeth, from F-7 to Bahria Town.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-linen shadow-xl shadow-charcoal/5">
            <img
              src={CLINIC_IMG}
              alt="Dentists reviewing a panoramic X-ray with a patient in the Margalla Dental Studio treatment room"
              className="aspect-[16/10] w-full object-cover"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="container-x py-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="chip">Our story</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">From one borrowed chair to Islamabad's calmest practice</h2>
        </div>
        <div className="mx-auto mt-10 max-w-3xl space-y-5 leading-relaxed text-charcoal/70">
          <p>
            Dr. Malik spent her first ten years in hospital dentistry, treating patients who arrived only when the pain was unbearable. The same pattern repeated: fear and cost had kept people away until dentistry became emergency work. She started Margalla Dental to break that cycle — a practice designed for people who avoid dental offices.
          </p>
          <p>
            The studio was built around the anxious patient: appointment slots nearly double the industry standard, quotes in writing before any treatment, and a hard rule that nobody is ever scolded for how long it has been. Word of mouth did the rest — most new patients are referred by someone who used to be afraid too.
          </p>
          <p>
            In 2019 we added 3D imaging and in-studio crown milling, which cut most multi-visit treatments down to one. In 2022, Dr. Raza and Dr. Qureshi joined, bringing implant and orthodontic care fully in-house. What has not changed: you will always know the price first, always be treated gently, and always be listened to.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="chip">What we believe</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">Three values, no posters</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-linen bg-ivory p-7 text-center"
              >
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-plum/10 text-plum">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="chip">The team</p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">The faces you will actually see</h2>
          <p className="mt-3 text-charcoal/65">The same small team, every visit — no rotating cast of locums.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, i) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card group overflow-hidden"
            >
              <div className="overflow-hidden">
                <img
                  src={member.img}
                  alt={`Portrait of ${member.name}`}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{member.name}</h3>
                <p className="text-sm font-semibold text-plum-dark">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{member.bio}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-20">
        <div className="card grid items-center gap-6 bg-plum-50 p-8 sm:p-10 lg:grid-cols-2">
          <div>
            <p className="chip">Visit us</p>
            <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">In the heart of F-7 Markaz, above the bookstore</h2>
            <p className="mt-3 flex items-start gap-2 text-sm text-charcoal/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-plum-dark" />
              {CLINIC.address}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/65">
              Free parking in the Jinnah Super basement, step-free access from the plaza, and a kids' corner by reception. A short walk from the F-7 Metro Bus stop, with the Margalla Hills just behind us.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-linen">
            <img
              src={EXTERIOR_IMG}
              alt="Exterior front view of Margalla Dental Studio in F-7 Markaz, Islamabad"
              className="aspect-[16/10] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
