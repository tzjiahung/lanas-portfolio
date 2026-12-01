import React from 'react'
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { loadFont } from '@remotion/google-fonts/Lato'

// Video for the OEC Compliance Impact section ("Shipped within 1 month"): four weeks from PRD to
// deploy on the site's blue grain backdrop. The camera zooms in on week 1 and moves week by week to
// week 4, filling the track as it goes, then pulls back out so the loop is seamless.
const { fontFamily } = loadFont('normal', { weights: ['400', '700', '900'], subsets: ['latin'] })

const WEEKS = [
  { title: 'PRD → IA', sub: '& research' },
  { title: 'User flows', sub: '& screen flow' },
  { title: 'Explorations', sub: '& components' },
  { title: 'Handoff', sub: '& deploy' },
]

const W = 1600
const H = 1000
const NAVY = '#16285e'
const BLUE = '#2148c6'
const PAD = 96
const GAP = 28
const COL = (W - PAD * 2 - GAP * 3) / 4
const TRACK_Y = 322
const CARD_TOP = TRACK_Y + 56
const CARD_H = 300
const colX = (i) => PAD + i * (COL + GAP) + COL / 2

// 60 fps. Longer glides and a soft ease keep the camera from snapping between stops.
const MOVE = 33 // frames sliding between weeks (0.55s)
const ZOOM_IN = 60 // frames zooming in from the full view to week 1 (1s)
const ZOOM_OUT = 96 // frames zooming back out to the full view (1.6s)
const HOLD = 54 // frames resting on each week
const FULL_HOLD = 60
const ZOOM_W = 760 // layout pixels across the frame when zoomed on a week
const FOCUS_Y = (TRACK_Y + CARD_TOP + CARD_H) / 2

const FULL = { cx: W / 2, cy: H / 2, viewW: W, hold: FULL_HOLD, week: -1 }
const STOPS = [
  FULL,
  ...WEEKS.map((_, i) => ({ cx: colX(i), cy: FOCUS_Y, viewW: ZOOM_W, hold: HOLD, week: i })),
  { ...FULL, hold: 0, week: 3 },
]
const TIMELINE = (() => {
  let t = 0
  return STOPS.map((s, i) => {
    const arrive = t + (i === 0 ? 0 : i === 1 ? ZOOM_IN : i === STOPS.length - 1 ? ZOOM_OUT : MOVE)
    t = arrive + s.hold
    return { ...s, arrive, leave: t }
  })
})()
export const SHIPPED_FRAMES = TIMELINE[TIMELINE.length - 1].leave

// Slides between weeks: gentle start, long soft settle. Zooms: slow in and out, no sudden push.
const slideEase = Easing.bezier(0.5, 0, 0.1, 1)
const zoomEase = Easing.bezier(0.65, 0, 0.35, 1)
const ease = zoomEase
const clamp01 = (v) => Math.min(Math.max(v, 0), 1)

export const ShippedTimeline = () => {
  const frame = useCurrentFrame()

  // Camera: rest on a stop, then move to the next. Between weeks it slides left at a fixed zoom.
  // Zooming in or out, the scale changes on a log curve and the focus point travels to the centre
  // of the frame in step with it, so the zoom feels like one smooth push instead of a swoop.
  let cam = { cx: FULL.cx, cy: FULL.cy, viewW: FULL.viewW }
  let progress = 0 // how far the blue fill has travelled, in weeks (0 = week 1 node)
  for (let i = 1; i < TIMELINE.length; i++) {
    const prev = TIMELINE[i - 1]
    const next = TIMELINE[i]
    if (frame < prev.leave) {
      if (frame >= prev.arrive) { cam = prev; progress = Math.max(prev.week, 0) }
      break
    }
    if (frame >= next.arrive) { cam = next; progress = Math.max(next.week, 0); continue }
    const zooming = prev.viewW !== next.viewW
    const p = interpolate(frame, [prev.leave, next.arrive], [0, 1], { easing: zooming ? zoomEase : slideEase })
    const viewW = Math.exp(Math.log(prev.viewW) + (Math.log(next.viewW) - Math.log(prev.viewW)) * p)
    if (zooming) {
      // The zoomed-in stop is the focus point; its screen position glides to (or from) the centre
      const zIn = next.viewW < prev.viewW
      const focus = zIn ? next : prev
      const wide = zIn ? prev : next
      const sWide = W / wide.viewW
      const startX = W / 2 + (focus.cx - wide.cx) * sWide
      const startY = H / 2 + (focus.cy - wide.cy) * sWide
      const q = zIn ? p : 1 - p // 0 at the wide view, 1 zoomed in
      const sx = startX + (W / 2 - startX) * q
      const sy = startY + (H / 2 - startY) * q
      const s = W / viewW
      cam = { cx: focus.cx - (sx - W / 2) / s, cy: focus.cy - (sy - H / 2) / s, viewW }
    } else {
      cam = { cx: prev.cx + (next.cx - prev.cx) * p, cy: prev.cy + (next.cy - prev.cy) * p, viewW }
    }
    progress = Math.max(prev.week, 0) + (Math.max(next.week, 0) - Math.max(prev.week, 0)) * p
    break
  }
  // The final pull-back keeps everything filled until the loop restarts
  const last = TIMELINE[TIMELINE.length - 1]
  const lastMoveStart = TIMELINE[TIMELINE.length - 2].leave
  const fadeOut = interpolate(frame, [lastMoveStart, last.arrive], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
  const filledAlpha = frame >= lastMoveStart ? fadeOut : 1

  const s = W / cam.viewW
  const fillW = progress * (COL + GAP)

  return (
    <AbsoluteFill style={{ fontFamily, overflow: 'hidden' }}>
      <Img src={staticFile('demo-gradient.jpg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{
        position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0',
        transform: `translate(${W / 2}px, ${H / 2}px) scale(${s}) translate(${-cam.cx}px, ${-cam.cy}px)`,
      }}>
        {/* Track, and its blue fill up to the current week */}
        <div style={{ position: 'absolute', left: colX(0), width: colX(3) - colX(0), top: TRACK_Y - 2, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.85)' }} />
        <div style={{ position: 'absolute', left: colX(0), width: fillW, top: TRACK_Y - 2, height: 4, borderRadius: 2, background: BLUE, opacity: filledAlpha }} />
        {WEEKS.map((w, i) => {
          const x = colX(i) - COL / 2
          // Each dot fills as the blue line reaches it, with a small pop
          const on = i === 0 ? clamp01((frame - TIMELINE[1].arrive + 30) / 18) : clamp01((progress - (i - 0.12)) / 0.12)
          const pop = on > 0 && on < 1 ? 1 + 0.25 * Math.sin(on * Math.PI) : 1
          // Card lift eases in and out with the camera
          const lift = clamp01(1 - Math.abs(progress - i) * 1.5) * clamp01((W - cam.viewW) / (W - ZOOM_W))
          return (
            <React.Fragment key={i}>
              <div style={{
                position: 'absolute', left: colX(i) - 16, top: TRACK_Y - 16, width: 32, height: 32, borderRadius: 16,
                background: '#fff', border: `4px solid ${BLUE}`, boxSizing: 'border-box',
              }} />
              <div style={{
                position: 'absolute', left: colX(i) - 16, top: TRACK_Y - 16, width: 32, height: 32, borderRadius: 16,
                background: BLUE, border: '4px solid #fff', boxSizing: 'border-box', opacity: on * filledAlpha, transform: `scale(${pop})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <div style={{
                position: 'absolute', left: x, top: CARD_TOP, width: COL, height: CARD_H, boxSizing: 'border-box',
                padding: '36px 32px', borderRadius: 24, background: 'rgba(255,255,255,0.94)',
                boxShadow: `0 ${12 + 4 * lift}px ${32 + 8 * lift}px rgba(20, 40, 90, ${0.18 + 0.1 * lift})`,
              }}>
                <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: BLUE }}>Week {i + 1}</div>
                <div style={{ marginTop: 20, fontSize: 44, fontWeight: 900, lineHeight: 1.15, color: NAVY }}>{w.title}</div>
                <div style={{ marginTop: 8, fontSize: 34, fontWeight: 400, lineHeight: 1.25, color: '#3A4A6E' }}>{w.sub}</div>
              </div>
            </React.Fragment>
          )
        })}
      </div>
      {/* Grain stays fixed on screen, like the site's frames */}
      <AbsoluteFill style={{ background: `url(${staticFile('demo-grain.png')}) 0 0 / 128px 128px repeat`, mixBlendMode: 'plus-lighter' }} />
    </AbsoluteFill>
  )
}
