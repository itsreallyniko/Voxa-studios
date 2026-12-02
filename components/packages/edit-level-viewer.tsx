'use client'

import { useRef, useState } from 'react'
import { levelVideos } from '@/lib/content/packages/shared'
import { LEVEL_LABEL, type EditLevel, type PackageType } from '@/lib/packages/pricing'
import { trackPackageEditPreviewPlay } from '@/lib/tracking/packages'
import { ONE_LINER } from './edit-level-cards'

const LEVELS: EditLevel[] = ['clean', 'text', 'motion']
const SHORT: Record<EditLevel, string> = { clean: 'Clean', text: 'Text', motion: 'Motion' }

/**
 * One player for the three edit levels. The clips are the same take edited three ways, so
 * switching keeps the playhead (and keeps playing), which makes the difference easy to see.
 * Native controls give sound and full screen on phones.
 */
export function EditLevelViewer({ pageType }: { pageType: PackageType }) {
  const [level, setLevel] = useState<EditLevel>('motion')
  const videoRef = useRef<HTMLVideoElement>(null)
  const resume = useRef<{ time: number; playing: boolean } | null>(null)
  const tracked = useRef(new Set<EditLevel>())

  function choose(next: EditLevel) {
    if (next === level) return
    const v = videoRef.current
    resume.current = v ? { time: v.currentTime, playing: !v.paused } : null
    setLevel(next)
  }

  function onLoaded() {
    const v = videoRef.current
    const r = resume.current
    if (!v || !r) return
    resume.current = null
    if (r.time > 0) v.currentTime = Math.min(r.time, Math.max(0, v.duration - 0.1))
    if (r.playing) void v.play().catch(() => {})
  }

  function onPlay() {
    if (tracked.current.has(level)) return
    tracked.current.add(level)
    trackPackageEditPreviewPlay(pageType, level)
  }

  const video = levelVideos[level]
  return (
    <div>
      <video
        ref={videoRef}
        className="aspect-video w-full bg-black"
        src={video.src}
        poster={video.poster}
        controls
        playsInline
        preload="metadata"
        onLoadedMetadata={onLoaded}
        onPlay={onPlay}
        aria-label={`${LEVEL_LABEL[level]} example`}
      />
      <div role="group" aria-label="Editing level" className="mt-3 grid grid-cols-3 border border-white/10">
        {LEVELS.map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={l === level}
            onClick={() => choose(l)}
            className={`py-2.5 text-sm transition-colors ${
              l === level
                ? 'bg-surface-container-high text-heritage-gold'
                : 'text-ivory/60 hover:text-ivory'
            }`}
          >
            {SHORT[l]}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-ivory/70">
        <span className="text-ivory">{LEVEL_LABEL[level]}.</span> {ONE_LINER[level]}
      </p>
    </div>
  )
}
