import React from 'react'
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { loadFont as loadRoboto } from '@remotion/google-fonts/Roboto'
import { loadFont as loadPlex } from '@remotion/google-fonts/IBMPlexSans'

// OEC Typography, My Role: the Account Detail page morphing from the old type system (Figma 478:8590,
// Roboto, 1440 x 944) to the new one (Figma 478:8715, IBM Plex Sans, 1440 x 806). Every piece of text
// slides to its new spot and size while the old font fades into the new one, and the page tightens up.

const { fontFamily: roboto } = loadRoboto('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] })
const { fontFamily: plex } = loadPlex('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] })

const FRAME_W = 1440
const H0 = 944 // page height before
const H1 = 806 // after
const PX = 72 + 32 // page content left edge (nav bar + padding)
const TOP = 64 // top bar height

const ON = '#1a1c1e'
const ON_VAR0 = '#454749'
const ON_VAR1 = '#46474a'

// Timeline (30 fps): hold before, morph, hold after, morph back
const HOLD_BEFORE = 40
const MORPH = 30
const HOLD_AFTER = 70
export const TYPE_MORPH_FRAMES = HOLD_BEFORE + MORPH + HOLD_AFTER + MORPH + 10

const ease = Easing.inOut(Easing.cubic)
const lerp = (a, b, p) => a + (b - a) * p
// The fonts swap over the middle of the morph only, so the two never sit on top of each other for long
const swap = (p) => interpolate(p, [0.38, 0.62], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })

// One piece of text, drawn in both fonts on top of each other: the old style fades out as the new fades in.
// Positions are in frame coordinates; [before, after] pairs are interpolated.
function Text({ p, x, y, size, lh, weight, color = [ON, ON], children, nowrap = true }) {
  const style = (font, w, op) => ({
    position: 'absolute', left: lerp(x[0], x[1], p), top: lerp(y[0], y[1], p),
    fontFamily: font, fontWeight: w, fontSize: lerp(size[0], size[1], p), lineHeight: `${lerp(lh[0], lh[1], p)}px`,
    color: op === 'a' ? color[0] : color[1], whiteSpace: nowrap ? 'nowrap' : 'normal', opacity: op === 'a' ? 1 - swap(p) : swap(p),
  })
  return (
    <>
      <div style={style(roboto, weight[0], 'a')}>{children}</div>
      <div style={style(plex, weight[1], 'b')}>{children}</div>
    </>
  )
}

const COLS = [0, 330, 660, 990].map((c) => PX + c)

function Page({ p }) {
  const y = (b, a) => [TOP + b, TOP + a] // page-relative y to frame y
  const T = (props) => <Text p={p} {...props} />
  const sectionTitle = { size: [20, 16], lh: [24, 24], weight: [600, 600] }
  const subTitle = { size: [16, 14], lh: [20, 20], weight: [500, 500] }
  const fieldLabel = { size: [14, 12], lh: [20, 16], weight: [500, 400], color: [ON_VAR0, ON_VAR1] }
  const value = { size: [14, 14], lh: [20, 20], weight: [400, 400] }
  const divider = (b, a) => (
    <div style={{ position: 'absolute', left: PX, width: 1304, top: lerp(TOP + b, TOP + a, p), height: 1, background: '#e3e2e6' }} />
  )
  const fieldRows = [
    [['Account', 'Johndoe@oecuser.com'], ['First Name', 'John'], ['Last Name', 'Doe']],
    [['Main Station', 'NYC'], ['Job Title', 'Station Manager'], ['Phone number', '+1-781-963-0773']],
  ]
  return (
    <>
      {/* Breadcrumb */}
      <T x={[PX, PX]} y={y(20, 20)} size={[14, 12]} lh={[20, 16]} weight={[400, 400]}>OEC Account</T>
      <Img src={staticFile('typo/arrow.svg')} style={{ position: 'absolute', left: lerp(PX + 80, PX + 71, p), top: lerp(TOP + 20, TOP + 20, p), width: lerp(20, 16, p), height: lerp(20, 16, p) }} />
      <T x={[PX + 104, PX + 91]} y={y(20, 20)} size={[14, 12]} lh={[20, 16]} weight={[400, 400]}>Account Detail</T>

      {/* Page title, status tag and buttons */}
      <T x={[PX, PX]} y={y(58, 46)} size={[24, 20]} lh={[28, 28]} weight={[700, 700]}>John Doe</T>
      <div style={{
        position: 'absolute', left: lerp(PX + 110, PX + 96, p), top: lerp(TOP + 62, TOP + 50, p), height: 20, padding: '0 8px',
        borderRadius: 100, background: 'rgba(0,88,129,0.12)', color: '#005881', display: 'flex', alignItems: 'center',
      }}>
        <span style={{ fontFamily: p < 0.5 ? roboto : plex, fontWeight: 500, fontSize: 12, lineHeight: '16px' }}>Active</span>
      </div>
      {[['Copy', 1176, 1173, false], ['Edit', 1248, 1246, true]].map(([label, b, a, solid]) => (
        <div key={label} style={{
          position: 'absolute', left: lerp(PX + b, PX + a, p), top: lerp(TOP + 56, TOP + 44, p), height: 32, padding: '0 16px', boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', borderRadius: 2, border: solid ? 'none' : '1px solid #76777a', background: solid ? '#005881' : '#fff',
          color: solid ? '#fff' : ON, fontFamily: p < 0.5 ? roboto : plex, fontWeight: 500, fontSize: 14,
        }}>{label}</div>
      ))}

      {/* Account Information */}
      <T x={[PX, PX]} y={y(104, 108)} {...sectionTitle}>Account Information</T>
      {fieldRows.map((row, r) => row.map(([label, val], c) => (
        <React.Fragment key={`${r}-${c}`}>
          <T x={[COLS[c], COLS[c]]} y={y(140 + r * 54, 140 + r * 50)} {...fieldLabel}>{label}</T>
          <T x={[COLS[c], COLS[c]]} y={y(162 + r * 54, 158 + r * 50)} {...value}>{val}</T>
        </React.Fragment>
      )))}
      {divider(268, 252)}

      {/* Role Permission */}
      <T x={[PX, PX]} y={y(300, 276)} {...sectionTitle}>Role Permission</T>
      <T x={[PX, PX]} y={y(336, 308)} {...subTitle}>Admin Level</T>
      <T x={[PX, PX]} y={y(368, 336)} {...value}>Global Admin</T>
      <T x={[PX, PX]} y={y(420, 368)} {...subTitle}>Primary Role</T>
      <T x={[PX, PX]} y={y(452, 396)} {...value}>Project Team</T>
      <T x={[PX, PX]} y={y(504, 428)} {...subTitle}>Additional Functions</T>
      <T x={[PX, PX]} y={y(536, 450)} {...value}>Announcement, B2B Operation, Customer Account, OEC Account, Substitute Management</T>
      {divider(588, 494)}

      {/* Data Permission: sub titles become small field labels */}
      <T x={[PX, PX]} y={y(620, 518)} {...sectionTitle}>Data Permission</T>
      <T x={[PX, PX]} y={y(656, 550)} size={[16, 12]} lh={[20, 16]} weight={[500, 400]} color={[ON, ON_VAR1]}>Related Station</T>
      <T x={[PX, PX]} y={y(688, 568)} {...value}>NYC, JFK, TPE, ORD</T>
      <T x={[PX, PX]} y={y(740, 600)} size={[16, 12]} lh={[20, 16]} weight={[500, 400]} color={[ON, ON_VAR1]}>Data Access</T>
      <T x={[PX, PX]} y={y(772, 618)} {...value}>By Related Station</T>

      {/* Copyright, centred in the page area */}
      <div style={{ position: 'absolute', left: PX, width: 1304, top: lerp(TOP + 828, TOP + 690, p), textAlign: 'center' }}>
        <div style={{ position: 'relative', height: 20 }}>
          {[[roboto, 1 - swap(p)], [plex, swap(p)]].map(([font, o], i) => (
            <div key={i} style={{ position: 'absolute', inset: 0, fontFamily: font, fontSize: 14, lineHeight: '20px', color: '#76777a', opacity: o }}>
              Copyright © 2023 OEC GROUP. All rights reserved.
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

// Focus view: only the top of the page (title row and Account Information, down to its divider)
// (shrinks a little with the page, so the next section never peeks in at the bottom)
const FOCUS_H = [64 + 282, 64 + 266]

export const TypeMorph = ({ focus = false }) => {
  const f = useCurrentFrame()
  const { width: VW, height: VH } = useVideoConfig()
  const p = Math.min(
    interpolate(f, [HOLD_BEFORE, HOLD_BEFORE + MORPH], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease }),
    interpolate(f, [HOLD_BEFORE + MORPH + HOLD_AFTER, HOLD_BEFORE + MORPH * 2 + HOLD_AFTER], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease }),
  )
  // Focus: the window keeps the "before" height the whole time, only the content inside changes
  const frameH = focus ? FOCUS_H[0] : lerp(H0, H1, p)
  // Full page: fit the taller "before" page. Focus: fit the page width.
  const S = focus ? (VW * 0.88) / FRAME_W : (VH * 0.86) / H0
  const winW = FRAME_W * S
  const winH = frameH * S
  // Label (36px tall, 16px above the window) and window are centred together,
  // so the space above the label matches the space below the window
  const LABEL = 52
  const winTop = focus ? (VH - (LABEL + FOCUS_H[0] * S)) / 2 + LABEL : (VH - H0 * S) / 2

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Same backdrop as the OEC Typography page frames: the light blue colour, then the grain on top */}
      <Img src={staticFile('typo/frame-gradient.jpg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `url(${staticFile('demo-grain.png')}) 0 0 / 128px 128px repeat`, mixBlendMode: 'plus-lighter', opacity: 0.55 }} />


      {/* Before / After label, top left above the window: black text, no background */}
      {[['Before', 1 - swap(p)], ['After', swap(p)]].map(([text, o]) => (
        <div key={text} style={{
          position: 'absolute', left: (VW - winW) / 2, top: winTop - LABEL,
          fontFamily: plex, fontWeight: 600, fontSize: 28, lineHeight: '36px', color: '#000', opacity: o,
        }}>{text}</div>
      ))}

      <div style={{
        position: 'absolute', left: (VW - winW) / 2, top: winTop, width: winW, height: winH,
        borderRadius: 12, overflow: 'hidden', background: '#fff', boxShadow: '0 12px 32px rgba(20, 40, 90, 0.18)',
      }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: FRAME_W, height: frameH, transformOrigin: '0 0', transform: `scale(${S})` }}>
          <Img src={staticFile('typo/topbar.png')} style={{ position: 'absolute', left: 0, top: 0, width: FRAME_W, height: TOP }} />
          <div style={{ position: 'absolute', left: 0, top: TOP, width: 72, height: frameH - TOP, overflow: 'hidden' }}>
            <Img src={staticFile('typo/navbar.png')} style={{ width: 72, height: 880, display: 'block' }} />
          </div>
          <Page p={p} />
        </div>
      </div>
    </AbsoluteFill>
  )
}
