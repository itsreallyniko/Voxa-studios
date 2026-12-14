import type { Article } from './types'

// Structure only for now; full copy and cited sources land in a later task.
export const courseIncomeArticle: Article = {
  slug: 'course-income',
  packageType: 'course',
  title: 'How Tampa Coaches Turn What They Teach Into a Second Income Stream',
  description:
    'A practical guide for coaches and specialists: why courses work as a revenue stream, how to pick and outline one, and why most stall before launch.',
  kicker: 'Tampa · Business',
  headline: 'How Tampa coaches are turning what they already teach into a second income stream',
  dek: "Your calendar has a ceiling. What you know doesn't.",
  heroImage: {
    src: '/horizon/Gallery Images Creator/Horizon_Creator_Vertical.jpg',
    alt: 'A presenter set with a camera and teleprompter',
  },
  hook: [
    'If you coach, consult or teach for a living, your income has a hard limit: the hours you can be in the room.',
    'The good news: what clients pay you for is already built. A course lets people buy it while you are with someone else.',
  ],
  promise: [
    'Why courses work as a revenue stream',
    'How to pick and outline your first course',
    'Why most courses stall before launch',
  ],
  sections: [
    { id: 'one-recording', heading: 'One recording, sold many times', blocks: [{ kind: 'p', text: 'A session pays once. A recorded lesson pays every time it sells.' }] },
    { id: 'course-formats', heading: 'Three course formats that suit coaches', blocks: [{ kind: 'p', text: 'Signature course, mini course, client onboarding.' }] },
    { id: 'pick-a-topic', heading: 'Pick the topic people already ask you about', blocks: [{ kind: 'p', text: 'Your inbox is your market research.' }] },
    { id: 'outline', heading: 'Outline for the outcome, not the information', blocks: [{ kind: 'p', text: 'Start from what a student can do after the last lesson.' }] },
    { id: 'why-courses-stall', heading: 'Where most courses quietly stall', blocks: [{ kind: 'p', text: 'Most courses fail before they are finished.' }] },
    { id: 'price-and-launch', heading: 'Price it and launch it to the people who already ask', blocks: [{ kind: 'p', text: 'Your first buyers already know you.' }] },
  ],
  voxaSection: {
    heading: 'If filming is the step you keep putting off',
    blocks: [{ kind: 'p', text: 'At Voxa we film your lessons in a few studio sessions.' }],
    ctaLabel: 'See what your course would cost',
  },
  sources: [],
}
