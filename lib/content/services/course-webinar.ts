import type { ServicePage } from './types'

export const courseWebinar: ServicePage = {
  slug: 'course-webinar-tampa',
  published: true,
  lastModified: '2026-11-01',
  navLabel: 'Courses & Webinars',
  title: 'Course & Webinar Filming Studio in Tampa, FL | Voxa Studios',
  description:
    'Film online courses and webinars in a professional Tampa studio with a teleprompter, multi-cam recording and an on-site producer. Sessions from $300 / 90 min.',
  h1: 'A Tampa Studio for Filming Courses and Webinars',
  directAnswer:
    'Voxa Studios is a Tampa studio where coaches, consultants and business owners can film online courses and webinars on a professional set, with a teleprompter, multi-camera recording, lighting, audio and an on-site producer included. Sessions start at $300 for 90 minutes.',
  images: [
    {
      src: '/horizon/Gallery Images Desk/Horizon_Desk_Horizontal.jpg',
      alt: 'Horizon Desk Set with a studio microphone at a bright wooden desk',
      caption: 'Horizon Desk Set',
    },
    {
      src: '/executive/Gallery Images Desk/Preview_Desk.JPG',
      alt: 'Authority Desk Set with a studio microphone in front of a bookshelf',
      caption: 'Authority Desk Set',
    },
    {
      src: '/executive/Gallery Images Desk/BTS_Desk.JPG',
      alt: 'Studio light above the Authority Desk Set, behind the scenes',
      caption: 'Behind the scenes on the Authority Desk Set',
    },
  ],
  sections: [
    {
      heading: 'Sets for teaching on camera',
      body: [
        'The Horizon Desk Set is a bright solo desk built for teaching and course content. The Authority Desk Set is styled like a private office and suits expert breakdowns and direct-to-camera talks.',
        'Both offer two-camera coverage and are teleprompter-ready.',
      ],
    },
    {
      heading: 'Focus on your material',
      body: [
        'There is no gear to buy or set up. A producer is on-site to help with tech and direction, and a private green room gives you somewhere to prepare between takes.',
      ],
    },
    {
      heading: 'Screen recording and extra editing',
      body: [
        'Referencing slides or other material on your laptop? Screen recording is available, so you can capture what you are teaching from during your session.',
        'You can also ask about additional editing, such as motion graphics, overlays or a floating-head overlay on top of your screen. Tell us what you have in mind and we can work out what fits your course.',
      ],
    },
    {
      heading: 'Pricing and session length',
      body: [
        'Sessions start at $300 for 90 minutes. You can extend in 30-minute increments at $100 each, up to 5 hours. A free 15-minute tour is a good way to work out how to approach your course.',
      ],
    },
  ],
  delivery:
    'Sessions include same-day delivery of multi-cam files, with each camera angle as its own file, color-corrected and audio-synced, ready for your editor.',
  packageLink: { href: '/packages/course', label: 'Get a price estimate' },
  reviewTag: 'course',
  faqs: [
    {
      question: 'Do I need a script?',
      answer:
        'You bring your own material. A teleprompter is available on all sets if you want to read from a script.',
    },
    {
      question: 'Can I show what is on my laptop?',
      answer: 'Yes. Screen recording is available if you are referencing slides or other material on your laptop.',
    },
    {
      question: 'Can you add motion graphics or overlays?',
      answer:
        'Ask us about additional editing, such as motion graphics, overlays or a floating-head overlay on top of your screen.',
    },
    {
      question: 'Can I see the studio first?',
      answer: 'Yes. Free 15-minute tours are available by appointment.',
    },
  ],
}
