import React from 'react'
import { AbsoluteFill, Img, staticFile } from 'remotion'

// Backdrop for the OEC Typography case study frames, from Lana's background-3.png.
// The source has grain baked in, so it is blurred away here; the colour is used as is.
// Like the Compliance backdrop, the site adds the grain back on top as its own tile.
const LIGHTEN = 0 // the source is already light, used as is

export const TypoGradient = () => (
  <AbsoluteFill style={{ overflow: 'hidden', background: '#1F6FC6' }}>
    <Img
      src={staticFile('background-3.png')}
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
        filter: 'blur(36px)', transform: 'scale(1.15)',
      }}
    />
    <AbsoluteFill style={{ background: '#ffffff', opacity: LIGHTEN }} />
  </AbsoluteFill>
)
