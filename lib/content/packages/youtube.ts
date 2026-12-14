import type { PackagePage } from './types'
import { AFTER_CALL_ANSWER, EDITING_ONLY_NOTE, levelPreviews } from './shared'

export const youtubePackage: PackagePage = {
  slug: 'youtube',
  title: 'YouTube Video Production in Tampa | Voxa Studios',
  description:
    'Plan your YouTube package: videos filmed on a Tampa studio set with a teleprompter and two cameras, then edited for your channel, with Shorts cut from the same session.',
  eyebrow: 'YouTube package',
  headline: 'Film a batch of YouTube videos in one session',
  intro:
    'Videos filmed on our Tampa studio sets with a teleprompter and two cameras, then edited for your channel, with Shorts cut from the same footage if you want them. Pick your videos and editing below for an instant price estimate.',
  whatYouGet: [
    {
      heading: 'Sets built for talking to camera',
      body: 'Desk and creator sets in two looks, styled and lit before you arrive, so your channel looks the same week after week.',
    },
    {
      heading: 'Batch your content',
      body: 'Teleprompter, two cameras and a producer on-site, so you can film several videos in one session instead of one at a time at home.',
    },
    {
      heading: 'Edited for your channel',
      body: 'Each video is cut, color graded and mixed, with on-screen text or motion design added where it helps people keep watching.',
    },
    {
      heading: 'Shorts from the same session',
      body: 'Vertical clips can be cut from your videos for Shorts, Reels and TikTok, if you want them.',
    },
  ],
  videoNoun: { one: 'video', many: 'videos' },
  defaults: { type: 'youtube', videos: 4, length: 'short', level: 'clean', record: true, recordMinutes: null, clips: 0 },
  levelPreviews: { ...levelPreviews },
  editingOnlyNote: EDITING_ONLY_NOTE,
  reviewTag: 'youtube',
  faqs: [
    {
      question: 'How many videos can I film in one session?',
      answer:
        'It depends on how long each video runs and how much you rehearse. The builder suggests studio time for your package, and we fine-tune it on the vision call.',
    },
    {
      question: 'How many revisions are included?',
      answer:
        'Every package includes 2 rounds of revisions. Sending notes together keeps each round focused.',
    },
    {
      question: 'Can you edit videos I already recorded?',
      answer:
        'Yes. Send your footage as a shared Google Drive or Dropbox link after your vision call. Home recordings with weak audio or lighting can be improved, but not fully rescued, and we will be straightforward about what we can do.',
    },
    {
      question: 'What happens after the call?',
      answer: AFTER_CALL_ANSWER,
    },
  ],
}
