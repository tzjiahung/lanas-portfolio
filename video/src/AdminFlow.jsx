import React from 'react'
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { Dashboard, FRAME_W as DASH_W } from './Dashboard.jsx'

// OEC Typography Overview video: the customer dashboard, then the avatar menu (Figma 474:8482),
// Admin Console, the Customer Account list building row by row (Figma 472:7697), and a click on
// the first row to open its Account Detail page (Figma 472:6836). Loops back to the dashboard.

const WINDOW_W = 1480
const WINDOW_H = 832
const ADMIN_W = 1600 // width of the admin page frames

// Each page is shown at the window's width.
const DASH_S = WINDOW_W / DASH_W
const ADMIN_S = WINDOW_W / ADMIN_W

// Points in each page's own coordinates
const AVATAR = [1333, 30] // dashboard avatar, top right
const MENU = { left: 1086, top: 42 } // menu box incl. its arrow, under the avatar
const MENU_ITEM = [MENU.left + 70, MENU.top + 13.94 + 106 + 20] // "Admin Console"
const LIST_ROWS = { top: 216, h: 56, n: 10, left: 104 } // table body in the list frame
const FIRST_ROW = [234, LIST_ROWS.top + LIST_ROWS.h / 2]

// Timeline (frames at 30 fps)
// Hold on the zoomed-in menu with "Admin Console" highlighted before it is clicked (frames)
const MENU_PAUSE = 10
const P = MENU_PAUSE
const T = {
  toAvatar: [14, 40], clickAvatar: 42, menuIn: [44, 52],
  toItem: [58, 80], clickItem: 84 + P,
  // Each zoom takes ZOOM_MOVE frames, the same pace as the office map's moves (18 frames, 0.6s)
  zoomIn: [44, 62], zoomOut: [88 + P, 106 + P], // push in on the avatar menu, pull out before the list opens
  toList: [104 + P, 114 + P],
  rows: 114 + P, rowGap: 2, rowFade: 5, // rows fill in quickly, top to bottom
  toRow: [138 + P, 160 + P], clickRow: 164 + P,
  rowZoomIn: [140 + P, 158 + P], rowZoomOut: [168 + P, 186 + P], // push in on the first row, click, pull out
  toDetail: [184 + P, 196 + P],
  backToDash: [264 + P, 282 + P],
}

// Zoom on the avatar menu: how far, and the point it centres on (window coordinates)
// Closer on the menu so Admin Console reads large; a gentler zoom on the list
const MENU_ZOOM = 2.6
const ROW_ZOOM = 1.9
const ZOOM_AT = [1253, 197] // centred on Admin Console
// Second zoom, on the list's first row (top left corner of the window)
const ROW_ZOOM_AT = [300, 230]
// The timeline above is in 30 fps steps; the video renders at 60 fps for smoother motion.
export const ADMIN_FLOW_FPS = 60
export const ADMIN_FLOW_FRAMES = (282 + MENU_PAUSE) * 2

const ease = Easing.inOut(Easing.cubic)
// Same easing as the office map's camera
const camEase = ease
const out = Easing.out(Easing.cubic)
const lerp = (a, b, p) => a + (b - a) * p
const at = (f, [a, b], e = ease) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e })

// Page point to window point
const onDash = ([x, y]) => [x * DASH_S, y * DASH_S]
const onAdmin = ([x, y]) => [x * ADMIN_S, y * ADMIN_S]

function Menu({ hover }) {
  const row = (label, active, last) => (
    <div style={{
      background: active ? '#f1f6fd' : '#fff', borderBottom: last ? 'none' : '1px solid #eaeaea',
      padding: '12px 16px', fontFamily: 'Helvetica', fontSize: 14, color: '#222',
    }}>{label}</div>
  )
  return (
    <div style={{ position: 'absolute', left: MENU.left, top: MENU.top, width: 272, filter: 'drop-shadow(0 4px 5px rgba(0,0,0,0.15))' }}>
      <div style={{ position: 'absolute', left: 0, top: 13.94, width: 272, border: '1px solid #cecece', borderRadius: 4, overflow: 'hidden', boxSizing: 'border-box' }}>
        <div style={{ background: '#fff', border: '1px solid #eaeaea', display: 'flex', gap: 12, alignItems: 'center', padding: '24px 16px' }}>
          <Img src={staticFile('admin/menu-avatar.png')} style={{ width: 56, height: 56, objectFit: 'cover', display: 'block' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: 'Helvetica' }}>
            <span style={{ fontSize: 14, color: '#222' }}>John Doe</span>
            <span style={{ fontSize: 12, color: '#888' }}>john.doe@oecgroup.com</span>
          </div>
        </div>
        {row('Admin Console', hover)}
        {row('Settings')}
        {row('Log out', false, true)}
        <div style={{ background: '#fff', borderTop: '1px solid #e8e8e8', padding: '24px 16px', fontFamily: 'Helvetica', fontSize: 12, color: '#888', textDecoration: 'underline' }}>Terms and Privacy Policy</div>
      </div>
      <Img src={staticFile('admin/menu-arrow.svg')} style={{ position: 'absolute', left: 233, top: 2.94, width: 28.284, height: 24.404 }} />
      <div style={{ position: 'absolute', left: 202, top: 15, width: 66, height: 13, background: '#fff' }} />
    </div>
  )
}

// macOS style pointer, tip at (0, 0)
function Cursor({ x, y, press }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" style={{ position: 'absolute', left: x - 5, top: y - 3, transform: `scale(${1 - 0.12 * press})`, transformOrigin: '5px 3px', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.3))' }}>
      <path d="M5 3l14 9.2-6.3 1.1 3.6 6.9-2.6 1.3-3.6-6.9L5 19.2z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}

function Ripple({ x, y, t }) {
  if (t <= 0 || t >= 1) return null
  return <div style={{ position: 'absolute', left: x - 22 * t, top: y - 22 * t, width: 44 * t, height: 44 * t, borderRadius: '50%', border: '2px solid rgba(30,119,217,0.7)', opacity: 1 - t, boxSizing: 'border-box' }} />
}

export const AdminFlow = () => {
  const f = useCurrentFrame() / 2 // 60 fps render, timeline in 30 fps steps
  const { width: VW, height: VH } = useVideoConfig()

  // Page visibility
  const listIn = at(f, T.toList)
  const detailIn = at(f, T.toDetail)
  const back = at(f, T.backToDash)
  const dashOpacity = f < T.backToDash[0] ? 1 - listIn : back
  const listOpacity = listIn * (1 - detailIn)
  const detailOpacity = detailIn * (1 - back)

  // Menu
  const menuShown = f >= T.menuIn[0] && f < T.toList[1]
  const menuP = at(f, T.menuIn, out)
  const menuFade = 1 - at(f, T.toList)

  // Cursor path (window coordinates)
  const start = [WINDOW_W * 0.62, WINDOW_H * 0.55]
  const avatar = onDash(AVATAR)
  const item = onDash(MENU_ITEM)
  const row = onAdmin(FIRST_ROW)
  let cur = start
  if (f >= T.toAvatar[0]) cur = [lerp(start[0], avatar[0], at(f, T.toAvatar)), lerp(start[1], avatar[1], at(f, T.toAvatar))]
  if (f >= T.toItem[0]) cur = [lerp(avatar[0], item[0], at(f, T.toItem)), lerp(avatar[1], item[1], at(f, T.toItem))]
  if (f >= T.toList[1]) cur = [lerp(item[0], row[0], at(f, T.toRow)), lerp(item[1], row[1], at(f, T.toRow))]
  // On the detail page the cursor stays put; it fades out as the loop returns to the dashboard
  // and fades back in at the start, so it never jumps across the screen.
  const cursorOpacity = Math.min(at(f, [0, 10]), 1 - at(f, T.backToDash))
  const pressAt = (c) => interpolate(f, [c - 3, c, c + 4], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const press = Math.max(pressAt(T.clickAvatar), pressAt(T.clickItem), pressAt(T.clickRow))
  const ripple = (c) => interpolate(f, [c, c + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })

  // Camera: pushes in on the avatar menu while it is used, then pulls back out as the list opens.
  // The view stays inside the window, so it settles on the top right corner around the menu.
  const onList = f >= T.zoomOut[1] // switch zoom targets only once the menu zoom is fully out
  const zoomP = onList
    ? Math.min(at(f, T.rowZoomIn, camEase), 1 - at(f, T.rowZoomOut, camEase))
    : Math.min(at(f, T.zoomIn, camEase), 1 - at(f, T.zoomOut, camEase))
  const focus = onList ? ROW_ZOOM_AT : ZOOM_AT
  const Z = onList ? ROW_ZOOM : MENU_ZOOM
  // Where the fully zoomed view is centred, kept inside the window
  const hw = WINDOW_W / 2 / Z, hh = WINDOW_H / 2 / Z
  const cx = Math.min(Math.max(focus[0], hw), WINDOW_W - hw)
  const cy = Math.min(Math.max(focus[1], hh), WINDOW_H - hh)
  // Zoom about one fixed point that lands on that view, with the scale on a log curve:
  // a straight push in with no sideways drift, evenly paced from start to finish.
  const ox = (WINDOW_W / 2 - Z * cx) / (1 - Z)
  const oy = (WINDOW_H / 2 - Z * cy) / (1 - Z)
  const camS = Math.pow(Z, zoomP)
  const camera = `translate(${ox}px, ${oy}px) scale(${camS}) translate(${-ox}px, ${-oy}px)`

  const itemHover = f >= T.toItem[1] - 2
  const rowHover = f >= T.toRow[1] - 2 && f < T.toDetail[1]

  return (
    <AbsoluteFill>
      <Img src={staticFile('background.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{
        position: 'absolute', left: (VW - WINDOW_W) / 2, top: (VH - WINDOW_H) / 2, width: WINDOW_W, height: WINDOW_H,
        borderRadius: 16, overflow: 'hidden', background: '#fff', boxShadow: '0 24px 64px rgba(20, 40, 90, 0.22)',
      }}>
       <div style={{ position: 'absolute', left: 0, top: 0, width: WINDOW_W, height: WINDOW_H, transformOrigin: '0 0', transform: camera }}>
        {/* Customer dashboard with the avatar menu */}
        <div style={{ position: 'absolute', inset: 0, opacity: dashOpacity }}>
          <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `scale(${DASH_S})` }}>
            <Dashboard />
            {menuShown && (
              <div style={{ position: 'absolute', inset: 0, opacity: menuP * menuFade, transform: `translateY(${(1 - menuP) * -6}px)` }}>
                <Menu hover={itemHover} />
              </div>
            )}
          </div>
        </div>

        {/* Customer Account list: rows fill in from top to bottom */}
        <div style={{ position: 'absolute', inset: 0, opacity: listOpacity }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: ADMIN_W, transformOrigin: '0 0', transform: `scale(${ADMIN_S})` }}>
            <Img src={staticFile('admin/account-list.png')} style={{ width: ADMIN_W, display: 'block' }} />
            {Array.from({ length: LIST_ROWS.n }, (_, i) => {
              const p = at(f, [T.rows + i * T.rowGap, T.rows + i * T.rowGap + T.rowFade], out)
              return (
                <div key={i} style={{
                  position: 'absolute', left: LIST_ROWS.left, right: 0, top: LIST_ROWS.top + i * LIST_ROWS.h, height: LIST_ROWS.h,
                  background: '#fff', opacity: 1 - p,
                }} />
              )
            })}
            {rowHover && <div style={{ position: 'absolute', left: LIST_ROWS.left, width: 1568 - LIST_ROWS.left, top: LIST_ROWS.top, height: LIST_ROWS.h - 1, background: 'rgba(30,119,217,0.08)' }} />}
          </div>
        </div>

        {/* Account Detail */}
        <div style={{ position: 'absolute', inset: 0, opacity: detailOpacity }}>
          <Img src={staticFile('admin/account-detail.png')} style={{ width: WINDOW_W, display: 'block' }} />
        </div>

        <Ripple x={avatar[0]} y={avatar[1]} t={ripple(T.clickAvatar)} />
        <Ripple x={item[0]} y={item[1]} t={ripple(T.clickItem)} />
        <Ripple x={row[0]} y={row[1]} t={ripple(T.clickRow)} />
        <div style={{ opacity: cursorOpacity }}><Cursor x={cur[0]} y={cur[1]} press={press} /></div>
       </div>
      </div>
    </AbsoluteFill>
  )
}
