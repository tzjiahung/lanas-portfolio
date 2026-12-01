import React from 'react'
import { AbsoluteFill, staticFile } from 'remotion'
import { loadFont } from '@remotion/google-fonts/Lato'
import land from './shanghai-land.json'

// Still for the OEC Compliance Impact section: the office map's look (white land on grainy blue),
// zoomed on East Asia with only the Shanghai office marked, since the module shipped there.
// Land path comes from scripts/landpath.mjs (Natural Earth 50m, Mercator, 1600 x 1000).
const { fontFamily } = loadFont('normal', { weights: ['900'], subsets: ['latin'] })
const [SX, SY] = land.shanghai

export const ShanghaiMap = () => (
  <AbsoluteFill style={{
    overflow: 'hidden',
    background: 'radial-gradient(ellipse 70% 60% at 40% 45%, #e6effd 0%, rgba(230,239,253,0) 70%), linear-gradient(120deg, #c9dcfa 0%, #a9c6f6 55%, #86aef2 100%)',
  }}>
    <svg width="1600" height="1000" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <filter id="lift" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#4f7fd6" floodOpacity="0.35" />
        </filter>
      </defs>
      <path d={land.d} fill="#f7faff" filter="url(#lift)" />
      <circle cx={SX} cy={SY} r="44" fill="none" stroke="#2848b0" strokeWidth="2.5" opacity="0.2" />
      <circle cx={SX} cy={SY} r="28" fill="none" stroke="#2848b0" strokeWidth="3" opacity="0.4" />
      <circle cx={SX} cy={SY} r="13" fill="#2148c6" stroke="#fff" strokeWidth="3" />
    </svg>
    <div style={{
      position: 'absolute', left: SX + 30, top: SY, transform: 'translateY(-52%)',
      fontFamily, fontWeight: 900, fontSize: 46, color: '#16285e', letterSpacing: '-0.01em',
    }}>Shanghai</div>
    {/* Same grain tile as the site's blue frames, added on top */}
    <AbsoluteFill style={{ background: `url(${staticFile('demo-grain.png')}) 0 0 / 128px 128px repeat`, mixBlendMode: 'plus-lighter', opacity: 0.5 }} />
  </AbsoluteFill>
)
