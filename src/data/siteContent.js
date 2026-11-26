// Single source of truth for company content.
// `verified: 'site'` = stated in the live site's own meta description.
// `verified: 'public'` = found in public directories / trade sources; CONFIRM with the client.
// `PENDING` strings mark content that must be supplied by the company.

export const company = {
  name: 'Contoocook Artesian Well Company',
  brand: 'ForWater',
  tagline: 'Well drilling, pump systems and water treatment for New Hampshire.',
  description:
    'Contoocook Artesian Well Company helps with out-of-water emergencies and offers water and well pump services across New Hampshire, including low water pressure solutions, drilling of water wells, installing and servicing pump systems, hydrofracturing, water testing and filtration.',
  // verified: 'public' – listed in business directories. Confirm before launch.
  phone: '(603) 428-6060',
  phoneHref: 'tel:+16034286060',
  address: ['524 Weare Road', 'Henniker, NH 03242'],
  email: '', // PENDING: supply a verified public email. Leave empty to hide.
  founded: 1936, // verified: 'public' – confirm with the company
  familyOwned: true, // verified: 'public' – confirm
  serviceArea: 'Southern and central New Hampshire', // verified: 'public' – confirm exact towns
  social: [], // PENDING: add { label, href } entries once verified
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/no-water-or-pressure', label: 'No Water / Low Pressure' },
  { to: '/history', label: 'Our History' },
  { to: '/resources', label: 'Resources' },
  { to: '/open-positions', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
]

// All verified: 'site' (meta description). Detail copy is general-purpose, not company claims.
export const services = [
  {
    id: 'well-drilling',
    title: 'Water well drilling',
    short: 'New wells drilled for homes and properties across New Hampshire.',
    long: 'A reliable well is the foundation of a dependable water supply. We drill water wells in New Hampshire. Contact the team to talk through your property and what a new well involves.',
    image: 'well-drilling',
    alt: 'Water well drilling rig operating on a rural site',
    keywords: 'water well drilling rig, drilling rig rural, well drilling New England',
  },
  {
    id: 'pump-systems',
    title: 'Pump systems: installation and service',
    short: 'Installing and servicing the pump systems that deliver your water.',
    long: 'The pump system moves water from your well into your home. We install and service pump systems, and can help when pressure drops or water stops altogether.',
    image: 'well-pump',
    alt: 'Well pump and pressure tank equipment',
    keywords: 'well pump pressure tank, submersible pump installation, water pump equipment',
  },
  {
    id: 'hydrofracturing',
    title: 'Hydrofracturing',
    short: 'A well-improvement service offered for existing wells.',
    long: 'Hydrofracturing is among the services we offer. Get in touch to discuss whether it is appropriate for your well.',
    image: 'hydrofracturing',
    alt: 'Well drilling equipment at an outdoor job site',
    keywords: 'drilling equipment job site, water well site, rural well drilling',
  },
  {
    id: 'testing-filtration',
    title: 'Water testing and filtration',
    short: 'Testing and filtration to help you understand and treat your water.',
    long: 'We offer water testing and filtration. Talk to the team about what you would like to know about your water and the options available.',
    image: 'water-testing',
    alt: 'Clear glass of tap water being poured',
    keywords: 'clean drinking water glass, water filtration, water testing sample',
  },
  {
    id: 'emergency',
    title: 'Out-of-water emergencies',
    short: 'Help when water stops or pressure drops without warning.',
    long: 'No water, or very low pressure? We help with out-of-water emergencies and low water pressure solutions. Call as soon as you notice a problem.',
    image: 'emergency',
    alt: 'Water running from a tap',
    keywords: 'water tap running, kitchen faucet water, water pressure problem',
    to: '/no-water-or-pressure',
  },
]

export const reasons = [
  { title: 'Drilling and pumps, handled together', text: 'Wells, pump systems, testing and filtration come from one team, so your water supply has a single point of contact.' },
  { title: 'Out-of-water emergency help', text: 'When water stops or pressure drops, you can reach the team directly instead of searching for who to call.' },
  { title: 'Rooted in New Hampshire', text: 'Based in Henniker and serving New Hampshire, with local knowledge of the area.' },
  { title: 'Family-owned', text: 'A family-owned company with roots going back to 1936.' },
]

export const emergencyChecklist = [
  'No water at any tap, or water only in some places',
  'Pressure that has dropped suddenly or gradually',
  'Water that sputters, surges or runs intermittently',
  'A problem that started after a power outage or storm',
]

export const serviceForOptions = [
  'Water well drilling',
  'Pump system installation or service',
  'Hydrofracturing',
  'Water testing and filtration',
  'No water / low pressure',
  'Something else',
]
