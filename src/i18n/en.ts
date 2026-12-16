export const en = {
  location: 'Nashik, Maharashtra',
  hero: {
    title: 'Connecting Local Workers, Households & Material Shops in Nashik.',
    subtitle:
      'Skilled workers need steady work. Families need reliable help nearby. Local hardware and electrical shops supply the materials. Taskoo is a simple Nashik platform bringing all three together.',
    cta: 'Register Your Interest',
    learnMore: 'How It Works',
  },
  idea: {
    heading: 'The Idea in Simple Words',
    intro:
      'Instead of relying only on word-of-mouth, Taskoo helps local workers, people who need work done, and neighbourhood supply shops find each other easily in Nashik.',
    groups: [
      {
        num: '1',
        role: 'professional' as const,
        title: 'For Skilled Workers & Helpers',
        desc: 'Electricians, plumbers, masons, carpenters, painters, AC technicians, and helpers can register their phone number and skill to receive local work enquiries.',
      },
      {
        num: '2',
        role: 'customer' as const,
        title: 'For Households & Builders',
        desc: 'Anyone in Nashik needing repairs, painting, wiring, plumbing, or civil work can easily discover skilled workers in their own neighbourhood.',
      },
      {
        num: '3',
        role: 'supplier' as const,
        title: 'For Local Material Shops',
        desc: 'Hardware, electrical, plumbing, paint, and construction material stores can connect with active workers and buyers nearby.',
      },
    ],
  },
  areas: {
    label: 'Starting across Nashik:',
    list: 'Panchavati • Satpur • Ambad • CIDCO • Nashik Road • Gangapur Road • College Road • Indira Nagar',
  },
  form: {
    heading: 'Join Early in Nashik',
    sub: 'Leave your details below. It takes 30 seconds—or ask someone nearby to fill it for you.',
    whoLabel: 'I am a:',
    roles: {
      professional: 'Worker / Artisan',
      customer: 'Need a Worker',
      supplier: 'Material Shop',
    },
    nameLabel: 'Your Name (or Shop Name)',
    namePlaceholder: 'e.g. Suresh Patil',
    phoneLabel: 'Mobile Number',
    phonePlaceholder: '10-digit mobile number',
    workLabel: 'Work / Service Type',
    areaLabel: 'Area in Nashik',
    submit: 'Submit Details',
    note: 'Free early registration. No documents or payment needed.',
    successTitle: 'Thank you, {{name}}!',
    successMsg:
      'Your interest as a {{role}} ({{work}}) in {{area}}, Nashik has been noted for our upcoming launch.',
    another: 'Add another person',
    works: {
      professional: [
        'Mason / Civil Work',
        'Electrician',
        'Plumber',
        'Carpenter',
        'Painter',
        'AC / Appliance Repair',
        'Helper / Labour',
        'Contractor',
      ],
      customer: [
        'Electrician Needed',
        'Plumber Needed',
        'Mason / Civil Work',
        'Carpenter Needed',
        'Painter Needed',
        'AC / Appliance Repair',
      ],
      supplier: [
        'Hardware Store',
        'Electrical Shop',
        'Plumbing Shop',
        'Paint Shop',
        'Building Materials',
      ],
    },
    areaOptions: [
      'Panchavati',
      'Satpur',
      'Ambad',
      'CIDCO',
      'Nashik Road',
      'Gangapur Road',
      'College Road',
      'Indira Nagar',
      'Other Nashik Area',
    ],
  },
  footer: {
    tagline: 'Taskoo — Connecting local work and supplies in Nashik.',
    contact: 'hello@taskoo.in',
    rights: '© 2026 Taskoo • Nashik, Maharashtra',
  },
} as const;
