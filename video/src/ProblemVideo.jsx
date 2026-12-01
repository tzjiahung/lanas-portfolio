import React from 'react'
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { loadFont } from '@remotion/google-fonts/IBMPlexSans'
import { Dashboard } from './Dashboard.jsx'

// Problem section video: the OEC portal's Billing card, then a CargoWise-style window
// (an illustration, not CargoWise's real UI), then a question mark.
const { fontFamily: plex } = loadFont('normal', { weights: ['400', '500', '700'], subsets: ['latin'] })

const MOVE = 18 // 0.6s reveal per step, matching the other videos
const GAP = 30 // frames between one step appearing and the next (1s)
const HOLD = 72 // frames all three stay on screen after the last one lands (2.4s)

// The three steps appear one after another from left to right, hold together, then fade out to loop.
const STEP_IN = [0, GAP, GAP * 2].map((t) => t + 6)
const FADE_OUT = STEP_IN[2] + MOVE + HOLD
export const PROBLEM_FRAMES = FADE_OUT + MOVE + 6
// Frame where all three steps are fully on screen; used for the still image on the site.
export const PROBLEM_STILL_FRAME = FADE_OUT - 1

const ease = Easing.inOut(Easing.cubic)

// OEC Group logo (white, cut from the portal header) on the portal's blue, so it reads on the light background.
function OecLogo() {
  return (
    <div style={{ background: '#1f77d9', padding: '14px 26px', borderRadius: 14, boxShadow: '0 6px 18px rgba(20,40,90,0.14)', display: 'flex' }}>
      <Img src={staticFile('oec-logo-white.png')} style={{ height: 40, width: 'auto', display: 'block' }} />
    </div>
  )
}

// CargoWise logo as supplied (purple on white), on a white badge the same size as the OEC one.
function CargoWiseLogo() {
  return (
    <div style={{ background: '#fff', padding: '14px 26px', borderRadius: 14, boxShadow: '0 6px 18px rgba(20,40,90,0.14)', display: 'flex' }}>
      <Img src={staticFile('cargowise-logo.png')} style={{ height: 40, width: 'auto', display: 'block' }} />
    </div>
  )
}

function Label({ children }) {
  return (
    <div style={{ fontFamily: plex, fontWeight: 500, fontSize: 30, color: '#14306e', background: 'rgba(255,255,255,0.75)', padding: '10px 22px', borderRadius: 999, boxShadow: '0 6px 18px rgba(20,40,90,0.10)' }}>
      {children}
    </div>
  )
}

// Billing card cropped out of the rebuilt dashboard (card at 717, 1036, 618 x 264 in Figma coordinates).
function BillingCard({ scale }) {
  const CARD = { x: 719, y: 1037, w: 614, h: 260 }
  return (
    <div style={{ width: CARD.w * scale, height: CARD.h * scale, borderRadius: 12, overflow: 'hidden', background: '#fff', boxShadow: '0 18px 48px rgba(20, 40, 90, 0.2)', position: 'relative' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `scale(${scale}) translate(${-CARD.x}px, ${-CARD.y}px)` }}>
        <Dashboard />
      </div>
    </div>
  )
}

// A dense desktop logistics suite, drawn generically to show how heavy the tool felt for finance work.
const MENUS = ['File', 'Forwarding', 'Customs', 'Warehouse', 'Transport', 'Accounting', 'Compliance', 'Reports', 'Maintenance', 'Window', 'Help']
const TREE = ['Customs Declarations', 'Import Declarations', 'Export Declarations', 'Warehouse Receipts', 'Pick & Pack', 'Stock Movements', 'Consol Shipments', 'Job Costing', 'AR Invoices', 'AP Invoices', 'Disbursements', 'Bank Reconciliation']
const COLS = ['Job No.', 'Type', 'Branch', 'Dept', 'Consignee', 'Origin', 'Dest.', 'ETD', 'Entry No.', 'Duty', 'Status']
const ROWS = Array.from({ length: 16 }, (_, i) => [
  `S000${48210 + i * 7}`, ['IMP', 'EXP', 'WHS'][i % 3], ['LAX', 'SEA', 'NYC', 'SHA'][i % 4], ['FIS', 'CUS', 'WHS'][i % 3],
  ['ACME TRADING', 'NORTHWIND LTD', 'GLOBEX CORP', 'INITECH CO'][i % 4], ['CNSHA', 'TWKHH', 'SGSIN', 'CNSZX'][i % 4],
  ['USLAX', 'USNYC', 'USSEA', 'MXMEX'][i % 4], `2024-0${(i % 9) + 1}-1${i % 9}`, `ENT${7710 + i * 3}`, `${(i * 137) % 900 + 100}.00`, ['Open', 'Hold', 'Filed', 'Pending'][i % 4],
])

// Shrinks a fixed-size element visually while reserving its scaled size in the layout.
function Scaled({ w, h, scale, children }) {
  return (
    <div style={{ width: w * scale, height: h * scale, position: 'relative' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `scale(${scale})` }}>{children}</div>
    </div>
  )
}

function CargoWiseWindow() {
  const font = 'Arial, Helvetica, sans-serif'
  const grey = '#eef0f3'
  return (
    <div style={{ width: 1340, height: 760, background: '#f7f8fa', borderRadius: 10, overflow: 'hidden', boxShadow: '0 24px 64px rgba(20, 40, 90, 0.22)', fontFamily: font, fontSize: 13, color: '#2b2f36', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 34, background: '#2f3d52', color: '#fff', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 8, fontSize: 14 }}>
        <span style={{ width: 12, height: 12, borderRadius: 6, background: '#e2554f' }} />
        <span style={{ width: 12, height: 12, borderRadius: 6, background: '#e6b93f' }} />
        <span style={{ width: 12, height: 12, borderRadius: 6, background: '#5cb85c' }} />
        <span style={{ marginLeft: 14, opacity: 0.9 }}>CargoWise</span>
      </div>
      <div style={{ display: 'flex', gap: 18, padding: '6px 14px', background: grey, borderBottom: '1px solid #d5d9df' }}>
        {MENUS.map((m) => <span key={m}>{m}</span>)}
      </div>
      <div style={{ display: 'flex', gap: 6, padding: '6px 14px', background: grey, borderBottom: '1px solid #d5d9df' }}>
        {Array.from({ length: 26 }, (_, i) => <span key={i} style={{ width: 22, height: 22, borderRadius: 4, background: i % 5 === 0 ? '#c9d3e2' : '#dde2ea' }} />)}
      </div>
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <div style={{ width: 230, background: '#fff', borderRight: '1px solid #d5d9df', padding: '8px 0' }}>
          {TREE.map((t, i) => (
            <div key={t} style={{ padding: '5px 14px', background: i === 0 ? '#dbe6f5' : 'transparent', whiteSpace: 'nowrap' }}>▸ {t}</div>
          ))}
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <div style={{ display: 'flex', gap: 2, padding: '6px 8px 0', background: grey }}>
            {['Declarations', 'Entries', 'Duties & Taxes', 'Documents', 'Events', 'Billing', 'Notes'].map((t, i) => (
              <span key={t} style={{ padding: '5px 12px', background: i === 0 ? '#fff' : '#e2e6ec', border: '1px solid #d5d9df', borderBottom: 'none' }}>{t}</span>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px 12px', padding: 10, background: '#fff', borderBottom: '1px solid #d5d9df' }}>
            {['Branch', 'Department', 'Declaration Type', 'Entry Port', 'Consignee', 'Broker', 'Date From', 'Date To'].map((f) => (
              <div key={f} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ fontSize: 11, color: '#6b7280' }}>{f}</span>
                <span style={{ height: 20, border: '1px solid #cfd5dd', background: '#fbfcfd' }} />
              </div>
            ))}
          </div>
          <div style={{ flex: 1, background: '#fff', overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS.length}, 1fr)`, background: '#e7ebf0', borderBottom: '1px solid #cfd5dd', fontWeight: 700, fontSize: 12 }}>
              {COLS.map((c) => <span key={c} style={{ padding: '6px 6px', borderRight: '1px solid #d5d9df', whiteSpace: 'nowrap' }}>{c}</span>)}
            </div>
            {ROWS.map((r, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS.length}, 1fr)`, background: i % 2 ? '#f6f8fa' : '#fff', fontSize: 12 }}>
                {r.map((v, j) => <span key={j} style={{ padding: '4px 6px', borderRight: '1px solid #eceff3', whiteSpace: 'nowrap', overflow: 'hidden' }}>{v}</span>)}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ height: 26, background: grey, borderTop: '1px solid #d5d9df', display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 12, color: '#6b7280', gap: 24 }}>
        <span>Records: 1,284</span><span>Module: Customs</span><span>User: FIN-ACC-02</span>
      </div>
    </div>
  )
}

// A plain white question mark straight on the background, popping in as the last step.
function QuestionMark({ local }) {
  const { fps } = useVideoConfig()
  const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 140 } })
  return (
    <div style={{ width: 180, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * pop})` }}>
      <span style={{ fontFamily: plex, fontWeight: 700, fontSize: 280, lineHeight: 1, color: '#ffffff', textShadow: '0 12px 36px rgba(20, 40, 90, 0.18)' }}>?</span>
    </div>
  )
}

function Arrow({ o }) {
  return (
    <svg width="56" height="32" viewBox="0 0 56 32" style={{ opacity: o, flexShrink: 0 }} aria-hidden="true">
      <path d="M2 16 H50 M38 4 L52 16 L38 28" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const STEP_W = 520 // width of each column

export const ProblemVideo = () => {
  const frame = useCurrentFrame()
  const out = interpolate(frame, [FADE_OUT, FADE_OUT + MOVE], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
  const reveal = (i) => interpolate(frame, [STEP_IN[i], STEP_IN[i] + MOVE], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })

  const step = (i, label, visual, width = STEP_W) => {
    const o = reveal(i) * out
    return (
      <div style={{ width, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, opacity: o, transform: `translateX(${(1 - reveal(i)) * -40}px)` }}>
        {/* Steps with a logo get a fixed-height header; the question mark has none, so it sits at the
            vertical middle of the logo-and-card columns beside it, in line with the arrows */}
        {label && <div style={{ height: 68, display: 'flex', alignItems: 'center' }}>{typeof label === 'string' ? <Label>{label}</Label> : label}</div>}
        <div style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{visual}</div>
      </div>
    )
  }

  return (
    <AbsoluteFill>
      <Img src={staticFile('background.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 56 }}>
        {step(0, <OecLogo />, <BillingCard scale={STEP_W / 614} />)}
        <Arrow o={reveal(1) * out} />
        {step(1, <CargoWiseLogo />, <Scaled w={1340} h={760} scale={STEP_W / 1340}><CargoWiseWindow /></Scaled>)}
        <Arrow o={reveal(2) * out} />
        {/* Narrow column so the gap after the last arrow matches the others */}
        {step(2, null, <QuestionMark local={frame - STEP_IN[2]} />, 180)}
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
