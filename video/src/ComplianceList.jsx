import React from 'react'
import { Img, staticFile } from 'remotion'
import { loadFont as loadRoboto } from '@remotion/google-fonts/Roboto'
import { loadFont as loadPlex } from '@remotion/google-fonts/IBMPlexSans'

// Rebuilds Figma frame 405:3638 ("APC01 Compliance List", 1920 x 746) from Lana's AI Portfolio file.
// Every part is HTML so it stays crisp when the camera zooms. The `anim` prop lets the video
// pop the Compliance tab in and reveal the page from top to bottom.
const { fontFamily: roboto } = loadRoboto('normal', { weights: ['400', '500', '700'], subsets: ['latin'] })
const { fontFamily: plex } = loadPlex('normal', { weights: ['400', '500'], subsets: ['latin'] })

export const FRAME_W = 1920
export const FRAME_H = 746

const onSurface = '#1a1c1e'
const outlineVariant = '#e3e2e6'
const primary = '#1e77d9'
const cjk = '"PingFang TC", "Noto Sans TC", sans-serif'

const icon = (name, size = 20) => <Img src={staticFile(`comp/${name}`)} style={{ width: size, height: size, display: 'block', flexShrink: 0 }} />

const Chevron = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" style={{ display: 'block', flexShrink: 0 }}>
    <path d="M4.5 7 L9 11.5 L13.5 7" fill="none" stroke={onSurface} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const Plus = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" style={{ display: 'block' }}>
    <path d="M9 3.5 V14.5 M3.5 9 H14.5" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

const label = (font, weight, color = onSurface) => ({ fontFamily: font, fontWeight: weight, fontSize: 14, lineHeight: '20px', color, whiteSpace: 'nowrap' })

// Widths come from the Figma layers so the layout matches exactly.
const TABS = [
  ['SO Instruction', 110], ['Import Charges', 118], ['Profit Share', 95], ['Service Contract', 124], ['Report', 63],
  ['Payment Request', 131], ['Match Transction', 130], ['Profit Share(New)', 132],
]

const FILTERS = [
  ['Status', 88], ['Buyer', 84], ['Vendor', 92], ['Compliance No.', 147], ['Type', 77], ['Compliance Date', 155],
  ['Currency', 104], ['MBL No.', 99], ['HBL No.', 98], ['Request No.', 124], ['Invoice No.', 119],
]

const COLS = [
  { label: 'Status', w: 120 },
  { label: 'Buyer', w: 74 },
  { label: 'Vendor Name', w: 120 },
  { label: 'Compliance No.', w: 204 },
  { label: 'Type', w: 180 },
  { label: 'Compliance Date', w: 160 },
  { label: 'Currency', w: 120 },
  { label: 'Amount', w: 160 },
  { label: 'Request No.', w: 160 },
  { label: 'MBL No.', w: 160 },
  { label: 'HBL No.', w: 160 },
  { label: 'Invoice No.', w: 160 },
  { label: 'Full Name', w: 160 },
]

const TYPES = ['全電專用發票', '全電普通發票', '電子增值專用發票']
const AMOUNTS = ['224.00', '321.00', '1,621.00']
const NO_REQUEST = [3, 5, 7] // rows with an empty Request No. cell

export const ROWS = Array.from({ length: 10 }, (_, i) => ({
  done: i >= 5,
  no: `24312000000171512300${i === 9 ? 0 : i + 1}`,
  type: TYPES[i % 3],
  currency: i >= 5 ? 'CNY' : 'USD',
  amount: AMOUNTS[i % 3],
  request: !NO_REQUEST.includes(i),
}))

const cellBase = { boxSizing: 'border-box', height: 36, borderRight: `1px solid ${outlineVariant}`, display: 'flex', alignItems: 'center', flexShrink: 0 }
const textCell = (w) => ({ ...cellBase, width: w, padding: '8px 13px 8px 12px', justifyContent: 'flex-end' })

const Text = ({ children, font = roboto }) => (
  <span style={{ ...label(font, 400), overflow: 'hidden', textOverflow: 'ellipsis' }}>{children}</span>
)

const MoreCell = ({ w, on }) => (
  <div style={textCell(w)}>
    {on && (
      <div style={{ display: 'flex', gap: 2, alignItems: 'center', width: '100%', justifyContent: 'flex-end' }}>
        <Text font={plex}>Table_Cell</Text>
        {icon('more-horiz.svg')}
      </div>
    )}
  </div>
)

const StatusTag = ({ done }) => (
  <span
    style={{
      background: done ? 'rgba(0,135,113,0.12)' : 'rgba(218,119,23,0.12)', color: done ? '#008771' : '#da7717',
      borderRadius: 100, padding: '2px 8px', fontFamily: roboto, fontWeight: 500, fontSize: 12, lineHeight: '16px', whiteSpace: 'nowrap',
    }}
  >
    {done ? 'Completed' : 'Incomplete'}
  </span>
)

const CheckCell = ({ disabled }) => (
  <div style={{ ...cellBase, width: 40, justifyContent: 'center' }}>{icon(disabled ? 'checkbox-disabled.svg' : 'checkbox.svg', 16)}</div>
)

const Row = ({ r, style }) => (
  <div style={{ display: 'flex', width: 1978, borderBottom: `1px solid ${outlineVariant}`, boxSizing: 'border-box', height: 36, ...style }}>
    <CheckCell disabled={r.done} />
    <div style={{ ...cellBase, width: 120, padding: '8px 13px 8px 12px' }}><StatusTag done={r.done} /></div>
    <div style={textCell(74)}><Text>SH1</Text></div>
    <div style={textCell(120)}><Text>999999999</Text></div>
    <div style={textCell(204)}><Text>{r.no}</Text></div>
    <div style={textCell(180)}><Text font={`${roboto}, ${cjk}`}>{r.type}</Text></div>
    <div style={textCell(160)}><Text>2024-03-12</Text></div>
    <div style={textCell(120)}><Text>{r.currency}</Text></div>
    <div style={textCell(160)}><Text>{r.amount}</Text></div>
    <MoreCell w={160} on={r.request} />
    <MoreCell w={160} on />
    <MoreCell w={160} on />
    <MoreCell w={160} on />
    <div style={textCell(160)}><Text font={`${roboto}, ${cjk}`}>上海很美好股份有限公司</Text></div>
  </div>
)

const Header = ({ style }) => (
  <div style={{ display: 'flex', width: 1978, borderBottom: `1px solid ${outlineVariant}`, boxSizing: 'border-box', height: 36, ...style }}>
    <CheckCell />
    {COLS.map((c) => (
      <div key={c.label} style={{ ...cellBase, width: c.w, padding: '8px 12px', justifyContent: 'flex-end' }}>
        <span style={label(roboto, 500)}>{c.label}</span>
      </div>
    ))}
  </div>
)

const chip = {
  boxSizing: 'border-box', height: 32, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px 6px 12px',
  border: '1px solid #76777a', borderRadius: 4, background: '#fff',
}

const button = (bg, border) => ({
  boxSizing: 'border-box', height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px 16px',
  borderRadius: 4, background: bg || 'transparent', border: border || 'none',
})

const show = (o = 1, y = 0) => ({ opacity: o, transform: `translateY(${y}px)` })

// anim: { tab: 0..1 pop progress, bar: 0..1 indicator, title, toolbar, header: {o, y}, rows: [{o, y}] }
export const ComplianceList = ({ anim = {} }) => {
  const tab = anim.tab ?? 1
  const bar = anim.bar ?? 1
  const title = anim.title ?? { o: 1, y: 0 }
  const toolbar = anim.toolbar ?? { o: 1, y: 0 }
  const header = anim.header ?? { o: 1, y: 0 }
  const rows = anim.rows ?? ROWS.map(() => ({ o: 1, y: 0 }))
  const footer = anim.footer ?? 1

  return (
    <div style={{ position: 'relative', width: FRAME_W, height: FRAME_H, background: '#f2f2f2', overflow: 'hidden' }}>
      {/* Top bar */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: FRAME_W, height: 64, background: '#fff', borderBottom: '1px solid #e5e5e5', boxSizing: 'border-box' }}>
        <div
          style={{
            position: 'absolute', left: 24, top: 13, width: 40, height: 40, background: '#0e70d2',
            WebkitMaskImage: `url(${staticFile('comp/logo-mask.png')})`, WebkitMaskSize: '35.027px 36px', WebkitMaskPosition: '3px 1px', WebkitMaskRepeat: 'no-repeat',
          }}
        />
        <span style={{ position: 'absolute', left: 72, top: 20, fontFamily: roboto, fontWeight: 500, fontSize: 20, lineHeight: '24px', color: '#000' }}>SOPL</span>
        <div style={{ position: 'absolute', left: 170, top: 0, display: 'flex', alignItems: 'flex-start' }}>
          {TABS.map(([t, w]) => (
            <div key={t} style={{ width: w, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={label(roboto, 500, '#1a1a1a')}>{t}</span>
            </div>
          ))}
          {/* The Compliance module tab, which pops in at the start of the video */}
          <div
            style={{
              position: 'relative', width: 95, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: Math.min(1, tab * 1.6), transform: `scale(${0.4 + 0.6 * tab})`, transformOrigin: '50% 50%',
            }}
          >
            <span style={label(roboto, 500, '#1a1a1a')}>Compliance</span>
            <div style={{ position: 'absolute', left: 10, right: 10, bottom: 0, height: 4, background: '#0e70d2', transform: `scaleX(${bar})` }} />
          </div>
        </div>
        <div style={{ position: 'absolute', right: 24, top: 16 }}>{icon('avatar.svg', 32)}</div>
      </div>

      {/* Body pane */}
      <div style={{ position: 'absolute', left: 32, top: 84, width: 1856 }}>
        <div style={{ height: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...show(title.o, title.y) }}>
          <span style={{ fontFamily: roboto, fontWeight: 700, fontSize: 24, lineHeight: '28px', color: '#000' }}>Compliance List</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={button()}><span style={label(plex, 500, primary)}>Unlinked Invoice</span></div>
            <div style={button(null, '1px solid rgba(0,0,0,0.12)')}><span style={label(plex, 500, 'rgba(0,0,0,0.38)')}>Complete</span></div>
            <div style={{ ...button(primary), padding: '6px 16px 6px 12px', gap: 4 }}><Plus /><span style={label(plex, 500, '#fff')}>New</span></div>
          </div>
        </div>

        <div style={{ marginTop: 32, background: '#fff', height: 492, padding: 24, boxSizing: 'border-box', ...show(toolbar.o, 0) }}>
          {/* Tool bar */}
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', ...show(toolbar.o, toolbar.y) }}>
            <div style={{ flex: 1, display: 'flex', gap: 8 }}>
              {FILTERS.map(([f, w]) => (
                <div key={f} style={{ ...chip, width: w, justifyContent: 'space-between' }}><span style={label(plex, 500)}>{f}</span><Chevron /></div>
              ))}
              <div style={{ ...button(primary), width: 69, padding: 0 }}><span style={label(plex, 500, '#fff')}>Apply</span></div>
              <div style={{ ...button('#fff', '1px solid #76777a'), width: 66, padding: 0 }}><span style={label(plex, 500)}>Clear</span></div>
            </div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <div style={{ padding: 6 }}>{icon('arrow-back.svg')}</div>
              <div style={{ width: 48, height: 32, boxSizing: 'border-box', border: '1px solid #808080', borderRadius: 4, padding: '6px 12px' }}>
                <span style={label(roboto, 400, '#1a1a1a')}>1</span>
              </div>
              <span style={label(roboto, 400, '#4c4c4c')}>/ 2324</span>
              <div style={{ padding: 6 }}>{icon('arrow-forward.svg')}</div>
              <div style={{ width: 120, height: 32, boxSizing: 'border-box', border: '1px solid #808080', borderRadius: 4, padding: '6px 4px 6px 12px', display: 'flex', gap: 4, alignItems: 'center' }}>
                <span style={{ ...label(roboto, 500, '#4c4c4c'), flex: 1, textAlign: 'right' }}>10/Page</span>
                {icon('expand-more.svg')}
              </div>
            </div>
            <div style={{ padding: 6 }}>{icon('table-chart.svg')}</div>
          </div>

          {/* Table */}
          <div style={{ position: 'relative', marginTop: 16, width: 1808, height: 396, overflow: 'hidden' }}>
            <Header style={show(header.o, header.y)} />
            {ROWS.map((r, i) => (
              <Row key={i} r={r} style={show(rows[i].o, rows[i].y)} />
            ))}
            <div style={{ position: 'absolute', left: 0, top: 386, width: 120, height: 8, borderRadius: 8, background: 'rgba(0,0,0,0.38)', opacity: rows[rows.length - 1].o }} />
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 32, top: 676, width: 1856, textAlign: 'center', fontFamily: roboto, fontSize: 12, lineHeight: '18px', color: '#1a1a1a', opacity: footer }}>
        Copyright © 2022 Leading Information. All rights reserved.
      </div>
    </div>
  )
}
