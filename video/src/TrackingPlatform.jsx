import React from 'react'
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { Dashboard, FRAME_W, FRAME_H } from './Dashboard.jsx'

// Camera stops, in Figma frame coordinates (1366 x 2032).
const CARDS = [
  { name: 'Bookings', x: 81, y: 1318, w: 619, h: 309 },
  { name: 'Shipments', x: 717, y: 674, w: 618, h: 343 },
  { name: 'Billing', x: 717, y: 1036, w: 618, h: 264 },
]

// The dashboard is shown through a centred window, so the blue background shows all around it.
const WINDOW_W = 1480
const WINDOW_H = 832

const MOVE = 18 // frames to travel between cards
const HOLD = 18 // frames to rest on each card

// Opening view: the top of the page at full width (OEC Group logo bar and greeting banner),
// filling the window edge to edge.
const TOP = { name: 'Top', x: 0, y: 0, w: FRAME_W, h: (FRAME_W * WINDOW_H) / WINDOW_W, fit: 1, hold: 24 }

// Starts at the top of the page, scrolls through the cards, then returns to the top,
// so the GIF loops seamlessly.
const STOPS = [
  TOP,
  ...CARDS.map((c) => ({ ...c, fit: 0.88, hold: HOLD })),
  { ...TOP, hold: 0 },
]

const TIMELINE = (() => {
  let t = 0
  return STOPS.map((s, i) => {
    const arrive = t + (i === 0 ? 0 : MOVE)
    t = arrive + s.hold
    return { ...s, arrive, leave: t }
  })
})()

export const TOTAL_FRAMES = TIMELINE[TIMELINE.length - 1].leave

const cameraFor = (stop, W, H) => ({
  cx: stop.x + stop.w / 2,
  cy: stop.y + stop.h / 2,
  s: Math.min((W * stop.fit) / stop.w, (H * stop.fit) / stop.h),
})

const ease = Easing.inOut(Easing.cubic)

export const TrackingPlatform = () => {
  const frame = useCurrentFrame()
  const { width: VW, height: VH } = useVideoConfig()
  const W = WINDOW_W
  const H = WINDOW_H

  let cam = cameraFor(TIMELINE[0], W, H)
  for (let i = 1; i < TIMELINE.length; i++) {
    const prev = TIMELINE[i - 1]
    const next = TIMELINE[i]
    if (frame < prev.leave) break
    const a = cameraFor(prev, W, H)
    const b = cameraFor(next, W, H)
    const p = interpolate(frame, [prev.leave, next.arrive], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
    // Scale moves in log space so zooming in and out feel equally paced.
    cam = {
      cx: a.cx + (b.cx - a.cx) * p,
      cy: a.cy + (b.cy - a.cy) * p,
      s: Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * p),
    }
  }

  return (
    <AbsoluteFill>
      <Img src={staticFile('background.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div
        style={{
          position: 'absolute', left: (VW - W) / 2, top: (VH - H) / 2, width: W, height: H,
          borderRadius: 16, overflow: 'hidden', background: '#fff',
          boxShadow: '0 24px 64px rgba(20, 40, 90, 0.22)',
        }}
      >
        <div
          style={{
            position: 'absolute', left: 0, top: 0, width: FRAME_W, height: FRAME_H,
            transformOrigin: '0 0',
            transform: `translate(${W / 2}px, ${H / 2}px) scale(${cam.s}) translate(${-cam.cx}px, ${-cam.cy}px)`,
          }}
        >
          <Dashboard />
        </div>
      </div>
    </AbsoluteFill>
  )
}
