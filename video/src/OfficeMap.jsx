import React from 'react'
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'

// Office map from the OEC Compliance case study (2400 x 1350), zooming in on each office.
const MAP_W = 2400
const MAP_H = 1350

// Dot positions in map pixels. `cx` centres the view on the dot and its label together.
const OFFICES = [
  { name: 'Seattle', dot: [484, 440], cx: 440 },
  { name: 'New York', dot: [750, 492], cx: 800 },
  { name: 'Mexico City', dot: [558, 654], cx: 500 },
  { name: 'Shanghai', dot: [1956, 564], cx: 2000 },
  { name: 'Taipei', dot: [1972, 612], cx: 2010 },
  { name: 'Shenzhen', dot: [1926, 632], cx: 1880 },
  { name: 'Singapore', dot: [1878, 792], cx: 1830 },
]

const ZOOM_VIEW_W = 1000 // map pixels visible across the frame when zoomed in on an office
const MOVE = 18 // frames to travel between stops (0.6s)
const HOLD = 18 // frames to rest on each office (0.6s)
const FULL_HOLD = 24

const FULL = { cx: MAP_W / 2, cy: MAP_H / 2, viewW: MAP_W, hold: FULL_HOLD }

// Full map, each office, then back to the full map so the GIF loops seamlessly.
const STOPS = [
  FULL,
  ...OFFICES.map((o) => ({ cx: o.cx, cy: o.dot[1], viewW: ZOOM_VIEW_W, hold: HOLD, dot: o.dot })),
  { ...FULL, hold: 0 },
]

const TIMELINE = (() => {
  let t = 0
  return STOPS.map((s, i) => {
    const arrive = t + (i === 0 ? 0 : MOVE)
    t = arrive + s.hold
    return { ...s, arrive, leave: t }
  })
})()

export const OFFICE_MAP_FRAMES = TIMELINE[TIMELINE.length - 1].leave

const ease = Easing.inOut(Easing.cubic)

// Keep the view inside the map so no empty edge shows.
const clamp = (c, view, size) => Math.min(Math.max(c, view / 2), size - view / 2)

export const OfficeMap = () => {
  const frame = useCurrentFrame()
  const { width: W, height: H } = useVideoConfig()

  let cam = { cx: STOPS[0].cx, cy: STOPS[0].cy, viewW: STOPS[0].viewW }
  let active = null
  for (let i = 1; i < TIMELINE.length; i++) {
    const prev = TIMELINE[i - 1]
    const next = TIMELINE[i]
    if (frame < prev.leave) {
      if (frame >= prev.arrive && prev.dot) active = { dot: prev.dot, t: frame - prev.arrive }
      break
    }
    const p = interpolate(frame, [prev.leave, next.arrive], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
    cam = {
      cx: prev.cx + (next.cx - prev.cx) * p,
      cy: prev.cy + (next.cy - prev.cy) * p,
      viewW: Math.exp(Math.log(prev.viewW) + (Math.log(next.viewW) - Math.log(prev.viewW)) * p),
    }
  }

  const s = W / cam.viewW
  const viewH = H / s
  const cx = clamp(cam.cx, cam.viewW, MAP_W)
  const cy = clamp(cam.cy, viewH, MAP_H)

  // A soft ring pulses out from the office dot while the camera rests on it.
  const ring = active && {
    r: interpolate(active.t, [0, HOLD], [10, 34], { extrapolateRight: 'clamp' }),
    o: interpolate(active.t, [0, 4, HOLD], [0, 0.55, 0], { extrapolateRight: 'clamp' }),
  }

  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#cfe0fb' }}>
      <div
        style={{
          position: 'absolute', left: 0, top: 0, width: MAP_W, height: MAP_H,
          transformOrigin: '0 0',
          transform: `translate(${W / 2}px, ${H / 2}px) scale(${s}) translate(${-cx}px, ${-cy}px)`,
        }}
      >
        <Img src={staticFile('offices-map.jpg')} style={{ width: MAP_W, height: MAP_H, display: 'block' }} />
        {ring && (
          <div
            style={{
              position: 'absolute', left: active.dot[0] - ring.r, top: active.dot[1] - ring.r,
              width: ring.r * 2, height: ring.r * 2, borderRadius: '50%',
              border: '3px solid #2848b0', opacity: ring.o, boxSizing: 'border-box',
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  )
}
