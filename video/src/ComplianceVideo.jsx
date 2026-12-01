import React from 'react'
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { ComplianceList, FRAME_W, FRAME_H, ROWS } from './ComplianceList.jsx'

// My Role video: the Compliance module tab pops into the top bar, then the Compliance List
// page builds in and the camera scrolls down the list from top to bottom.
// 1920 x 600, the same 3.2 : 1 ratio as the Problem image, on the blue grain background.

const WINDOW_W = 1760
const WINDOW_H = 528

// Camera stops in Figma frame coordinates. `s` is the zoom; the window shows W/s x H/s frame px.
const TAB = { cx: 1120, cy: WINDOW_H / 2.4 / 2, s: 2.4 } // zoomed on the tab bar, top edge at the frame top
// The list view is zoomed past full width and left aligned, so the table stays readable.
// It shows frame x 0..1556: up to the end of the MBL No. column, stopping before the
// Unlinked Invoice and Complete buttons so they are never half cut.
const LIST_S = WINDOW_W / 1556
const TOP = { cx: WINDOW_W / LIST_S / 2, cy: WINDOW_H / LIST_S / 2, s: LIST_S } // top of the page
const BOTTOM = { cx: WINDOW_W / LIST_S / 2, cy: 660 - WINDOW_H / LIST_S / 2, s: LIST_S } // bottom of the list card (the footer is not shown)

// Timeline (30 fps)
const POP = 0 // the video opens with the tab popping in
const ZOOM_OUT = [26, 52] // tab view -> top of page
const ROWS_START = 50
const ROW_GAP = 5
const SCROLL = [62, 126] // top -> bottom, alongside the rows appearing
export const COMPLIANCE_FRAMES = 166 // holds on the bottom of the list, then loops back to the start

const ease = Easing.inOut(Easing.cubic)
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }

const lerpCam = (a, b, p) => ({
  cx: a.cx + (b.cx - a.cx) * p,
  cy: a.cy + (b.cy - a.cy) * p,
  s: Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * p),
})

const reveal = (frame, start, dur = 12, dist = 14) => {
  const p = interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) })
  return { o: p, y: (1 - p) * dist }
}

export const ComplianceVideo = () => {
  const frame = useCurrentFrame()
  const { fps, width: VW, height: VH } = useVideoConfig()

  // Camera
  let cam = TAB
  if (frame >= ZOOM_OUT[0]) cam = lerpCam(TAB, TOP, interpolate(frame, ZOOM_OUT, [0, 1], { ...clamp, easing: ease }))
  if (frame >= SCROLL[0]) cam = lerpCam(TOP, BOTTOM, interpolate(frame, SCROLL, [0, 1], { ...clamp, easing: ease }))

  const tabIn = spring({ frame: frame - POP, fps, config: { damping: 11, stiffness: 160, mass: 0.8 } })
  const bar = interpolate(frame, [POP + 8, POP + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) })

  const anim = {
    tab: tabIn,
    bar,
    title: reveal(frame, 34),
    toolbar: reveal(frame, 40),
    header: reveal(frame, 46),
    rows: ROWS.map((_, i) => reveal(frame, ROWS_START + i * ROW_GAP)),
    footer: 0,
  }

  return (
    <AbsoluteFill>
      <Img src={staticFile('background.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div
        style={{
          position: 'absolute', left: (VW - WINDOW_W) / 2, top: (VH - WINDOW_H) / 2, width: WINDOW_W, height: WINDOW_H,
          borderRadius: 16, overflow: 'hidden', background: '#f2f2f2',
          boxShadow: '0 24px 64px rgba(20, 40, 90, 0.22)',
        }}
      >
        <div
          style={{
            position: 'absolute', left: 0, top: 0, width: FRAME_W, height: FRAME_H, transformOrigin: '0 0',
            transform: `translate(${WINDOW_W / 2}px, ${WINDOW_H / 2}px) scale(${cam.s}) translate(${-cam.cx}px, ${-cam.cy}px)`,
          }}
        >
          <ComplianceList anim={anim} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
