export interface Service {
  slug: string;
  name: string;
  icon: string;
  tagline: string;
  description: string;
  includes: string[];
  priceFrom: string;
  image: string;
}

export const services: Service[] = [
  {
    slug: 'checkups',
    name: 'Checkups & Scaling',
    icon: 'stethoscope',
    tagline: 'The 40-minute visit that prevents the 4-hour problem',
    description:
      'Thorough exams, gentle ultrasonic scaling and polishing, and digital X-rays with a fraction of the usual radiation. We explain everything on a screen, in plain language — Urdu or English — before we touch anything.',
    includes: ['Comprehensive exam & oral cancer screening', 'Gentle ultrasonic scaling & polishing', 'Low-dose digital X-rays', 'A written home-care plan you can actually follow'],
    priceFrom: 'Rs 3,500',
    image: 'https://images.pexels.com/photos/4269694/pexels-photo-4269694.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp&q=75',
  },
  {
    slug: 'cosmetic',
    name: 'Cosmetic Dentistry',
    icon: 'sparkles',
    tagline: 'Smile design that still looks like you',
    description:
      'From professional whitening to porcelain veneers, we design around your face, not a template. You approve a mock-up before a single tooth is touched — no surprises, ever.',
    includes: ['Professional whitening (in-chair or take-home)', 'Porcelain veneers & bonding', 'Digital smile preview before treatment', 'Minimal-prep, enamel-first techniques'],
    priceFrom: 'Rs 15,000',
    image: 'https://images.pexels.com/photos/6627571/pexels-photo-6627571.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp&q=75',
  },
  {
    slug: 'implants',
    name: 'Implants & Restorations',
    icon: 'anchor',
    tagline: 'Permanent answers for missing or broken teeth',
    description:
      'Guided implant placement with 3D planning, plus crowns, bridges and dentures that fit the first time. Everything is planned and previewed in 3D before surgery day — no more multi-trip guesswork.',
    includes: ['3D-guided implant placement', 'Same-visit temporary crowns', 'Ceramic crowns, bridges & dentures', 'Bone grafting & sinus lifts'],
    priceFrom: 'Rs 85,000',
    image: 'https://images.pexels.com/photos/6627606/pexels-photo-6627606.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp&q=75',
  },
  {
    slug: 'invisalign',
    name: 'Clear Aligners',
    icon: 'smile',
    tagline: 'Straighten quietly, on your schedule',
    description:
      'Nearly invisible aligner therapy planned by our orthodontist. Most adult cases finish in 6–12 months with far fewer visits than braces — we even check progress remotely from photos you take at home.',
    includes: ['Free 3D outcome simulation at your first visit', 'Remote monitoring between visits', 'Whitening included with every plan', 'Evening slots for working patients'],
    priceFrom: 'Rs 250,000',
    image: 'https://images.pexels.com/photos/28407749/pexels-photo-28407749.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp&q=75',
  },
  {
    slug: 'emergency',
    name: 'Emergency Care',
    icon: 'siren',
    tagline: 'Seen same-day. Yes, really.',
    description:
      'Toothache, chip, knock or swelling — call before 2 PM and you will be seen the same day. We keep emergency slots open every single day, six days a week.',
    includes: ['Same-day appointments held daily', 'Fast relief for pain & swelling', 'Repairs for chipped or knocked teeth', 'Clear next-step plan & pricing'],
    priceFrom: 'Rs 1,500 exam',
    image: 'https://images.pexels.com/photos/4971505/pexels-photo-4971505.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp&q=75',
  },
  {
    slug: 'kids',
    name: "Children's Dentistry",
    icon: 'baby',
    tagline: 'First visits built around fun, not fear',
    description:
      'Kids ride the chair, count our tools, and leave with a prize. We go at their pace — first visits can be as simple as a happy sit in the big chair and a ride up and down.',
    includes: ['Playful, pressure-free first visits', 'Fluoride & fissure sealants', 'Growth & bite monitoring', 'Parent coaching for brushing battles'],
    priceFrom: 'Rs 2,000',
    image: 'https://images.pexels.com/photos/7800568/pexels-photo-7800568.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp&q=75',
  },
  {
    slug: 'root-canal',
    name: 'Root Canal & Fillings',
    icon: 'heart-pulse',
    tagline: 'Save the natural tooth — without the dread',
    description:
      'Modern rotary instruments, generous numbing, and tooth-colored composite fillings let us repair decay and complete most root canals comfortably in a single calm visit. You feel pressure at most, never sharp pain.',
    includes: ['Tooth-colored composite fillings', 'Single-visit rotary root canal therapy', 'Digital apex & depth accuracy', 'Protective crown planning when needed'],
    priceFrom: 'Rs 12,000',
    image: '/assets/images/service-root-canal.webp',
  },
  {
    slug: 'gum-care',
    name: 'Gum Care & Periodontics',
    icon: 'droplets',
    tagline: 'Strong smiles start with calm, healthy gums',
    description:
      'Bleeding, swollen, or receding gums are common and completely treatable. We use gentle deep cleaning and targeted gum therapy to halt inflammation early and keep the foundation around your teeth strong for life.',
    includes: ['Deep scaling & root planing', 'Bleeding & swollen gum treatment', 'Pocket depth charting & tracking', 'Personalized periodontal maintenance'],
    priceFrom: 'Rs 6,000',
    image: '/assets/images/service-gum-care.webp',
  },
  {
    slug: 'extractions',
    name: 'Wisdom Teeth & Extractions',
    icon: 'shield-plus',
    tagline: 'Gentle removal and a clear recovery plan',
    description:
      'When a tooth cannot be saved or a wisdom tooth causes crowding or pain, we map its exact position on a panoramic scan first. Careful numbing, minimal trauma, and written aftercare make recovery straightforward.',
    includes: ['Panoramic X-ray mapping beforehand', 'Simple & surgical tooth extractions', 'Impacted wisdom tooth removal', 'Written aftercare & follow-up check'],
    priceFrom: 'Rs 5,000',
    image: '/assets/images/service-extractions.webp',
  },
];
