import React from 'react'
import { AbsoluteFill, Img, staticFile } from 'remotion'

// FitBack case study, Problem section: two stills, each one app screen (iPhone screenshots,
// public/fitback/screen-*.jpg) on the page's frame gradient and grain.
// 1600 x 900 each, shown side by side like the OEC Compliance Overview pair.

export const W = 1600
export const H = 900

// The screen is shown large and cut off by the bottom edge, so only its upper part shows
// (like the ShopBack NMA research goal tiles): 608px wide, starting 96px from the top.
const SCREEN_W = 608
const SCREEN_H = Math.round((SCREEN_W * 2622) / 1206)
const TOP = 96

// The same grain as the page's .fitback-frame (fractal noise, overlay, 60%), drawn behind the screen.
// These images show at about 3/8 of their size on the page, so the noise tile is scaled up by 8/3
// (and its frequency down) to come out the same size as the frames' grain.
const TILE = 427
const NOISE = `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="${TILE}"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.3375" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="1.6 0 0 0 -0.3 1.6 0 0 0 -0.3 1.6 0 0 0 -0.3 0 0 0 0 1"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`
const GRAIN = { backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(NOISE)}")`, backgroundSize: `${TILE}px ${TILE}px`, mixBlendMode: 'overlay', opacity: 0.6 }

// The bare screen with rounded top corners and a soft shadow: no phone bezel or Dynamic Island.
export function FitbackScreen({ src }) {
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(61, 171, 120, 0.16), rgba(75, 189, 224, 0.16)), #fff', overflow: 'hidden' }}>
      <AbsoluteFill style={GRAIN} />
      <div style={{ position: 'absolute', left: (W - SCREEN_W) / 2, top: TOP, width: SCREEN_W, height: SCREEN_H, borderRadius: 40, overflow: 'hidden', background: '#fff', boxShadow: '0 18px 44px rgba(20, 70, 60, 0.12), 0 2px 6px rgba(20, 70, 60, 0.06)' }}>
        <Img src={staticFile(src)} style={{ width: SCREEN_W, height: SCREEN_H, display: 'block' }} />
      </div>
    </AbsoluteFill>
  )
}
