export const SCOPE_NOTE = 'This is an estimate, not a commitment. We confirm your final quote on a free vision call.'

export const ESTIMATE_INTRO =
  'Pick what you need and watch the price update as you go. Change anything you like; it is all adjustable on the call.'

export const SEND_FILES_NOTE =
  'Already recorded your footage? Send it as a shared Google Drive or Dropbox link after your vision call, and we will edit from there.'

export const AFTER_CALL_ANSWER =
  'We send your final quote and a schedule for recording and delivery. Nothing is due until you approve it.'

export const EDITING_ONLY_NOTE =
  'If you recorded the footage yourself, we can edit it without a studio session. Recordings made at home with weak audio or lighting can be improved, though not fully rescued.'

/** Muted looping previews for the edit-level cards (same desk take, edited three ways). */
export const levelPreviews = {
  clean: '/videos/edit-levels/clean.mp4',
  text: '/videos/edit-levels/text.mp4',
  motion: '/videos/edit-levels/motion.mp4',
} as const

/** Full versions with sound for the "Three ways to edit" player (720p, plays on demand). */
export const levelVideos = {
  clean: { src: '/videos/edit-levels/full/clean.mp4', poster: '/videos/edit-levels/full/clean.jpg' },
  text: { src: '/videos/edit-levels/full/text.mp4', poster: '/videos/edit-levels/full/text.jpg' },
  motion: { src: '/videos/edit-levels/full/motion.mp4', poster: '/videos/edit-levels/full/motion.jpg' },
} as const
