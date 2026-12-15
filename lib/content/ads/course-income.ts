import type { Ad } from './types'

const META = '6 min read · Voxa Journal'
const HEADLINE = 'Turn what you teach into a course'

// First batch for the course article: B × 2, C × 3, D × 3. Copy follows the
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
  {
    id: 'b-business',
    style: 'B',
    niche: 'business coaches',
    noteTitle: 'Questions I answer every week',
    noteLines: [{ text: 'how do I price this?' }, { text: 'when do I hire?' }, { text: 'what do I post?' }],
    noteFinal: '→ course?',
    caption: 'You already teach this,',
    captionAccent: 'one call at a time.',
    primaryText:
      'If you answer the same questions on every call, you are already teaching a course, one call at a time. A short read on how experts are recording theirs.',
    headline: HEADLINE,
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
