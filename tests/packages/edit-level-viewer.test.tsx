import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { EditLevelViewer } from '@/components/packages/edit-level-viewer'

beforeEach(() => {
  ;(window as any).dataLayer = []
})

function video() {
  return document.querySelector('video') as HTMLVideoElement
}

describe('EditLevelViewer', () => {
  it('starts on full motion design with sound controls and a poster', () => {
    render(<EditLevelViewer pageType="course" />)
    expect(video().getAttribute('src')).toBe('/videos/edit-levels/full/motion.mp4')
    expect(video().hasAttribute('controls')).toBe(true)
    expect(video().muted).toBe(false)
    expect(video().getAttribute('poster')).toBe('/videos/edit-levels/full/motion.jpg')
    expect(screen.getByRole('button', { name: 'Motion' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText(/animated graphics, b-roll, zooms, music and sound design/i)).toBeTruthy()
  })

  it('switches version and description', () => {
    render(<EditLevelViewer pageType="course" />)
    fireEvent.click(screen.getByRole('button', { name: 'Clean' }))
    expect(video().getAttribute('src')).toBe('/videos/edit-levels/full/clean.mp4')
    expect(screen.getByRole('button', { name: 'Clean' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText(/cuts, pacing, slides or screen recording placed in/i)).toBeTruthy()
  })

  it('keeps the playhead when switching', () => {
    render(<EditLevelViewer pageType="course" />)
    const v = video()
    Object.defineProperty(v, 'paused', { configurable: true, get: () => true })
    v.currentTime = 7
    fireEvent.click(screen.getByRole('button', { name: 'Text' }))
    Object.defineProperty(v, 'duration', { configurable: true, get: () => 20 })
    fireEvent.loadedMetadata(v)
    expect(v.currentTime).toBe(7)
  })

  it('tracks the first play of each version once', () => {
    render(<EditLevelViewer pageType="demo" />)
    fireEvent.play(video())
    fireEvent.play(video())
    fireEvent.click(screen.getByRole('button', { name: 'Text' }))
    fireEvent.play(video())
    const events = (window as any).dataLayer.map((e: any) => `${e.event}:${e.edit_level}`)
    expect(events).toEqual(['package_edit_preview_play:motion', 'package_edit_preview_play:text'])
  })
})
