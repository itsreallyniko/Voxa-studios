import type { Ad } from './types'

const META = '5 min read · Voxa Journal'
const MORE = 'Read the full breakdown →'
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
      'Your calendar caps your income. What you know doesn’t. A practical guide to turning what you already teach into a course, and the step that stalls most people.',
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
      'You built the program. It just lives in your head and a PDF. Here’s how coaches are turning their method into a course clients can follow without them.',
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
      'If you answer the same questions on every call, you already have a course outline. Here’s how to package it, price it and launch it to the people who already ask.',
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
      'Sound familiar? Here’s why courses work as a second income stream for coaches, and how to pick, outline and price your first one.',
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
      'Your schedule fills up. Your method doesn’t have to wait for it. A practical guide to turning your training into a course people can follow on their own time.',
    headline: 'Your method, as a course',
    description: '5 min read',
  },
  {
    id: 'c-wellness',
    style: 'C',
    niche: 'wellness practitioners',
    title: '4 signs your workshop should be a course:',
    items: [
      'You teach the same tools in every first session',
      'Your waitlist is longer than your week',
      'People ask for something between sessions',
      'Your workshop slides are already done',
    ],
    more: MORE,
    primaryText:
      'You teach the same foundations again and again. A short course can carry that part, so your live time goes where it matters most.',
    headline: 'Turn your workshop into a course',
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
      'If you train agents, you’ve already built the curriculum. Here’s how trainers are turning it into a course that onboards people without another Zoom call.',
    headline: 'Turn your training into a course',
    description: '5 min read',
  },

  // ── D · editorial card ─────────────────────────────────────────────
  {
    id: 'd-general',
    style: 'D',
    niche: 'general',
    kicker: 'Tampa · Business',
    title: 'How local coaches are turning what they already teach into a second income stream',
    meta: META,
    photo: '/horizon/Gallery Images Creator/Horizon_Creator_Vertical-1.jpg',
    primaryText:
      'Your calendar has a ceiling. What you know doesn’t. Read how coaches are packaging their expertise into a course, and the step that stalls most of them.',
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
      'One recording, sold many times. A practical guide for trainers and coaches who want their method to reach people beyond their schedule.',
    headline: 'Your method, as a course',
    description: '5 min read',
  },
  {
    id: 'd-wellness',
    style: 'D',
    niche: 'wellness practitioners',
    kicker: 'Tampa · Wellness',
    title: 'How wellness coaches are reaching people beyond their calendar',
    meta: META,
    photo: '/horizon/Gallery Images Desk/Horizon_Desk_Horizontal.jpg',
    primaryText:
      'Your waitlist says people want what you teach. A course lets them start now. Here’s how to pick, outline and launch your first one.',
    headline: 'Turn your workshop into a course',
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
      'Same onboarding, every quarter? Record it once. A practical guide to turning your agent training into a course.',
    headline: 'Turn your training into a course',
    description: '5 min read',
  },
]
