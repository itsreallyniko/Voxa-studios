import type { Article } from './types'

// Value-first explainer on the course as a new medium: Voxa appears only in `voxaSection`. Every statistic is
// cited and was checked on the source page (2026-12-14).
export const courseIncomeArticle: Article = {
  slug: 'course-income',
  packageType: 'course',
  title: 'What’s Really Going On With Online Courses',
  description:
    'Online learning is now more than twice the size of the book market. An explainer on who is making courses, how course income differs from hourly income, and why it is still early.',
  kicker: 'Tampa · Explainer',
  headline: 'What’s really going on with online courses',
  dek: 'Online learning is now more than twice the size of the global book market, and growing faster. What the numbers say about who is making courses, how they earn, and why it is still early.',
  heroImage: {
    src: '/horizon/Gallery Images Desk/Horizon_Desk_Horizontal.jpg',
    alt: 'A bright studio desk set ready for recording course lessons',
  },
  hook: [
    'The average course creator earning six figures on Kajabi, one of the larger course platforms, has **309 paying customers.** That one number says a lot about a quiet shift in how experts share what they know.',
    'For most of the last century, an expert who wanted to teach beyond the room wrote a book. A second format now sits beside it: **the self-paced video course,** made not only by universities but by trainers, attorneys, coaches and consultants.',
    'If a course has been on your someday list for a while, this explainer looks at what the numbers say: how big the shift is, who is behind it, how the economics compare with teaching by the hour, and why most of it has not happened yet.',
  ],
  promise: [
    'How online learning compares with books, by the numbers',
    'Who is making courses now, and how big their audiences are',
    'How course income differs from hourly income',
    'What making a course involves, and why it is still early',
  ],
  sections: [
    {
      id: 'by-the-numbers',
      heading: 'Online learning is now more than twice the size of books',
      blocks: [
        {
          kind: 'p',
          text: 'Market estimates vary with how each industry is defined, but the direction is consistent. Online learning is already larger than the global book market, and it is growing more than twice as fast.',
        },
        {
          kind: 'bars',
          title: 'Estimated global market size',
          rows: [
            { label: 'Online learning, 2025', value: 325, display: '$325B', highlight: true },
            { label: 'Online learning, 2031', value: 665, display: '$665B', highlight: true },
            { label: 'Books, 2025', value: 143, display: '$143B' },
            { label: 'Books, 2031', value: 193, display: '≈ $193B' },
          ],
          note: 'Online learning: Arizton forecast. Books: Fortune Business Insights 2025 value; the 2031 figure applies the report’s 5.1% yearly growth rate.',
          sourceIds: ['arizton-elearning', 'fbi-books'],
        },
        {
          kind: 'p',
          text: 'Most of that learning happens on the learner’s own schedule rather than in a live class. That matters because self-paced lessons are the format an individual expert can realistically produce: recorded once, watched any time.',
        },
        {
          kind: 'stat',
          value: '63%',
          label: 'of the e-learning market in 2025 was self-paced, the largest single segment.',
          sourceId: 'arizton-elearning',
        },
      ],
    },
    {
      id: 'who-is-teaching',
      heading: 'The new teachers are practitioners',
      blocks: [
        {
          kind: 'p',
          text: 'Online courses were once associated mainly with universities. Much of the growth now comes from independent experts selling directly. Kajabi, one of the larger platforms built for them, reported in 2025 that its creators had earned more than **$10 billion** since it launched in 2010.',
        },
        {
          kind: 'stat',
          value: '$1.6 billion',
          label: 'earned by health and fitness creators on Kajabi, its largest category, ahead of business and finance and personal development at $1.4 billion each.',
          sourceId: 'netinfluencer-kajabi',
        },
        {
          kind: 'p',
          text: 'The people behind those numbers are rarely famous. Typical examples look like this:',
        },
        {
          kind: 'list',
          items: [
            'A fitness coach turns a 12-week program into lessons clients follow before work.',
            'An attorney records the plain-language explanations every new client needs, so consultations can start further along.',
            'A real estate trainer turns new-agent onboarding into a short series instead of repeating it every quarter.',
            'A business coach records the answers to the questions every new client asks in their first month.',
          ],
        },
      ],
    },
    {
      id: 'audience-size',
      heading: 'Audience size matters less than people assume',
      blocks: [
        {
          kind: 'p',
          text: 'A common assumption is that selling a course requires a large following. The platform data behind that 309 figure points the other way.',
        },
        {
          kind: 'stat',
          value: '309',
          label: 'paying customers is what the average six-figure earner on Kajabi has, along with 1,000 to 10,000 followers and an email list of about 4,000 people.',
          sourceId: 'netinfluencer-kajabi',
        },
        {
          kind: 'p',
          text: 'Past clients, referrals and a modest email list can be enough. In most cases the deciding factor is **a clear, specific outcome** (“plan a week of meals that hits your protein target,” “understand what happens at each step of your case”) rather than reach.',
        },
      ],
    },
    {
      id: 'two-models',
      heading: 'How course income differs from hourly income',
      blocks: [
        {
          kind: 'p',
          text: 'Most experts are paid for time. A course is paid for an explanation that has already been recorded. The two models respond very differently as demand grows.',
        },
        {
          kind: 'compare',
          title: 'The same expert, two models',
          columns: [
            {
              heading: 'Teaching by the hour only',
              lines: ['Income = hours × rate', 'Every new client needs new hours', 'Growth stops when the calendar is full'],
              result: '25 sessions a week × $120 ≈ $12,000 a month, with no room for more',
            },
            {
              heading: 'Hours plus a recorded course',
              lines: ['Income = hours × rate + buyers × price', 'A new buyer needs no new hours', 'Growth depends on reach, not on time'],
              result: 'The same $12,000 a month, plus 20 course buyers × $200 = $4,000 a month',
              highlight: true,
            },
          ],
          note: 'An illustration with round numbers, not a forecast. Real results depend on the topic, the price and how many people the course reaches.',
        },
        {
          kind: 'p',
          text: 'Most experts who add a course keep their hourly work. The course takes over the explanations that are the same every time, and the live hours go to the work that genuinely needs a person.',
        },
      ],
    },
    {
      id: 'what-good-courses-share',
      heading: 'What the courses people finish have in common',
      blocks: [
        {
          kind: 'list',
          items: [
            '**One clear outcome.** The learner can say what they will be able to do after the last lesson.',
            '**Short lessons.** Five to fifteen minutes is easier to watch, easier to finish and easier to update.',
            '**The teacher is present.** Learners see and hear a person, not only slides with a voice over them.',
            '**Production that matches the price.** It looks and sounds worth the learner’s time.',
          ],
        },
        {
          kind: 'p',
          text: 'The last point is easy to underestimate. When someone is deciding whether to trust a teacher they have never met, how a lesson looks and sounds becomes part of the lesson.',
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
      id: 'what-it-involves',
      heading: 'What making a course actually involves',
      blocks: [
        {
          kind: 'p',
          text: 'From the outside, a course looks like a set of videos. In practice it is three separate jobs, and most of the time goes into the last two.',
        },
        {
          kind: 'list',
          items: [
            '**Planning.** Choosing one outcome, outlining the lessons and writing a short script or bullet points for each. For a first course of 5 to 10 lessons, this is often a week or two of evenings.',
            '**Recording.** Lighting, sound, framing and retakes. Recorded alone at home, each lesson tends to become its own setup; recorded in planned blocks, several lessons can be filmed in one sitting.',
            '**Editing.** Cutting mistakes, cleaning up audio, adding slides or screen recordings and exporting each lesson. Editing commonly takes longer than the recording itself.',
          ],
        },
        {
          kind: 'p',
          text: 'This is also where many courses stall. Planning feels productive; recording and editing feel like a production project, so they get postponed. The experts who finish usually treat recording as a short, scheduled block rather than an open-ended task.',
        },
      ],
    },
    {
      id: 'still-early',
      heading: 'Why it is still early',
      blocks: [
        {
          kind: 'p',
          text: 'Distance learning is not new; mail-order shorthand lessons date back to the 1840s. What is new is the independent expert publishing a course without a university or publisher behind them, and that has had roughly a decade to develop. The printed book had centuries.',
        },
        {
          kind: 'p',
          text: 'The demand side is already in place: people are used to learning on their own schedule, from a screen, from someone they have never met. The supply side has not caught up. Most of what experts know how to teach still lives in their heads, their sessions and their inbox, and in most fields and most cities the definitive course on a practical skill has not been made yet.',
        },
        {
          kind: 'callout',
          title: 'A simple exercise',
          text: 'Write down the three questions clients ask most in their first month. For many experts, the answers to those three questions already form the outline of a first course.',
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
    photos: [
      {
        src: '/executive/Gallery Images Desk/Preview_Desk.JPG',
        alt: 'The Authority Desk Set at Voxa Studios, framed for a direct-to-camera lesson',
        caption: 'Authority Desk Set',
        position: 'center 55%',
      },
      {
        src: '/horizon/Gallery Images Desk/Horizon_Desk_Horizontal.jpg',
        alt: 'The Horizon Desk Set at Voxa Studios, a bright desk setup for recording lessons',
        caption: 'Horizon Desk Set',
        position: 'center 50%',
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
      id: 'fbi-books',
      title: 'Books Market Size, Share, Trends and Growth Report',
      publisher: 'Fortune Business Insights',
      url: 'https://www.fortunebusinessinsights.com/books-market-112540',
      year: 2026,
    },
    {
      id: 'netinfluencer-kajabi',
      title: 'Kajabi Platform Reports $10B in Creator Revenue as Business Models Shift',
      publisher: 'Net Influencer',
      url: 'https://www.netinfluencer.com/kajabi-platform-reports-10b-in-creator-revenue-as-business-models-shift/',
      year: 2025,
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
