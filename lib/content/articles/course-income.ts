import type { Article } from './types'

// Value-first article about the course as a new medium: Voxa appears only in `voxaSection`. Every statistic is
// cited and was checked on the source page (2026-12-14).
export const courseIncomeArticle: Article = {
  slug: 'course-income',
  packageType: 'course',
  title: 'The Course Is the New Book: How Experts Are Sharing What They Know',
  description:
    'A generation ago, experts with something to teach wrote a book. Now more of them record a course. A short look at what changed, what makes a course different, and why it is still early.',
  kicker: 'Tampa · Ideas',
  headline: 'The course is the new book',
  dek: 'A generation ago, an expert with something to teach wrote a book. Today, more of them record a course. Here is what changed, and why it is still early.',
  heroImage: {
    src: '/horizon/Gallery Images Creator/Horizon_Creator_Vertical.jpg',
    alt: 'A presenter set with a camera, lights and a teleprompter',
  },
  hook: [
    'For most of history, learning from an expert meant one of two things: **being in the room with them, or reading what they wrote.** The book was how knowledge travelled beyond the room.',
    'That is quietly changing. Coaches, trainers, therapists, consultants and craftspeople are recording what they teach as short video lessons, and people are buying those lessons the way they once bought books. It is one of the bigger shifts in how know-how moves from one person to another, and most people have not noticed it yet.',
  ],
  promise: [
    'How learning by mail became learning on your phone',
    'What makes a course different from a book, a class or a video',
    'Why the expert-made course is still in its early days',
  ],
  sections: [
    {
      id: 'short-history',
      heading: 'From shorthand by mail to lessons on your phone',
      blocks: [
        {
          kind: 'p',
          text: 'Learning from someone you never meet is older than it looks. In the 1840s, Isaac Pitman taught his shorthand system by post in England: students copied passages and mailed them back for correction. For more than a century after that, “distance learning” mostly meant envelopes.',
        },
        {
          kind: 'p',
          text: 'Radio and television classes followed, and then universities put whole lectures online. By 2012 those big open courses drew so much attention that The New York Times called it “The Year of the MOOC.”',
        },
        {
          kind: 'p',
          text: 'What is new now is **who is teaching.** Filming, hosting and selling a course used to need a university or a publisher behind you. Today a personal trainer, a therapist or a bookkeeper can publish a course the way an author once published a book, without anyone’s permission.',
        },
        {
          kind: 'stat',
          value: '$325 billion',
          label: 'The estimated size of the global e-learning market in 2025, with self-paced learning making up about 63% of it.',
          sourceId: 'arizton-elearning',
        },
      ],
    },
    {
      id: 'what-a-course-is',
      heading: 'Part book, part class, part conversation',
      blocks: [
        {
          kind: 'p',
          text: 'A course is not just a long video, or a book with pictures, or a class without a classroom. It borrows something from each.',
        },
        {
          kind: 'list',
          items: [
            '**From the book:** it is made once, and anyone can pick it up anywhere, at any hour.',
            '**From the class:** it moves in order, one step at a time, toward something the learner can do at the end.',
            '**From being in the room:** you see and hear the teacher. Their face, their tone and the way they show you something all come through.',
          ],
        },
        {
          kind: 'p',
          text: 'That last part is what a book could never carry, and it is why courses suit practical skills so well. You can read about a deadlift, a breathing technique or a hard conversation with a client, but it is far easier to learn by watching someone do it.',
        },
        {
          kind: 'stat',
          value: '63%',
          label: 'of people would most like to learn about a product or service by watching a short video.',
          sourceId: 'wyzowl-2026',
        },
      ],
    },
    {
      id: 'new-teachers',
      heading: 'A new kind of teacher',
      blocks: [
        {
          kind: 'p',
          text: 'Some of the most useful courses being made today do not come from institutions at all. They come from practitioners: people who do the work every day and have found a way of doing it that works.',
        },
        {
          kind: 'list',
          items: [
            'A fitness coach turns a 12-week program into lessons clients follow before work.',
            'A wellness practitioner records the tools taught in every first session, so clients can return to them between visits.',
            'A real estate trainer turns new-agent onboarding into a short series instead of repeating it every quarter.',
            'A business coach records the answers to the questions every new client asks in their first month.',
          ],
        },
        {
          kind: 'p',
          text: 'In each case the course does not replace the person. It carries the part of their teaching that is the same every time, so their live time can go to the part that is not.',
        },
      ],
    },
    {
      id: 'what-good-courses-share',
      heading: 'What the best expert-made courses have in common',
      blocks: [
        {
          kind: 'p',
          text: 'Expert-made courses vary as much as the experts do, but the ones people actually finish tend to share a few traits.',
        },
        {
          kind: 'list',
          items: [
            '**One clear outcome.** The learner can say what they will be able to do after the last lesson.',
            '**Short lessons.** Five to fifteen minutes is easier to watch, easier to finish and easier to update later.',
            '**The teacher is present.** You see and hear a person, not only a slide deck with a voice over it.',
            '**It is made with care.** It looks and sounds like it is worth the learner’s time.',
          ],
        },
        {
          kind: 'p',
          text: 'That last trait is easy to underestimate. When someone is deciding whether to trust a teacher they have never met, how a lesson looks and sounds becomes part of the lesson.',
        },
        {
          kind: 'stat',
          value: '89%',
          label: 'of consumers say video quality affects how much they trust a brand.',
          sourceId: 'wyzowl-2026',
        },
      ],
    },
    {
      id: 'still-early',
      heading: 'Why it is still early',
      blocks: [
        {
          kind: 'p',
          text: 'The printed book had a few hundred years to become ordinary. The course made by an independent expert has had about a decade. Most of what people know how to teach still lives only in their heads, their sessions and their inbox.',
        },
        {
          kind: 'p',
          text: 'That is what makes this moment interesting. The habits are already here: people are used to learning on their own schedule, from a screen, from someone they have never met. The supply has not caught up. In most fields, and in most cities, the definitive course on a practical skill has not been made yet.',
        },
        {
          kind: 'callout',
          title: 'A question worth sitting with',
          text: 'If you could teach one thing to someone you will never meet, what would it be? For many experts, that answer is where a first course starts.',
        },
      ],
    },
  ],
  voxaSection: {
    heading: 'If you ever decide to record yours',
    blocks: [
      {
        kind: 'p',
        text: 'Voxa Studios is a production studio in Tampa where experts film their courses. You bring your outline or slides; the cameras, lights, audio and teleprompter are ready when you arrive, and a producer runs the session so you can focus on teaching. Your slides can be recorded alongside you, and lessons come back edited at the level of polish you choose.',
      },
      {
        kind: 'p',
        text: 'Every course is different, so the scope is built around yours, from a few short lessons to a full program. If you are curious, the estimate below shows a rough range in a minute.',
      },
    ],
    ctaLabel: 'See a rough estimate',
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
      question: 'How is a course different from a webinar or a YouTube video?',
      answer:
        'A webinar happens once, live. A video usually stands alone. A course is a set of lessons in a planned order, built to take the learner to one clear outcome they can reach on their own schedule.',
    },
    {
      question: 'Do courses replace coaching or one-on-one work?',
      answer:
        'Usually not. Most experts use a course to carry the parts of their teaching that are the same every time, and keep their live time for the parts that need a person.',
    },
    {
      question: 'How long is a typical expert-made course?',
      answer:
        'Many are shorter than people expect: often 5 to 10 lessons of 5 to 15 minutes each, focused on one result.',
    },
  ],
}
