// Edit this file to update your site. No other code changes needed.

export const profile = {
  name: 'Abhi Josyula',
  email: 'abhijosyu@gmail.com',
  instagram: 'yourhandle', // TODO: your handle, without the @
  year: 2026,
}

export const hero = {
  kicker: 'Graphic design / social media',
  intro:
    "I design Instagram posts, flyers and social graphics, including everything for NU Rangila, my college dance team. I'm taking on new projects and would love to design for your brand, business, club or event.",
  // Platforms shown under the intro: everything is sized to each one's specs.
  platforms: ['Instagram', 'TikTok', 'Facebook', 'X'],
  images: ['workshop', 'spot-kena', 'recap-1'], // file names in public/img (without .webp)
}

// The strip that scrolls under the hero: the kinds of design you do.
export const ticker = [
  'Carousels',
  'Feed posts',
  'Event flyers',
  'Story graphics',
  'Photo editing',
  'Spotlights',
  'Collage',
  'Templates',
]

// Results strip above Selected work. [big number, what it means]. Add or remove rows freely.
export const stats = [
  ['300%+', 'increase in revenue for clients'],
  ['500K+', 'views brought to clients in the past 30 days'],
  ['150%+', 'increase in followers for clients'],
]

export const workIntro =
  'Grouped by format, from event promo to recap carousels and template systems. Tap any design to see it full size.'

// Each project becomes one carousel. Images live in public/img/.
// format = the small label above the title (keep it factual: type, ratio, count).
export const projects = [
  {
    label: 'Carousel design',
    format: 'IG carousel · 4:5 · 5 slides',
    title: 'Season recap carousel',
    text: "A swipe-through recap of NU Rangila's competition season, one slide per event. Chrome 3D objects, chain linework and photo collages tie the slides together so the set reads as one piece.",
    tags: ['Instagram carousel', 'Photo collage', 'Series design'],
    images: [
      ['recap-1', 'Season 15 cover slide'],
      ['recap-2', 'NJ Naach, Trenton NJ'],
      ['recap-3', 'Legacy on Broad, Philadelphia PA'],
      ['recap-4', 'Tufaan, Chicago IL'],
      ['recap-5', 'Amherst Agni, Amherst MA'],
    ],
  },
  {
    label: 'Event promotion',
    format: 'IG feed · 4:5 · 4 posts',
    title: 'Event and fundraiser flyers',
    text: 'Promo for a workshop, tryouts, a Playa Bowls fundraiser night and a Venmo dare board. Each one puts the date, price and how to join where you see it first.',
    tags: ['Event flyers', 'Fundraising', 'Info design'],
    images: [
      ['workshop', 'Dance workshop flyer'],
      ['tryouts', '2026 tryouts announcement'],
      ['playa', 'Restaurant fundraiser flyer'],
      ['dareboard', 'Fundraiser dare board'],
    ],
  },
  {
    label: 'Template systems',
    format: 'IG feed · 4:5',
    title: 'People spotlights',
    text: "Two reusable templates for introducing people, which works for any business, club or team. One features a role and fun facts, the other adds a music-player card with each person's song pick.",
    tags: ['Template system', 'Photo cutouts'],
    images: [
      ['spot-kena', 'Board spotlight: Kena, treasurer'],
      ['spot-akshitha', 'Member spotlight: Akshitha'],
      ['spot-nikita', 'Member spotlight: Nikita'],
      ['spot-tia', 'Member spotlight: Tia'],
    ],
  },
  {
    label: 'Stories',
    format: 'IG story · 9:16 · 2 stories',
    title: 'Story graphics',
    text: 'Story graphics for takeovers and birthdays, built as templates that can be reused again and again.',
    tags: ['Instagram stories', 'Templates'],
    images: [
      ['takeover', 'Story takeover graphic'],
      ['birthday', 'Birthday story graphic'],
    ],
  },
]

// The phone mockup: nine feed posts shown together the way followers see them.
export const feed = {
  title: 'Made to sit next to each other',
  text: "Every post is curated to sit seamlessly next to the others, so the whole feed feels cohesive and builds a clear brand identity.",
  images: ['recap-1', 'workshop', 'spot-kena', 'tryouts', 'spot-akshitha', 'playa', 'recap-2', 'dareboard', 'recap-3'],
}

export const services = [
  ['Event flyers', 'Shows, workshops, fundraisers and meetups, sized for feed and story.'],
  ['Instagram carousels', 'Recaps, announcements, product and info posts that people swipe through.'],
  ['Story templates', 'Promos, takeovers, birthdays and countdowns you can reuse again and again.'],
  ['Spotlights', 'Templates to introduce your team, staff, members or customers.'],
  ['Promotional posts & ads', 'Eye-catching promos and ad graphics for launches, sales, deals and offers.'],
]
