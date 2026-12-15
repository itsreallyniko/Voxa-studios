import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { EditLevelCards } from '@/components/packages/edit-level-cards'
import { levelPreviews, levelVideos } from '@/lib/content/packages/shared'

const playing = new Set<HTMLMediaElement>()

beforeEach(() => {
  playing.clear()
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function (this: HTMLMediaElement) {
    playing.add(this)
    return Promise.resolve()
  })
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (this: HTMLMediaElement) {
    playing.delete(this)
  })
})

function setup(onChange = vi.fn()) {
  render(<EditLevelCards value="text" previews={levelPreviews} onChange={onChange} />)
  return onChange
}

function cardVideo(level: 'clean' | 'text' | 'motion') {
  return document.querySelector(`video[data-level="${level}"]`) as HTMLVideoElement
}

describe('EditLevelCards previews', () => {
  it('does not autoplay any preview, and shows a still frame', () => {
    setup()
    const videos = document.querySelectorAll('video')
    expect(videos).toHaveLength(3)
    for (const v of Array.from(videos)) {
      expect(v.hasAttribute('autoplay')).toBe(false)
      expect(v.getAttribute('poster')).toBeTruthy()
    }
    expect(cardVideo('motion').getAttribute('poster')).toBe(levelVideos.motion.poster)
  })

  it('plays on mouse hover, one card at a time, and pauses on leave', () => {
    setup()
    const clean = cardVideo('clean').closest('[data-card]')!
    const motion = cardVideo('motion').closest('[data-card]')!
    fireEvent.pointerEnter(clean, { pointerType: 'mouse' })
    expect(playing.has(cardVideo('clean'))).toBe(true)
    fireEvent.pointerLeave(clean, { pointerType: 'mouse' })
    fireEvent.pointerEnter(motion, { pointerType: 'mouse' })
    expect(playing.has(cardVideo('clean'))).toBe(false)
    expect(playing.has(cardVideo('motion'))).toBe(true)
    fireEvent.pointerLeave(motion, { pointerType: 'mouse' })
    expect(playing.has(cardVideo('motion'))).toBe(false)
  })

  it('ignores touch hover so a tap does not start a preview', () => {
    setup()
    fireEvent.pointerEnter(cardVideo('clean').closest('[data-card]')!, { pointerType: 'touch' })
    expect(playing.size).toBe(0)
  })

  it('has a play button per card that plays only that card and does not change the selection', () => {
    const onChange = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Play Clean preview' }))
    expect(playing.has(cardVideo('clean'))).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'Play Motion preview' }))
    expect(playing.has(cardVideo('clean'))).toBe(false)
    expect(playing.has(cardVideo('motion'))).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'Pause Motion preview' }))
    expect(playing.size).toBe(0)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('still selects a level when the card itself is clicked', () => {
    const onChange = setup()
    fireEvent.click(screen.getByRole('button', { name: /Full motion design/ }))
    expect(onChange).toHaveBeenCalledWith('motion')
  })

  it('expands a level into a larger player with sound, and closes with Escape', () => {
    const onChange = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Play Clean preview' }))
    fireEvent.click(screen.getByRole('button', { name: 'Expand Motion preview' }))
    const dialog = screen.getByRole('dialog', { name: /Full motion design/ })
    const big = dialog.querySelector('video') as HTMLVideoElement
    expect(big.getAttribute('src')).toBe(levelVideos.motion.src)
    expect(big.hasAttribute('controls')).toBe(true)
    expect(big.muted).toBe(false)
    expect(playing.has(cardVideo('clean'))).toBe(false)
    expect(onChange).not.toHaveBeenCalled()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
