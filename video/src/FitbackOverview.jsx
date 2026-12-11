import React from 'react'
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { loadFont } from '@remotion/google-fonts/Lato'

// FitBack case study, Overview video (1920 x 466, the same shape as the NMA Overview chart).
// 1. The Cathay Life Insurance logo appears, then FitBack's logo joins it ("+").
// 2. The pair moves to the left, and FitBack's health data rings fill in (steps, exercise heart rate, sleep).
// 3. The Life Score card builds: the Activity / Body / Stress triangle grows and the score counts up.
// Then everything holds, fades, and the loop starts again.
// The background is the FitBack page's frame gradient, without the grain.

const { fontFamily } = loadFont('normal', { weights: ['400', '700', '900'], subsets: ['latin'] })

export const W = 1920
export const H = 466
export const FITBACK_OVERVIEW_FRAMES = 450

const ease = Easing.bezier(0.22, 0.8, 0.3, 1)
const inOut = Easing.inOut(Easing.cubic)
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
const t = (f, a, b, e = ease) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: e })
const lerp = (a, b, p) => a + (b - a) * p

const INK = '#1d2a36'
const MUTE = '#7b8794'

// Cathay Life Insurance mark: the Cathay tree (public/fitback/cathay-tree.svg) with the company name
// set beside it, the way the Cathay companies lay out their logos.
function CathayMark() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap' }}>
      <Img src={staticFile('fitback/cathay-tree.svg')} style={{ width: 84, display: 'block' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, color: '#231815' }}>
        <div style={{ fontFamily: "'PingFang TC', 'Noto Sans TC', sans-serif", fontSize: 40, fontWeight: 500, letterSpacing: 6, lineHeight: 1.1 }}>國泰人壽</div>
        <div style={{ fontSize: 19, fontWeight: 400, letterSpacing: 0.3 }}>Cathay Life Insurance</div>
      </div>
    </div>
  )
}

function Logos({ f }) {
  const cathayIn = t(f, 8, 34)
  const plusIn = t(f, 28, 44)
  const fitIn = t(f, 36, 62)
  // 0 = centred in the frame, 1 = settled in the left column
  const move = t(f, 71, 103, inOut)
  const x = lerp(W / 2, 384, move)
  const s = lerp(1.15, 0.95, move)
  return (
    <div style={{ position: 'absolute', left: x, top: H / 2, transform: `translate(-50%, -50%) scale(${s})`, display: 'flex', alignItems: 'center', gap: 26 }}>
      <div style={{ opacity: cathayIn }}><CathayMark /></div>
      <div style={{ fontSize: 44, fontWeight: 400, color: MUTE, opacity: plusIn, transform: `scale(${0.6 + 0.4 * plusIn})` }}>+</div>
      <div style={{ opacity: fitIn, transform: `translateX(${(1 - fitIn) * 40}px)` }}>
        {/* Cropped from FitBack's own artwork, with its pale backdrop made transparent */}
        <Img src={staticFile('fitback/fitback-logo.png')} style={{ width: 236, display: 'block' }} />
      </div>
    </div>
  )
}

const card = {
  position: 'absolute', background: '#fff', borderRadius: 24,
  boxShadow: '0 18px 44px rgba(20, 70, 60, 0.12), 0 2px 6px rgba(20, 70, 60, 0.06)',
}

function Icon({ kind, color }) {
  if (kind === 'steps') {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill={color}>
        <ellipse cx="9" cy="9" rx="3.6" ry="5.6" /><ellipse cx="9" cy="18.6" rx="2.6" ry="2.4" />
        <ellipse cx="17.5" cy="6.5" rx="3.6" ry="5.6" /><ellipse cx="17.5" cy="16.1" rx="2.6" ry="2.4" />
      </svg>
    )
  }
  if (kind === 'heart') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill={color}>
        <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.2 1.7-2 3.2-3.2 5.3-3.2 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" />
      </svg>
    )
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={color}>
      <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z" />
    </svg>
  )
}

const RINGS = [
  { kind: 'steps', label: 'Steps', color: '#3D9BE9', value: (p) => Math.round(6500 * p).toLocaleString('en-US'), fill: 0.82, note: '1,000 more to go' },
  { kind: 'heart', label: 'Exercise HR', color: '#F26B4F', value: (p) => `${Math.round(120 * p)}/${Math.round(20 * p)}`, fill: 1, note: '20 min hit' },
  { kind: 'sleep', label: 'Sleep', color: '#7A7FD8', value: (p) => `${Math.floor(7.87 * p)}:${String(Math.round((7.87 * p % 1) * 60)).padStart(2, '0')}`, fill: 0.92, note: 'Restful' },
]

function Ring({ r, p, appear }) {
  const R = 58, C = 2 * Math.PI * R
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, opacity: appear, transform: `translateY(${(1 - appear) * 18}px)` }}>
      <div style={{ position: 'relative', width: 140, height: 140 }}>
        <svg width="140" height="140" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
          <circle cx="70" cy="70" r={R} fill="none" stroke={r.color} strokeOpacity="0.14" strokeWidth="10" />
          <circle cx="70" cy="70" r={R} fill="none" stroke={r.color} strokeWidth="10" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - r.fill * p)} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
          <Icon kind={r.kind} color={r.color} />
          <div style={{ fontSize: 24, fontWeight: 700, color: r.color, fontVariantNumeric: 'tabular-nums' }}>{r.value(p)}</div>
        </div>
      </div>
      <div style={{ fontSize: 19, fontWeight: 700, color: INK }}>{r.label}</div>
    </div>
  )
}

function HealthCard({ f }) {
  const appear = t(f, 97, 125)
  return (
    <div style={{ ...card, left: 724, top: 68, width: 600, height: 330, opacity: appear, transform: `translateY(${(1 - appear) * 30}px)` }}>
      <div style={{ position: 'absolute', left: 32, top: 26, fontSize: 21, fontWeight: 700, color: INK }}>Health data</div>
      <div style={{ position: 'absolute', right: 32, top: 30, fontSize: 15, color: MUTE }}>Synced just now</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 92, display: 'flex', justifyContent: 'space-evenly' }}>
        {RINGS.map((r, i) => {
          const start = 119 + i * 14
          return <Ring key={r.kind} r={r} appear={t(f, start, start + 22)} p={t(f, start + 6, start + 60, inOut)} />
        })}
      </div>
    </div>
  )
}

// Life Score triangle: Activity on top, Body bottom left, Stress bottom right
const TRI = { cx: 220, cy: 140, r: 88 }
const corner = (deg, k = 1) => [TRI.cx + Math.cos((deg * Math.PI) / 180) * TRI.r * k, TRI.cy + Math.sin((deg * Math.PI) / 180) * TRI.r * k]
const ANGLES = [-90, 150, 30]
const SCORES = [0.72, 0.9, 0.8]

function ScoreCard({ f }) {
  const appear = t(f, 172, 200)
  const grow = t(f, 192, 256, inOut)
  const score = Math.round(88 * grow)
  const outer = ANGLES.map((a) => corner(a).join(',')).join(' ')
  const inner = ANGLES.map((a, i) => corner(a, SCORES[i] * grow).join(',')).join(' ')
  const tag = (txt, x, y, delay) => {
    const o = t(f, 206 + delay, 228 + delay)
    return (
      <div style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', opacity: o, padding: '5px 14px', borderRadius: 8, background: '#fff', color: '#1F6FC1', fontSize: 16, fontWeight: 700, whiteSpace: 'nowrap' }}>{txt}</div>
    )
  }
  return (
    <div style={{ ...card, left: 1370, top: 68, width: 440, height: 330, overflow: 'hidden', background: 'linear-gradient(145deg, #3A8EE6 0%, #35B3E3 100%)', opacity: appear, transform: `translateY(${(1 - appear) * 30}px)` }}>
      <div style={{ position: 'absolute', left: 28, top: 22, fontSize: 21, fontWeight: 700, color: '#fff' }}>Life Score</div>
      <svg width="440" height="300" style={{ position: 'absolute', left: 0, top: 30 }}>
        <polygon points={outer} fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
        <polygon points={ANGLES.map((a) => corner(a, 0.5).join(',')).join(' ')} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
        <polygon points={inner} fill="rgba(255,255,255,0.35)" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <div style={{ position: 'absolute', left: TRI.cx, top: 30 + TRI.cy + 10, transform: 'translate(-50%, -50%)', fontSize: 56, fontWeight: 900, color: '#fff', fontVariantNumeric: 'tabular-nums' }}>{score}</div>
      {tag('Activity', TRI.cx, 30 + TRI.cy - TRI.r - 8, 0)}
      {tag('Body', corner(150)[0] - 18, 30 + corner(150)[1] + 4, 8)}
      {tag('Stress', corner(30)[0] + 22, 30 + corner(30)[1] + 4, 16)}
      {/* Rating bar: from "Watch" to "Great", with a marker sliding to the score */}
      <div style={{ position: 'absolute', left: 28, right: 28, bottom: 20, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', color: '#fff', fontSize: 15, fontWeight: 700 }}>
        <span>Watch</span>
        <div style={{ position: 'relative', flex: 1, height: 6, borderRadius: 3, background: 'linear-gradient(90deg, #F26B4F, #F5A623, #F2D43D, #3DBF7A, #2E9E5E)' }}>
          <div style={{ position: 'absolute', top: -9, left: `${lerp(0, 88, grow)}%`, transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '7px solid transparent', borderRight: '7px solid transparent', borderTop: '8px solid #fff' }} />
        </div>
        <span>Great</span>
      </div>
    </div>
  )
}

export function FitbackOverview() {
  const f = useCurrentFrame()
  // Fade everything out at the end so the loop restarts cleanly from the empty background
  const out = 1 - t(f, FITBACK_OVERVIEW_FRAMES - 30, FITBACK_OVERVIEW_FRAMES - 4, inOut)
  return (
    <AbsoluteFill style={{ fontFamily, background: 'linear-gradient(90deg, rgba(61, 171, 120, 0.16), rgba(75, 189, 224, 0.16)), #fff' }}>
      <AbsoluteFill style={{ opacity: out }}>
        <Logos f={f} />
        <HealthCard f={f} />
        <ScoreCard f={f} />
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
