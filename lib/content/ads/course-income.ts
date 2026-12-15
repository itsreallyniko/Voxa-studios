import type { Ad } from './types'

const META = '6 min read · Voxa Journal'
const HEADLINE = 'Turn what you teach into a course'
const BUSINESS_HEADLINE = 'Add a course to what you sell'

// Course article: B × 4, C × 3, D × 3. Copy follows the
// voxa-social-content checklist: short lines, plain voice, no claims we can't
// back, scope stays flexible. Niko signs off before export for real.
export const courseIncomeAds: Ad[] = [
  // ── B · prop moment ────────────────────────────────────────────────
  {
    id: 'b-general',
    style: 'B',
    niche: 'general',
    noteTitle: 'Course idea',
    noteLines: [{ text: 'launch in…' }, { text: '2023', struck: true }, { text: '2024', struck: true }, { text: '2025', struck: true }],
    noteFinal: '2026?',
    caption: 'The course you keep moving to',
    captionAccent: 'next year.',
    primaryText:
      'A generation ago, experts wrote a book. Now more of them record a course. A short read on what changed, and why it is still early.',
    headline: HEADLINE,
    description: '6 min read',
  },
  // Business owners with a high-ticket done-for-you service: a course as a
  // lower-priced offer beside it. Three premises run side by side.
  {
    id: 'b-business-lost',
    style: 'B',
    niche: 'business owners',
    noteTitle: 'Calls this month',
    noteLines: [{ text: 'Said yes', tally: 2 }, { text: 'Too pricey', tally: 9 }],
    noteFinal: '→ a course?',
    caption: 'Most can’t afford your top offer.',
    captionAccent: 'Sell them a course.',
    captionFont: 'bold',
    primaryText:
      'Most people who get on a call with you can’t afford your done-for-you service. A course gives them a way to buy from you anyway. A short read on how business owners are adding one.',
    headline: BUSINESS_HEADLINE,
    description: '6 min read',
  },
  {
    id: 'b-business-gap',
    style: 'B',
    niche: 'business owners',
    noteTitle: 'My offers',
    noteLines: [{ text: 'Done-for-you  $10k' }, { text: 'Free call  $0' }],
    noteFinal: '→ Course  $___',
    caption: 'Your service sells to a few.',
    captionAccent: 'A course sells to the rest.',
    captionFont: 'serif',
    primaryText:
      'If your offers jump from a free call to a high-ticket service, most buyers fall into the gap. A short read on how a course can fill it.',
    headline: BUSINESS_HEADLINE,
    description: '6 min read',
  },
  {
    id: 'b-business-hours',
    style: 'B',
    niche: 'business owners',
    noteTitle: 'Income',
    noteLines: [{ text: 'Done-for-you ✓' }, { text: 'Consulting ✓' }, { text: 'Retainers ✓' }],
    noteFinal: '+ a course?',
    caption: 'A lower-priced offer,',
    captionAccent: 'without more hours.',
    captionFont: 'bold',
    primaryText:
      'Done-for-you work grows only as fast as your calendar. With a course, a new buyer needs no new hours. A short read on how course income works.',
    headline: BUSINESS_HEADLINE,
    description: '6 min read',
  },

  // ── C · list post ──────────────────────────────────────────────────
  {
    id: 'c-general',
    style: 'C',
    niche: 'general',
    eyebrow: 'Law · Real estate · Business',
    title: 'What professionals should know about online courses',
    items: [
      'Online learning is twice the book market',
      'The new teachers: lawyers, agents, owners',
      'Past clients can be audience enough',
      'Most courses stall at recording, not planning',
    ],
    primaryText:
      'For attorneys, real estate trainers and business owners who explain the same things every week. A short, sourced read on what’s really going on with online courses.',
    headline: HEADLINE,
    description: '6 min read',
  },
  {
    id: 'c-legal',
    style: 'C',
    niche: 'attorneys',
    eyebrow: 'Fair questions',
    title: 'What attorneys ask about online courses',
    items: [
      'Isn’t this just for internet gurus?',
      'Who buys a course from a lawyer?',
      'Do I need a big following?',
      'What would I even teach?',
    ],
    primaryText:
      'Fair questions. A short, sourced read on what’s really going on with online courses and who’s making them.',
    headline: 'Turn your expertise into a course',
    description: '6 min read',
  },
  {
    id: 'c-realestate',
    style: 'C',
    niche: 'real estate trainers',
    eyebrow: 'Fair questions',
    title: 'What trainers ask before recording onboarding',
    items: [
      'Isn’t everyone selling a course now?',
      'Will agents actually watch it?',
      'How long does recording take?',
      'Does it replace live training?',
    ],
    primaryText:
      'Fair questions. A short, sourced read on what’s really going on with online courses, and why trainers are recording onboarding once.',
    headline: 'Turn your training into a course',
    description: '6 min read',
  },

  // ── D · editorial card ─────────────────────────────────────────────
  {
    id: 'd-general',
    style: 'D',
    niche: 'general',
    kicker: 'Tampa · Explainer',
    title: 'What’s really going on with online courses',
    meta: META,
    photo: '/horizon/Gallery Images Desk/Horizon_Desk_Vertical.jpg',
    photoPosition: 'center 75%',
    primaryText:
      'A generation ago, an expert with something to teach wrote a book. Today, more of them record a course. Here is what changed.',
    headline: HEADLINE,
    description: '6 min read',
  },
  {
    id: 'd-legal',
    style: 'D',
    niche: 'attorneys',
    kicker: 'Tampa · Law',
    title: 'Why attorneys are recording the explanations they give every client',
    meta: META,
    photo: '/executive/Gallery Images Desk/Preview_Desk.JPG',
    photoPosition: 'center 60%',
    primaryText:
      'Part book, part class, part conversation. A short read on why attorneys are recording the explanations they give every client.',
    headline: 'Turn your expertise into a course',
    description: '6 min read',
  },
  {
    id: 'd-realestate',
    style: 'D',
    niche: 'real estate trainers',
    kicker: 'Tampa · Real Estate',
    title: 'Why trainers are turning agent onboarding into a course',
    meta: META,
    photo: '/executive/Gallery Images Desk/BTS_Desk.JPG',
    photoPosition: 'center 78%',
    primaryText:
      'Same onboarding, every quarter? A short read on why trainers are recording it once.',
    headline: 'Turn your training into a course',
    description: '6 min read',
  },
]
