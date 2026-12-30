import testimonialsItems from './testimonials.json';

export const homeData = {
  hero: {
    eyebrow: 'NRITYAQ STUDIO • MOVE • GROOVE • EVOLVE',
    titleLine1: 'Move With Passion.',
    titleLine2: '',
    titleAccent: 'Live With Purpose.',
    lead: 'Dance training, innovative fitness, and mindful wellness for every age and fitness level.',
    primaryCta: { label: 'Explore', to: '/facilities' },
    secondaryCta: { label: 'Enquire Now', to: '/contact' },
    image: '/images/hero-studio.jpg',
    imageAlt: 'Minimalistic movement inside Nrityaq Studio',
    pillars: ['Dance Training', 'Innovative Fitness', 'Mindful Wellness'],
  },
  intro: {
    eyebrow: 'THE STUDIO',
    title: 'Designed for Every Body, Every Rhythm',
    paragraphs: [
      'Nrityaq Studio brings structured dance training, rhythm-based fitness, mindful wellness, and community workshops together under one sunlit roof—designed for every age group and skill level.',
      'Whether you are stepping onto the studio floor for the very first time or refining stage choreography, our coaches and acoustic-treated sprung floors nurture strength, musicality, and lasting confidence.',
      'From energetic morning conditioning and evening dance batches to restorative recovery sessions and weekend jams, every detail of the studio is crafted to make consistent movement feel natural and uplifting.',
    ],
    cta: { label: 'Read Our Story', to: '/about' },
    image: '/images/facility-1.jpg',
    imageAlt: 'Bright contemporary rehearsal floor at NRITYAQ STUDIO',
  },
  whyChoose: {
    eyebrow: 'WHY NRITYAQ',
    title: 'Built for Real Consistency',
    subtitle: 'Practical timings, transparent plans, and studio-grade spaces designed around your daily routine.',
    cta: { label: 'Book a Visit', to: '/contact' },
    pillars: [
      {
        number: '01',
        title: 'Flexible Morning & Evening Batches',
        description: 'Open Monday to Saturday from 6:00 AM to 9:30 PM—with dedicated slots for kids, teens, working adults, and seniors.',
      },
      {
        number: '02',
        title: '₹499 Trial Pass & Pause Flexibility',
        description: 'Experience the studio with a 24-hour Day Pass before joining monthly, with up to 14-day membership pauses and easy slot switches.',
      },
      {
        number: '03',
        title: 'Sprung Maple Floors & Pro Acoustics',
        description: 'Multi-layer shock-absorbent hardwood, floor-to-ceiling mirrors, and tuned studio sound protect your joints during every class.',
      },
      {
        number: '04',
        title: 'Coaching, Lockers & Hydration Included',
        description: 'Guided small-group instruction, optional 1-on-1 coaching, ventilated lockers, private changing suites, and a chilled hydration bar.',
      },
    ],
  },
  testimonials: {
    eyebrow: 'TESTIMONIALS',
    title: 'MEMBER EXPERIENCES',
    subtitle: 'Stories from dancers, fitness members, and wellness participants at Nrityaq Studio.',
    items: testimonialsItems,
  },
  ctaBanner: {
    eyebrow: 'BEGIN YOUR JOURNEY',
    title: 'Ready to Move, Groove & Evolve?',
    subtitle: 'Connect with our team to learn about upcoming batches, programme suitability, and studio visits.',
    primaryCta: { label: 'Enquire Now', to: '/contact' },
    secondaryCta: { label: 'View Programmes', to: '/facilities' },
  },
};
