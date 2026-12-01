import React from 'react'
import { Img, staticFile } from 'remotion'
import { loadFont } from '@remotion/google-fonts/IBMPlexSans'

// Rebuilds Figma frame 397:2599 ("Task", 1366 x 2032) from Lana's AI Portfolio file.
// The base is the 2x dashboard export; the Figma overlays (name, announcements text,
// the Tasks card and the shifted right column) are drawn on top so they stay crisp when zoomed.
const { fontFamily: plex } = loadFont('normal', { weights: ['400', '500', '700'], subsets: ['latin'] })

export const FRAME_W = 1366
export const FRAME_H = 2032

const abs = (left, top, extra) => ({ position: 'absolute', left, top, ...extra })

const TASKS = [
  { id: 'OERT1E3704M00021', etd: 'Nov 30, 2024', po: 'PO 4930, PO 2199, PO 3321' },
  { id: 'OERT1E3704M00022', etd: 'Nov 30, 2024', po: 'PO 4890, PO 2200' },
  { id: 'OERT1E3704M00021', etd: 'Oct 20, 2024', po: 'PO 4930, PO 2199, PO 3321' },
  { id: 'OERT1E3704M00021', etd: 'Oct 20, 2024', po: 'PO 4930, PO 2199, PO 3321' },
]

const TABS = [
  { label: 'Ocean Booking', count: 12, active: true },
  { label: 'Air Booking', count: 7 },
  { label: 'Payment Pending', count: 6 },
]

const onSurface = '#1a1c1e'

function TasksCard() {
  return (
    <div
      style={abs(716, 226, {
        width: 619, background: '#fff', borderRadius: 8, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center',
        boxShadow: '0 1px 2px -2px rgba(0,0,0,0.16), 0 3px 6px 0 rgba(0,0,0,0.12), 0 5px 12px 4px rgba(0,0,0,0.09)',
      })}
    >
      <div style={{ background: '#fafafa', height: 60, width: '100%', position: 'relative' }}>
        <div style={{ position: 'absolute', left: 20.06, top: 'calc(50% + 0.5px)', transform: 'translateY(-50%)', display: 'flex', gap: 9, alignItems: 'center' }}>
          <span style={{ fontFamily: 'Helvetica', fontWeight: 700, fontSize: 17, color: '#222' }}>Tasks</span>
          <Img src={staticFile('divider.svg')} style={{ width: 1, height: 21, display: 'block' }} />
          <span style={{ fontFamily: 'Helvetica', fontSize: 14, color: '#888' }}>Manage your daily work here</span>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', padding: '0 30px', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {TABS.map((t) => (
            <div
              key={t.label}
              style={{
                display: 'flex', gap: 4, alignItems: 'center', padding: '12px 0', boxSizing: 'border-box',
                borderBottom: t.active ? '2px solid #1e77d9' : '2px solid transparent',
              }}
            >
              <span style={{ fontFamily: plex, fontWeight: 500, fontSize: 14, lineHeight: '20px', color: onSurface }}>{t.label}</span>
              <span style={{ background: '#e3e2e6', borderRadius: 100, padding: '0 8px', fontFamily: plex, fontSize: 12, lineHeight: '16px', color: '#46474a' }}>{t.count}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ width: '100%', padding: '0 30px', boxSizing: 'border-box' }}>
        {TASKS.map((t, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '16px 0', borderBottom: '1px solid #eaeaea', background: '#fff' }}>
            <Img src={staticFile('ship-icon.png')} style={{ width: 16, height: 16, display: 'block' }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: plex, fontWeight: 500, fontSize: 14, lineHeight: '20px', color: onSurface }}>
                <span>{t.id}</span>
                <span><span style={{ fontWeight: 400 }}>ETD</span> {t.etd}</span>
              </div>
              <span style={{ fontFamily: plex, fontSize: 12, lineHeight: '16px', color: '#76777a' }}>{t.po}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ width: 534, padding: '10px 0', display: 'flex', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'Helvetica', fontSize: 14, color: '#2da1ff', textDecoration: 'underline' }}>View all</span>
      </div>
    </div>
  )
}

const notice = 'Scheduled system maintenance will take place on January 16, 2023.'

export function Dashboard() {
  return (
    <div style={{ position: 'relative', width: FRAME_W, height: FRAME_H, background: '#fff', overflow: 'hidden' }}>
      <Img src={staticFile('dashboard.png')} style={abs(0, 0, { width: FRAME_W, height: FRAME_H, objectFit: 'cover' })} />

      <div style={abs(99, 114, { background: 'linear-gradient(to right, #0a6add, #1773e0)', fontFamily: plex, fontWeight: 700, fontSize: 24, color: '#fff', lineHeight: 'normal' })}>Hi John Doe,</div>
      <div style={abs(100, 144, { background: 'linear-gradient(to right, #0367db, #1471df)', fontFamily: plex, fontSize: 16, color: '#fff', lineHeight: 'normal' })}>Welcome Back</div>

      {/* Right column: Tasks card added on top, everything below it shifted down 191px */}
      <div style={abs(711, 221, { width: 637, height: 1429, background: '#fff' })} />
      <div style={abs(711, 667, { width: 635, height: 1083, overflow: 'hidden' })}>
        <Img src={staticFile('dashboard.png')} style={{ position: 'absolute', maxWidth: 'none', left: '-112.15%', top: '-43.95%', width: '215.16%', height: '187.63%' }} />
      </div>
      <TasksCard />

      {[318, 388, 457].map((top) => (
        <div key={top} style={abs(109, top, { background: '#fff', fontFamily: plex, fontSize: 16, color: '#000', lineHeight: 'normal', whiteSpace: 'nowrap' })}>{notice}</div>
      ))}
    </div>
  )
}
