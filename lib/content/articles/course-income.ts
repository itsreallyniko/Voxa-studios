import type { Article } from './types'

// Value-first article: Voxa appears only in `voxaSection`. Every statistic is
// cited and was checked on the source page (2026-12-14).
export const courseIncomeArticle: Article = {
  slug: 'course-income',
  packageType: 'course',
  title: 'How Tampa Coaches Turn What They Teach Into a Second Income Stream',
  description:
    'A practical guide for coaches and specialists: why courses work as a second income stream, how to pick and outline your first one, and why most stall before launch.',
  kicker: 'Tampa · Business',
  headline: 'How Tampa coaches are turning what they already teach into a second income stream',
  dek: "Your calendar has a ceiling. What you know doesn't. A practical guide to packaging your expertise into a course, and the step that stalls most people.",
  heroImage: {
    src: '/horizon/Gallery Images Creator/Horizon_Creator_Vertical.jpg',
    alt: 'A presenter set with a camera, lights and a teleprompter',
  },
  hook: [
    'If you coach, consult or teach for a living, your income has a hard limit: **the number of hours you can be in the room.** Raising your rates helps, but you still run out of hours.',
    'The good news is that the thing clients pay you for is already built. It lives in your head, your slides and the questions you answer every week. A course turns it into something people can buy while you are with another client, or not working at all.',
  ],
  promise: [
    'Why courses work as a second income stream',
    'How to pick, outline and price your first course',
    'Why most courses stall before launch, and how to avoid it',
  ],
  sections: [
    {
      id: 'one-recording',
      heading: 'One recording, sold many times',
      blocks: [
        {
          kind: 'p',
          text: 'A one-on-one session pays once. A lesson you record can pay every time someone buys it. That is the whole idea, and it changes the math of your business: your time goes into making the course once, and the selling can happen without you.',
        },
        {
          kind: 'p',
          text: 'People are already used to learning this way. Most online learning today happens on the learner’s own schedule, not in a live class.',
        },
        {
          kind: 'stat',
          value: '$325 billion',
          label: 'The estimated size of the global e-learning market in 2025, with self-paced learning making up about 63% of it.',
          sourceId: 'arizton-elearning',
        },
        {
          kind: 'p',
          text: 'A course also does not have to replace your coaching. For most experts it sits beside it: an entry point for people who are not ready for your full rate, and a follow-up for clients who want to keep going.',
        },
      ],
    },
    {
      id: 'course-formats',
      heading: 'Three course formats that suit coaches',
      blocks: [
        {
          kind: 'p',
          text: 'You do not need to build a 40-lesson program on day one. Most coaches start with one of three shapes:',
        },
        {
          kind: 'list',
          items: [
            '**A mini course** that solves one specific problem in 5 to 8 short lessons. It is the fastest to make and works well as a low-priced first step into your coaching.',
            '**A signature course** that teaches your full method, start to finish. It takes longer, but it becomes the main product you are known for.',
            '**Client onboarding videos** that cover the basics every new client needs. You may never sell these on their own, but they give you back hours of repeated explaining.',
          ],
        },
        {
          kind: 'p',
          text: 'If you are unsure, start with the mini course. It is the quickest way to learn what your audience will actually pay for.',
        },
      ],
    },
    {
      id: 'pick-a-topic',
      heading: 'Pick the topic people already ask you about',
      blocks: [
        {
          kind: 'p',
          text: 'The best course topic is rarely a new idea. It is the question you have answered so many times you could do it in your sleep. Your inbox, your DMs and your discovery calls are your market research.',
        },
        {
          kind: 'list',
          items: [
            'Write down the five questions clients ask most in their first month.',
            'Circle the one where the answer leads to a clear, visible result.',
            'Ask ten past clients or followers whether they would have paid for that answer as a short course. Their replies tell you more than any survey.',
          ],
        },
        {
          kind: 'quote',
          text: '“I kept answering the same questions on every call. Recording them once gave me my evenings back.”',
        },
      ],
    },
    {
      id: 'outline',
      heading: 'Outline for the outcome, not the information',
      blocks: [
        {
          kind: 'p',
          text: 'The most common outlining mistake is trying to include everything you know. Students do not buy information; they buy a result. Start from the end: what can someone do after the last lesson that they could not do before?',
        },
        {
          kind: 'list',
          items: [
            '**Write the outcome in one sentence.** For example: “Plan a week of meals that hits your protein target.”',
            '**List the steps to get there.** Each step becomes a lesson.',
            '**Cut anything that does not move a student toward the outcome.** Save it for a second course.',
            '**Keep lessons short.** Five to fifteen minutes per lesson is easier to watch, easier to finish and easier to update later.',
          ],
        },
        {
          kind: 'callout',
          title: 'A quick test',
          text: 'If a lesson’s title does not describe something the student will be able to do, it is probably background. Fold it into another lesson or cut it.',
        },
      ],
    },
    {
      id: 'why-courses-stall',
      heading: 'Where most courses quietly stall',
      blocks: [
        {
          kind: 'p',
          text: 'Most courses do not fail at launch. They fail before they are finished. The outline gets written, the slides get made, and then it is time to film.',
        },
        {
          kind: 'list',
          items: [
            'Filming at home turns every lesson into a project: setting up lights, fighting echo, redoing takes when the dog barks.',
            'Editing takes longer than recording, so finished lessons pile up slowly.',
            'The result can look less polished than the price you want to charge, so you hesitate to share it.',
          ],
        },
        {
          kind: 'p',
          text: 'That last point matters more than it seems. Buyers judge the quality of what they are about to learn by how it looks and sounds.',
        },
        {
          kind: 'stat',
          value: '89%',
          label: 'of consumers say video quality affects how much they trust a brand.',
          sourceId: 'wyzowl-2026',
        },
        {
          kind: 'p',
          text: 'The courses that do get finished usually have one thing in common: **filming is treated as a short, planned block of time instead of an open-ended project.** Batch your lessons into a few sessions, script or bullet each one, and set a date the filming is done.',
        },
      ],
    },
    {
      id: 'price-and-launch',
      heading: 'Price it and launch it to the people who already ask',
      blocks: [
        {
          kind: 'p',
          text: 'Your first buyers are the people who already know you: past clients, newsletter readers and followers who keep asking how you do what you do. You do not need a big audience to start; you need a clear offer for a small one.',
        },
        {
          kind: 'list',
          items: [
            '**Price against the result, not the runtime.** A two-hour course that saves someone months is worth more than ten hours of theory.',
            '**Open with a founding price** for your existing audience, and ask for honest feedback in return.',
            '**Use short clips from your lessons** to show people what the course feels like. People want to see before they buy.',
            '**Improve, then raise the price.** Version one only has to be clear and useful.',
          ],
        },
        {
          kind: 'stat',
          value: '63%',
          label: 'of people would most like to learn about a product or service by watching a short video.',
          sourceId: 'wyzowl-2026',
        },
      ],
    },
  ],
  voxaSection: {
    heading: 'If filming is the step you keep putting off',
    blocks: [
      {
        kind: 'p',
        text: 'This is the part we handle at Voxa Studios in Tampa. You come in with your outline or slides, and we film your lessons in a few focused studio sessions. The cameras, lights, audio and teleprompter are set before you arrive, and a producer runs everything, so you only have to teach. Your screen can be recorded alongside you, so your slides and your face end up in one lesson.',
      },
      {
        kind: 'p',
        text: 'Lessons come back edited, with color and audio cleaned up, at the level of polish you choose. Already recorded at home? We can edit what you have. Scope is built around your course, whether that is a five-lesson mini course or a full program.',
      },
    ],
    ctaLabel: 'See what your course would cost',
  },
  sources: [
    {
      id: 'arizton-elearning',
      title: 'Global E-Learning Market Research Report 2026–2031',
      publisher: 'Arizton Advisory & Intelligence',
      url: 'https://www.arizton.com/market-reports/e-learning-market-size-2025',
      year: 2026,
    },
    {
      id: 'wyzowl-2026',
      title: 'Video Marketing Statistics 2026 (State of Video Marketing)',
      publisher: 'Wyzowl',
      url: 'https://wyzowl.com/video-marketing-statistics/',
      year: 2026,
    },
  ],
  faqs: [
    {
      question: 'Do I need a big audience before making a course?',
      answer:
        'No. Many coaches start by selling to past clients and a small email list. A clear course for a small audience usually beats a vague one for a big audience.',
    },
    {
      question: 'How long should my first course be?',
      answer:
        'As short as it can be while still delivering the result. For a first course, 5 to 8 lessons of 5 to 15 minutes each is a common, manageable size.',
    },
    {
      question: 'Can I film part of it myself?',
      answer:
        'Yes. Some coaches record their main lessons in a studio and add quick updates from home later. What matters is that the core lessons look and sound as good as your coaching.',
    },
  ],
}
