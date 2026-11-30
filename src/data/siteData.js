import { company, nav, services as baseServices } from './siteContent.js'

const CURRENT_YEAR = new Date().getFullYear()
export const YEARS_IN_BUSINESS = Math.max(1, CURRENT_YEAR - company.founded)

export const siteData = {
  company: {
    ...company,
    poBox: 'PO BOX 2036',
    fullAddress: ['524 Weare Road', 'PO BOX 2036', 'Henniker, NH 03242'],
    email: 'info@forwater.com',
    hours: {
      office: 'Mon–Fri: 7:00 AM – 5:00 PM',
      emergency: 'Emergency Service: 7 Days a Week',
    },
  },
  nav,

  brandStatement: {
    eyebrow: 'Contoocook Artesian Well Company',
    statement:
      'For three generations across New Hampshire, we have drilled deep into bedrock, engineered dependable pump systems, and answered the phone seven days a week so families and builders never have to wonder where clean water comes from.',
    yearsValue: YEARS_IN_BUSINESS,
    yearsLabel: `${YEARS_IN_BUSINESS} years`,
    caption: `Serving New Hampshire since ${company.founded}`,
    image: '/images/gallery/Gemini_Generated_Image_nm8gh5nm8gh5nm8g.png',
    imageAlt: 'Contoocook Artesian Well Co. drill truck and field crew on an active New Hampshire job site',
  },

  services: baseServices.map((service) => {
    const mediaMap = {
      'well-drilling': {
        image: '/images/jimmy-chang-NP8gd2KUnfw-unsplash.jpg',
        alt: 'Water well drilling rig operating on a rural New Hampshire site',
      },
      'pump-systems': {
        image:
          '/images/vecteezy_irrigation-water-flow-from-pipe-to-canal-for-agriculture-fields_17775422 (1).jpg',
        alt: 'Pressurized water pump system delivering clean flow',
      },
      hydrofracturing: {
        image: '/images/hydrofracturing.jpg',
        alt: 'Well drilling and hydrofracturing equipment at an outdoor job site',
      },
      'testing-filtration': {
        image: '/images/water-filteration.avif',
        alt: 'Clear filtered drinking water glass',
      },
      emergency: {
        image: '/images/water-emer.jpg',
        alt: 'Water running reliably from a household tap',
      },
    }

    const media = mediaMap[service.id] || mediaMap['well-drilling']
    return {
      ...service,
      href: service.to || `/services#${service.id}`,
      image: media.image,
      alt: service.alt || media.alt,
    }
  }),

  waterJourney: [
    {
      step: '01',
      title: 'Site Survey',
      description:
        'We evaluate lot access, bedrock depth, sanitary setbacks, and household demand before the rig arrives so your wellhead sits in the right place from day one.',
      image: '/images/gallery/hero-drilling-rig-field-4477a2_e3d3fc2ad2854656b1a4f5dd684f0301.jpg',
      alt: 'Field survey and drilling rig positioned in a New Hampshire clearing',
    },
    {
      step: '02',
      title: 'Drilling',
      description:
        'Rotary rigs bore deep into New Hampshire granite and bedrock, installing steel casing and sanitary seals to protect your water from surface runoff.',
      image: '/images/jimmy-chang-NP8gd2KUnfw-unsplash.jpg',
      alt: 'Artesian well drilling rig boring into bedrock',
    },
    {
      step: '03',
      title: 'Pump Installation',
      description:
        'Submersible pumps, drop pipe, pressure tanks, and constant-pressure controls are sized precisely to your well yield and home plumbing.',
      image:
        '/images/vecteezy_irrigation-water-flow-from-pipe-to-canal-for-agriculture-fields_17775422 (1).jpg',
      alt: 'Steady water delivery from an engineered pump system',
    },
    {
      step: '04',
      title: 'Clean Water Delivered',
      description:
        'Water testing and targeted filtration ensure your supply tastes crisp, stays balanced, and runs dependably through every season.',
      image: '/images/services/water-testing-filtration-sample-4477a2_7e17dbd8b1bc43619a551475ba6a798d.jpg',
      alt: 'Clear drinking water sample tested for household purity',
    },
  ],

  // Edit placeholder figures below with your exact verified numbers
  trustStats: [
    {
      id: 'years',
      label: 'Years of service',
      detail: `Rooted in New Hampshire since ${company.founded}`,
      value: YEARS_IN_BUSINESS,
      suffix: '',
    },
    {
      id: 'wells',
      label: 'Wells drilled (placeholder)',
      detail: 'Update with your verified total well count in siteData.js',
      value: 5000,
      suffix: '+',
      formatLocale: true,
    },
    {
      id: 'license',
      label: 'NH Water Well License',
      detail: 'Holder of the very first NH Water Well License',
      value: 1,
      prefix: '#',
      suffix: '',
    },
    {
      id: 'dispatch',
      label: 'Days a week dispatch',
      detail: '7-day emergency response when water stops',
      value: 7,
      suffix: '/7',
    },
  ],

  // Edit or expand milestone entries here
  milestones: [
    {
      year: '1936',
      title: 'Founded in the Contoocook Valley',
      text: 'Contoocook Artesian Well Company begins drilling dependable water wells for New Hampshire homes and farms.',
    },
    {
      year: '1963',
      title: 'Community & Craftsmanship',
      text: 'Wayne Patenaude leads the company with 7-day customer care and helps build Pats Peak Ski Area in Henniker.',
    },
    {
      year: 'License #1',
      title: 'First NH Water Well License',
      text: 'Recognized with New Hampshire’s very first Water Well License for safe, anti-contamination construction.',
    },
    {
      year: '3rd Gen',
      title: 'Patenaude Family Continuity',
      text: 'Vice President Rick Patenaude carries forward the promise that our family name stands behind every job.',
    },
    {
      year: String(CURRENT_YEAR),
      title: 'Modern Aquifer-to-Tap Care',
      text: 'Serving Southern and Central New Hampshire with drilling, pump systems, hydrofracturing, and filtration.',
    },
  ],

  // Edit project showcase entries here
  featuredWork: [
    {
      id: 'proj-1',
      image:
        'https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=800&q=75',
      alt: 'Tracked heavy field drilling rig on rocky terrain framed by evergreens and overcast mountain skies',
      location: 'Henniker, NH [Placeholder]',
      category: 'Well Drilling [Placeholder]',
      title: 'Bedrock Rig Site Setup [Placeholder]',
    },
    {
      id: 'proj-2',
      image:
        'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=800&q=75',
      alt: 'Blue pressurized water pump motor connected to stainless steel piping manifold',
      location: 'Concord, NH [Placeholder]',
      category: 'Pump Systems [Placeholder]',
      title: 'Pressurized Pump Manifold [Placeholder]',
    },
    {
      id: 'proj-3',
      image:
        'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=75',
      alt: 'Clear cool-blue water ripples flowing cleanly under soft natural daylight',
      location: 'Hopkinton, NH [Placeholder]',
      category: 'Clean Water [Placeholder]',
      title: 'Clear Artesian Flow [Placeholder]',
    },
    {
      id: 'proj-4',
      image:
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=75',
      alt: 'Snow-dusted granite peaks rising behind a dense northern evergreen forest under cool blue sky',
      location: 'White Mountains, NH [Placeholder]',
      category: 'Winter Service [Placeholder]',
      title: 'Alpine Watershed Line [Placeholder]',
    },
    {
      id: 'proj-5',
      image:
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=75',
      alt: 'Tranquil rural New Hampshire style river valley bordered by tall pines and rocky bluffs',
      location: 'Contoocook Valley, NH [Placeholder]',
      category: 'Rural Wells [Placeholder]',
      title: 'Valley Property Well [Placeholder]',
    },
    {
      id: 'proj-6',
      image:
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=75',
      alt: 'Clean modern residential bathroom sink, faucet, and fixtures in bright cool light',
      location: 'Manchester, NH [Placeholder]',
      category: 'Water Filtration [Placeholder]',
      title: 'Home Filtration Fixtures [Placeholder]',
    },
  ],

  // Replace placeholder testimonials below with verified customer quotes
  testimonials: [
    {
      id: 'quote-1',
      quote:
        '[Placeholder Testimonial] Our pump failed on a Sunday evening and Contoocook had water running again before Monday morning. Honest pricing and calm, capable technicians.',
      highlight: 'water running again before Monday morning', // [Placeholder]
      author: 'Homeowner — Henniker, NH',
      detail: 'Emergency Pump Replacement',
    },
    {
      id: 'quote-2',
      quote:
        '[Placeholder Testimonial] As custom homebuilders in Merrimack County, we rely on ForWater because their crews show up on schedule and handle drilling through filtration cleanly.',
      highlight: 'handle drilling through filtration cleanly', // [Placeholder]
      author: 'Local Builder — Concord, NH',
      detail: 'New Construction Wells',
    },
    {
      id: 'quote-3',
      quote:
        '[Placeholder Testimonial] Hydrofracturing brought our sluggish well back to strong, consistent pressure without the cost of drilling a brand-new well.',
      highlight: 'strong, consistent pressure', // [Placeholder]
      author: 'Property Owner — Hopkinton, NH',
      detail: 'Hydrofracturing & Yield Service',
    },
  ],
}
