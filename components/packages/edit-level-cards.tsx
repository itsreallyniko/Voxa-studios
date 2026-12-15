'use client'

import { useEffect, useRef, useState } from 'react'
import { levelVideos } from '@/lib/content/packages/shared'
import type { PackagePage } from '@/lib/content/packages'
import { LEVEL_LABEL, type EditLevel } from '@/lib/packages/pricing'

export const ONE_LINER: Record<EditLevel, string> = {
  clean: 'Cuts, pacing, slides or screen recording placed in.',
  text: 'Adds titles, lower thirds, text callouts, captions, intro/outro.',
  motion: 'Animated graphics, b-roll, zooms, music and sound design.',
}

export const STANDARD_NOTE = 'Color and audio are included on every package.'

const LEVELS: EditLevel[] = ['clean', 'text', 'motion']
const SHORT: Record<EditLevel, string> = { clean: 'Clean', text: 'Text', motion: 'Motion' }

/**
 * Previews stay still until wanted: hover (mouse) or the play button plays one card at a time,
 * and expand opens the full version with sound. Tapping a card on a phone only selects it.
 */
export function EditLevelCards({
  value,
  previews,
  onChange,
}: {
  value: EditLevel
  previews: PackagePage['levelPreviews']
  onChange: (level: EditLevel) => void
}) {
  const [playing, setPlaying] = useState<EditLevel | null>(null)
  const [expanded, setExpanded] = useState<EditLevel | null>(null)
  const videos = useRef<Partial<Record<EditLevel, HTMLVideoElement | null>>>({})

  useEffect(() => {
    for (const level of LEVELS) {
      const v = videos.current[level]
      if (!v) continue
      if (level === playing && !expanded) {
        v.play()?.catch(() => {})
      } else {
        v.pause()
      }
    }
  }, [playing, expanded])

  const hover = (level: EditLevel | null) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    setPlaying(level)
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-ivory/60">{STANDARD_NOTE}</p>
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        {LEVELS.map((level) => {
          const selected = value === level
          const src = previews[level]
          const isPlaying = playing === level && !expanded
          return (
            <div
              key={level}
              data-card
              onPointerEnter={hover(level)}
              onPointerLeave={hover(null)}
              className={`relative flex flex-col border p-3 text-left transition-colors ${
                selected
                  ? 'border-heritage-gold bg-surface-container-high'
                  : 'border-white/10 bg-surface-container-low hover:border-white/30'
              }`}
            >
              {src ? (
                <div className="relative mb-3 aspect-video w-full shrink-0 overflow-hidden bg-black lg:aspect-[21/9] xl:aspect-video">
                  <video
                    ref={(el) => {
                      videos.current[level] = el
                    }}
                    data-level={level}
                    className="h-full w-full object-cover"
                    src={src}
                    poster={levelVideos[level].poster}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-2 bottom-2 z-10 flex justify-between">
                    <button
                      type="button"
                      aria-label={`${isPlaying ? 'Pause' : 'Play'} ${SHORT[level]} preview`}
                      onClick={() => setPlaying(isPlaying ? null : level)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-ivory backdrop-blur-sm transition-colors hover:bg-black/80"
                    >
                      {isPlaying ? <PauseIcon /> : <PlayIcon />}
                    </button>
                    <button
                      type="button"
                      aria-label={`Expand ${SHORT[level]} preview`}
                      onClick={() => setExpanded(level)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-ivory backdrop-blur-sm transition-colors hover:bg-black/80"
                    >
                      <ExpandIcon />
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="mb-3 flex aspect-video w-full shrink-0 items-center justify-center overflow-hidden whitespace-nowrap bg-gradient-to-br from-surface-container-highest to-surface-container-lowest text-[10px] uppercase tracking-widest text-ivory/30 lg:aspect-[21/9] xl:aspect-video"
                >
                  Preview soon
                </div>
              )}
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onChange(level)}
                className="text-left after:absolute after:inset-0 after:content-['']"
              >
                <span className="block font-medium text-ivory">{LEVEL_LABEL[level]}</span>
                <span className="mt-1 block text-sm text-ivory/60">{ONE_LINER[level]}</span>
              </button>
            </div>
          )
        })}
      </div>
      {expanded && <ExpandedPreview level={expanded} onClose={() => setExpanded(null)} />}
    </div>
  )
}

function ExpandedPreview({ level, onClose }: { level: EditLevel; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div role="dialog" aria-modal="true" aria-label={LEVEL_LABEL[level]} className="w-full max-w-4xl">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-medium text-ivory">{LEVEL_LABEL[level]}</p>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close preview"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-ivory hover:bg-white/20"
          >
            <CloseIcon />
          </button>
        </div>
        <video
          className="aspect-video w-full bg-black"
          src={levelVideos[level].src}
          poster={levelVideos[level].poster}
          controls
          autoPlay
          playsInline
        />
        <p className="mt-3 text-sm text-ivory/60">{ONE_LINER[level]}</p>
      </div>
    </div>
  )
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <path d="M3 1.5v11l9.5-5.5z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <rect x="2.5" y="1.5" width="3" height="11" />
      <rect x="8.5" y="1.5" width="3" height="11" />
    </svg>
  )
}

function ExpandIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M1.5 5V1.5H5M9 1.5h3.5V5M12.5 9v3.5H9M5 12.5H1.5V9" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M2 2l10 10M12 2L2 12" />
    </svg>
  )
}
