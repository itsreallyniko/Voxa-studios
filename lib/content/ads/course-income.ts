import type { Ad } from './types'

const META = '5 min read · Voxa Journal'
const MORE = 'Read the full story →'
const HEADLINE = 'Turn what you teach into a course'

// First batch for the course article: B × 3, C × 4, D × 4. Copy follows the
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
    description: '5 min read',
  },
  {
    id: 'b-fitness',
    style: 'B',
    niche: 'fitness coaches',
    noteTitle: '12-week program',
    noteLines: [
      { text: 'outline phases', struck: true },
      { text: 'write workouts', struck: true },
      { text: 'build the PDF', struck: true },
      { text: 'film the videos' },
    ],
    noteFinal: '…next month?',
    caption: 'Your program is written.',
    captionAccent: 'The filming isn’t.',
    primaryText:
      'Your program lives in your head and a PDF. More coaches are turning theirs into lessons clients follow on their own time. A short read on the shift.',
    headline: 'Your program, as a course',
    description: '5 min read',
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
    description: '5 min read',
  },

  // ── C · list post ──────────────────────────────────────────────────
  {
    id: 'c-general',
    style: 'C',
    niche: 'general',
    title: '4 signs your expertise should already be a course:',
    items: [
      'You answer the same questions every week',
      'Your calendar is the ceiling on your income',
      'Clients ask “do you have something I can watch?”',
      'You’ve outlined it… twice',
    ],
    more: MORE,
    primaryText:
      'Sound familiar? The course is becoming what the book used to be for experts. A short read on what changed, and why it is still early.',
    headline: HEADLINE,
    description: '5 min read',
  },
  {
    id: 'c-fitness',
    style: 'C',
    niche: 'fitness coaches',
    title: '4 signs your training method should be a course:',
    items: [
      'Clients ask for the same plan every month',
      'Your schedule is full by 9am',
      'Followers keep asking “where do I start?”',
      'You’ve written the program. Twice.',
    ],
    more: MORE,
    primaryText:
      'Your schedule fills up. Your method doesn’t have to. A short read on why trainers are recording what they teach.',
    headline: 'Your method, as a course',
    description: '5 min read',
  },
  {
    id: 'c-legal',
    style: 'C',
    niche: 'attorneys',
    title: '4 signs your legal know-how should be a course:',
    items: [
      'Clients ask the same process questions before every consult',
      'You walk every new client through the same steps',
      'Your best explanations live in long emails',
      'You’ve thought about a client guide. More than once.',
    ],
    more: MORE,
    primaryText:
      'Clients ask the same questions before every consult. A short read on how attorneys and other experts are recording what they explain every week.',
    headline: 'Turn your expertise into a course',
    description: '5 min read',
  },
  {
    id: 'c-realestate',
    style: 'C',
    niche: 'real estate trainers',
    title: '4 signs your agent training should be a course:',
    items: [
      'New agents ask you the same ten questions',
      'You run the same onboarding every quarter',
      'Your best advice lives in old Zoom recordings',
      'You’ve thought about it. More than once.',
    ],
    more: MORE,
    primaryText:
      'If you train agents, you’ve already built the curriculum. A short read on how trainers are turning it into a course instead of another Zoom call.',
    headline: 'Turn your training into a course',
    description: '5 min read',
  },

  // ── D · editorial card ─────────────────────────────────────────────
  {
    id: 'd-general',
    style: 'D',
    niche: 'general',
    kicker: 'Tampa · Ideas',
    title: 'The course is the new book: how experts are sharing what they know',
    meta: META,
    photo: '/horizon/Gallery Images Creator/Horizon_Creator_Vertical-1.jpg',
    primaryText:
      'A generation ago, an expert with something to teach wrote a book. Today, more of them record a course. Here is what changed.',
    headline: HEADLINE,
    description: '5 min read',
  },
  {
    id: 'd-fitness',
    style: 'D',
    niche: 'fitness coaches',
    kicker: 'Tampa · Fitness',
    title: 'Why trainers are recording their programs instead of repeating them',
    meta: META,
    photo: '/executive/Gallery Images Creator/Preview_Creator3.JPG',
    primaryText:
      'From shorthand lessons by mail to programs on your phone. A short read on why trainers are recording what they teach.',
    headline: 'Your method, as a course',
    description: '5 min read',
  },
  {
    id: 'd-legal',
    style: 'D',
    niche: 'attorneys',
    kicker: 'Tampa · Law',
    title: 'Why attorneys are recording the explanations they give every client',
    meta: META,
    photo: '/executive/Gallery Images Desk/Desk_Side.JPG',
    primaryText:
      'Part book, part class, part conversation. A short read on why attorneys are recording the explanations they give every client.',
    headline: 'Turn your expertise into a course',
    description: '5 min read',
  },
  {
    id: 'd-realestate',
    style: 'D',
    niche: 'real estate trainers',
    kicker: 'Tampa · Real Estate',
    title: 'Why trainers are turning agent onboarding into a course',
    meta: META,
    photo: '/executive/Gallery Images Desk/Preview_Desk.JPG',
    primaryText:
      'Same onboarding, every quarter? A short read on why trainers are recording it once.',
    headline: 'Turn your training into a course',
    description: '5 min read',
  },
]
