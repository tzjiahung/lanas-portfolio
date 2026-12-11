import React from 'react'
import { createPortal } from 'react-dom'
import { trackClick } from './analytics.js'
import { HERO_STARS } from './heroStars.js'
import {
  ArrowOut, HeroSparkle, CaseStudy,
  WORKS, ARTICLES, articleStyles, CONTACT_LINKS, CHANGELOG_STAMP,
} from './Portfolio.jsx'

// New home page, built from Figma "home-page-v5" (node 263:6479).
// This is the home page. The previous home page (Portfolio.jsx) is kept at #/home-v1, unlinked.

const CONTENT_MAX = 1200
const MOBILE_BP = 760

// The home page shows the first four case studies (OEC Finance, ShopBack, OEC Typography and
// Cathay FitBack) in a two-column grid.
const HOME_WORKS = WORKS.slice(0, 4)

// The new page's resume link (the original home page keeps its own).
const RESUME_URL = 'https://drive.google.com/file/d/11qNajkcb8YeLHNBtIWcNRtafqfvkVFt8/view?usp=sharing'
const HOME_LINKS = CONTACT_LINKS.map((l) => (l.label === 'Resume' ? { ...l, href: RESUME_URL } : l))

// Article thumbnails, taken from each post's lead image on Medium (keyed by the post's ID at the end of its URL).
// Posts without an entry show a soft placeholder.
const ARTICLE_THUMBS = {
  '2668908b3cd1': 'article-thumbs/ux-research-agent.jpg',
  '0b4df664a15f': 'article-thumbs/qual-synthesis-ai.jpg',
  '915eab17fdcd': 'article-thumbs/hci-masters.jpg',
  'a44cf881261d': 'article-thumbs/sb-pay-onboarding.jpg',
  '526a9dd102d6': 'article-thumbs/segmenting-users.jpg',
  'f44e3a56a105': 'article-thumbs/xmrit-metrics.jpg',
  'bdc337310696': 'article-thumbs/postgresql-survey.jpg',
  '2d2bd6254637': 'article-thumbs/f-test.jpg',
  '05b51a3b3be7': 'article-thumbs/design-background.jpg',
  '35784812e25c': 'article-thumbs/metaverse-workshop.jpg',
  'a7d4b01277fe': 'article-thumbs/cathay-review-2.jpg',
  'c7d6bb9701a9': 'article-thumbs/cathay-review-1.jpg',
  'a59cea43a668': 'article-thumbs/acer-pm-intern.jpg',
}
const thumbFor = (url) => ARTICLE_THUMBS[url.split('-').pop()]

const thumbStyle = {
  width: 120, aspectRatio: '3 / 2', flexShrink: 0, borderRadius: 6, overflow: 'hidden',
  border: '1px solid rgba(32,44,60,0.08)',
  background: 'linear-gradient(135deg, #eff6fc, #deecf9)',
}

function ArticleThumb({ url }) {
  const src = thumbFor(url)
  return (
    <div style={thumbStyle} aria-hidden="true">
      {src && <img src={src} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
    </div>
  )
}

// Frosted blur behind the glass switcher and panel
const GLASS_BLUR = 'blur(8px) saturate(130%)'

const s = {
  page: {
    position: 'relative', minHeight: '100vh', overflowX: 'hidden',
    fontFamily: "'Lato', ui-sans-serif, system-ui, -apple-system, sans-serif",
    // The hero background image (959px tall) fades to white at its bottom edge, so the page is white
    // from there down. Stops are in px so the seam lines up at any page height (phones are much taller).
    background: 'linear-gradient(180deg, #eff6fc 0px, #ffffff 959px, #fffffe 100%)',
  },
  heroBg: {
    position: 'absolute', top: 0, left: 0, width: '100%', height: 959,
    display: 'block', pointerEvents: 'none', userSelect: 'none',
  },
  heroStars: { position: 'absolute', top: 0, left: 0, width: '100%', height: 959, pointerEvents: 'none' },
  sparkleLayer: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0, pointerEvents: 'none' },
  content: { position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' },
  topBar: {
    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '20px 24px 8px', // Header padding from Figma node 416:5809
  },
  name: { fontSize: 20, lineHeight: '25.6px', fontWeight: 700, letterSpacing: '0em', color: '#004578' },
  links: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 16, letterSpacing: '0em' },
  link: {
    color: 'rgba(32,44,60,0.7)', textDecoration: 'none', padding: '4px 8px', borderRadius: 6,
    transition: 'background 0.15s, color 0.15s',
  },
  dot: { color: 'rgba(32,44,60,0.3)' },
  main: { width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36, padding: '0 8px' },
  // Nav to intro: 8 (top bar) + 60 here. Intro to tabs: 36 (main gap).
  hero: { width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '60px 0 0' },
  intro: { margin: 0, maxWidth: 1576, fontFamily: "'Libertinus Sans', 'Lato', ui-sans-serif, system-ui, sans-serif", fontSize: 24, lineHeight: '36px', fontWeight: 400, letterSpacing: '0em', color: '#004578', textAlign: 'center', textWrap: 'pretty' },
  // Centred pill switcher above a see-through panel (Figma node 453:2457)
  // 40px under the switcher matches how the 36px gap above it looks: the intro's 36px line height
  // adds about 6px of empty space under its last line.
  folder: { width: '100%', maxWidth: CONTENT_MAX, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40 },
  // Switcher padding and colours from Figma node 453:2450. The glass look (frosted fill, lit rim,
  // thin side edges, soft lift) follows the iOS tab bar in Figma node 458:3088.
  tabs: {
    position: 'relative', display: 'flex', gap: 4, padding: 6, borderRadius: 999,
    background: 'linear-gradient(180deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.36) 100%)',
    backdropFilter: GLASS_BLUR, WebkitBackdropFilter: GLASS_BLUR,
    boxShadow: [
      'inset 0 1px 0.5px rgba(255,255,255,0.5)',      // light catching the top edge
      'inset 0 -1px 0.5px rgba(255,255,255,0.2)',    // softer bounce on the bottom edge
      '1.25px 0 0 -0.75px rgba(0,69,120,0.08)',     // thin rims on the left and right ends
      '-1.25px 0 0 -0.75px rgba(0,69,120,0.08)',
      '0 0 0 0.5px rgba(0,69,120,0.06)',            // hairline outline
      '0 6px 12px rgba(0,69,120,0.03)',             // lift
    ].join(', '),
  },
  // Bright ring that fades around the edge, brightest top left and bottom right, like light through glass
  // Shared by the switcher and the panel below it.
  glassSheen: {
    position: 'absolute', inset: 0, borderRadius: 'inherit', padding: 1, pointerEvents: 'none',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.05) 35%, rgba(255,255,255,0.05) 65%, rgba(255,255,255,0.3) 100%)',
    WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor',
    mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
  },
  // The selected pill slides between tabs with a slight overshoot, so it settles like a drop of liquid
  tabsThumb: {
    position: 'absolute', top: 6, bottom: 6, left: 0, borderRadius: 999, pointerEvents: 'none',
    background: 'linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.9) 100%)',
    boxShadow: 'inset 0 -1px 1px rgba(0,69,120,0.03), 0 1px 4px rgba(0,69,120,0.06), 0 0 0 0.5px rgba(0,69,120,0.04)',
    transition: 'transform 0.5s cubic-bezier(0.3, 1.1, 0.5, 1), width 0.5s cubic-bezier(0.3, 1.1, 0.5, 1)',
  },
  tab: {
    position: 'relative', zIndex: 1,
    padding: '10px 24px', margin: 0, border: 'none', borderRadius: 24, cursor: 'pointer', background: 'transparent',
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Lato', sans-serif", fontSize: 16, lineHeight: '16px', fontWeight: 600,
    transition: 'color 0.2s',
  },
  panel: {
    position: 'relative', alignSelf: 'stretch',
    // More solid white at the top, where the blue page background is strongest, fading toward the bottom
    background: 'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.4) 100%)',
    backdropFilter: GLASS_BLUR, WebkitBackdropFilter: GLASS_BLUR,
    border: '1px solid rgba(32,44,60,0.08)', borderTop: 'none', borderRadius: 8,
    // Same glass edges as the switcher: lit top, soft bottom, faint side rims, then the lift
    boxShadow: [
      'inset 0 1px 0.5px rgba(255,255,255,0.5)',
      'inset 0 -1px 0.5px rgba(255,255,255,0.2)',
      '1.25px 0 0 -0.75px rgba(0,69,120,0.08)',
      '-1.25px 0 0 -0.75px rgba(0,69,120,0.08)',
      '0 12px 36px rgba(0,69,120,0.08)',
    ].join(', '),
    padding: 16,
  },
  // Copy of the switcher pinned to the top of the window. It slides down once the real one has scrolled out of view.
  floatingTabs: {
    position: 'fixed', top: 12, left: '50%', zIndex: 10,
    transition: 'opacity 0.25s ease, transform 0.35s cubic-bezier(0.3, 1.1, 0.5, 1)',
  },
  workGrid: { display: 'grid', gap: 24 },
  footer: { width: '100%', display: 'flex', justifyContent: 'center', padding: '24px' },
  changelog: { display: 'flex', alignItems: 'center', gap: 10 },
  changelogLabel: { fontSize: 10, fontWeight: 600, letterSpacing: '0em', color: 'rgba(32,44,60,0.45)' },
  changelogStamp: { fontSize: 12, letterSpacing: '0em', color: 'rgba(32,44,60,0.7)' },
}

function useIsMobile() {
  const [w, setW] = React.useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440))
  React.useEffect(() => {
    const onResize = () => setW(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return w < MOBILE_BP
}

function ContactLinks({ isMobile }) {
  return (
    <nav aria-label="Contact" style={{ ...s.links, flexWrap: isMobile ? 'wrap' : 'nowrap', justifyContent: isMobile ? 'flex-start' : 'flex-end' }}>
      {HOME_LINKS.map((l, i) => (
        <React.Fragment key={l.label}>
          {i > 0 && <span aria-hidden="true" style={s.dot}>·</span>}
          <a
            href={l.href}
            target={l.href.startsWith('mailto:') ? undefined : '_top'}
            style={s.link}
            onClick={() => trackClick(l.label, 'home_header')}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(0,120,212,0.10)'; e.currentTarget.style.color = 'rgba(32,44,60,0.95)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(32,44,60,0.7)' }}
          >
            {l.label}
          </a>
        </React.Fragment>
      ))}
    </nav>
  )
}

// Sparkles scattered over the background of the first fold only. They scroll away with the page.
// Positions are percentages of the first screen's height and width, kept mostly toward the edges so they sit behind empty space.
const BG_SPARKLES = [
  { size: 18, top: 'calc(14% + 44px)', left: 'calc(6% - 20px)', delay: 0 },  // the one left of the summary: 18px, centred where the old 42px one was after its 32px nudge
  { size: 26, top: '34%', left: '13%', delay: 1.2 },
  { size: 34, top: '9%',  left: '88%', delay: 0.6 },
  { size: 22, top: '42%', left: '93%', delay: 1.8 },
  { size: 26, top: '62%', left: '3%',  delay: 0.9 },
  { size: 22, top: '88%', left: '9%',  delay: 1.5 },
]

// The background artwork's white fade (20% to 100% of its 959px height) used to sit on top of these
// stars, so stars lower down are dimmed by the same amount.
const starFade = (y) => 1 - Math.min(Math.max((y / 959 - 0.2) / 0.8, 0), 1)

function HeroStars() {
  return (
    <div aria-hidden="true" style={s.heroStars}>
      {HERO_STARS.map(({ d, fill, opacity, box: [x, y, w, h] }, i) => (
        <svg
          key={i} width={w} height={h} viewBox={`${x} ${y} ${w} ${h}`}
          style={{ position: 'absolute', left: `calc(${((x + w / 2) / 1920) * 100}% - ${w / 2}px)`, top: y, opacity: opacity * starFade(y + h / 2) }}
        >
          <path d={d} fill={fill} />
        </svg>
      ))}
    </div>
  )
}

// The hero's top-left star, moved from below the name to just after "Hung". It sits in the
// name's line so it stays beside it at any screen width.
function NameStar() {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="50.251 35.865 20.99 20.99" style={{ display: 'inline-block', marginLeft: 6, verticalAlign: '-2px', position: 'relative', top: 24, opacity: 0.747 }}>
      <path d="M60.7462 35.8655C63.6849 43.422 63.6849 43.422 71.2414 46.3606C63.6849 49.2993 63.6849 49.2993 60.7462 56.8558C57.8076 49.2993 57.8076 49.2993 50.2511 46.3606C57.8076 43.422 57.8076 43.422 60.7462 35.8655Z" fill="#71AFE5" />
    </svg>
  )
}

function BackgroundSparkles() {
  return (
    <div aria-hidden="true" style={s.sparkleLayer}>
      {BG_SPARKLES.map((p, i) => <HeroSparkle key={i} {...p} color="#71afe5" glow="rgba(113, 175, 229, 0.55)" />)}
    </div>
  )
}

function Hero() {
  return (
    <section style={s.hero}>
      <p style={s.intro}>
        Product designer with 3+ years of experience designing and researching <b>AI, E-commerce, B2B</b>, and <b>Fintech</b> products.
        {/* Sparkle just past the end of the first line; a zero-size anchor so it follows the text without moving it */}
        <span aria-hidden="true" style={{ position: 'relative', display: 'inline-block', width: 0, height: 0 }}>
          <HeroSparkle size={18} left={66} top={24} delay={0.9} color="#71afe5" glow="rgba(113, 175, 229, 0.55)" />
        </span>
        <br />
        Products served 9+ million monthly users across the US, EU, and APAC.
        {/* The study line sits a little apart from the two work lines */}
        <span style={{ display: 'block', marginTop: 12 }}>Currently pursuing a master's in Human Centered Design &amp; Engineering @ UW in Seattle.</span>
      </p>
    </section>
  )
}

const HOME_TABS = [
  { id: 'work', label: 'Work' },
  { id: 'article', label: 'Blog' },   // id stays 'article' so GA keeps reporting the tab as article_tab
  { id: 'about', label: 'About' },
]

// Glass segment control. One white pill sits under the selected tab and slides to the next one.
// `floating` is the copy pinned to the top of the window: it skips the ids so they stay unique on the page.
function GlassTabs({ value, onSelect, floating = false }) {
  const btns = React.useRef({})
  const [thumb, setThumb] = React.useState(null)

  React.useLayoutEffect(() => {
    function measure() {
      const el = btns.current[value]
      if (!el) return
      // Exact (fractional) sizes: offsetLeft/offsetWidth round to whole pixels, which left the pill up to
      // half a pixel off the switcher's 6px inset.
      const tab = el.getBoundingClientRect()
      const bar = el.parentElement.getBoundingClientRect()
      setThumb({ x: tab.left - bar.left, w: tab.width })
    }
    measure()
    // Tab widths change once the web fonts load, and on resize
    document.fonts?.ready.then(measure)
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [value])

  return (
    <div role="tablist" aria-label={floating ? 'Work and blog (pinned)' : 'Work and blog'} style={s.tabs}>
      {thumb && <span aria-hidden="true" style={{ ...s.tabsThumb, width: thumb.w, transform: `translateX(${thumb.x}px)` }} />}
      {HOME_TABS.map(({ id, label }) => {
        const active = id === value
        return (
          <button
            key={id} ref={(el) => { btns.current[id] = el }}
            type="button" role="tab" id={floating ? undefined : `home-v2-tab-${id}`} aria-selected={active} aria-controls={floating ? undefined : `home-v2-panel-${id}`}
            onClick={() => onSelect(id)}
            style={{ ...s.tab, color: active ? '#004578' : 'rgba(0,69,120,0.8)' }}
          >
            {label}
          </button>
        )
      })}
      <span aria-hidden="true" style={s.glassSheen} />
    </div>
  )
}

// Article label (Research, Design or Other), a smaller take on the tags on the work cards.
// Design uses the OEC card's blue; the others stay lilac.
const articleTag = { display: 'inline-block', marginRight: 8, padding: '1px 8px', borderRadius: 4, background: 'rgba(0,120,212,0.12)', color: '#0078d4', fontSize: 11, fontWeight: 600, lineHeight: 1.5 }
const ARTICLE_TAG_COLORS = { Design: { background: 'rgba(61,111,216,0.12)', color: '#3d6fd8' } }

function ArticleList() {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {ARTICLES.map((a, i) => (
        <li key={a.url}>
          <a
            href={a.url}
            target="_top"
            style={articleStyles.link}
            onClick={() => trackClick(a.title, 'home_articles', { link_url: a.url })}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(0,120,212,0.06)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
            }}
          >
            <span style={{ ...articleStyles.num, fontFamily: 'inherit', color: 'rgba(0,69,120,0.55)' }}>{String(i + 1).padStart(2, '0')}</span>
            <ArticleThumb url={a.url} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0, flex: 1 }}>
              <span style={{ ...articleStyles.title, fontSize: 16, fontWeight: 600, color: '#1d1d1d' }}>{a.title}<span data-arr style={{ ...articleStyles.arrow, color: '#1d1d1d', display: 'inline-block', marginLeft: 4, verticalAlign: '-3px' }}><ArrowOut size={16} /></span></span>
              <span style={{ ...articleStyles.meta, fontSize: 14, color: 'rgba(0,0,0,0.5)' }}>
                {a.tag && <span style={{ ...articleTag, ...ARTICLE_TAG_COLORS[a.tag] }}>{a.tag}</span>}
                {a.date}
                {a.readMin != null && (
                  <React.Fragment>
                    <span style={{ ...articleStyles.metaDot, color: 'inherit' }}>·</span>
                    {a.readMin} min read
                  </React.Fragment>
                )}
              </span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  )
}

// About tab, built from Figma "Tab Panel" (node 516:220): the portrait, then groups of photo pairs split by "· · ·".
// Each row holds two items mirrored around the centre: [title  photo] [photo  title].
// Photos were exported from Figma, cropped square and colour-graded to one cool, soft look (the sticky-note
// "Love from…" items are live sticky-note boards instead, see BOARDS).
const ABOUT_DIR = 'home-v2/about/'
// Each group opens with a divider: "· · ·", its label, "· · ·" (Figma nodes 523:358, 523:369, 523:380, 551:466).
const ABOUT_GROUPS = [
  {
    label: 'Lana Loves Participating in Design Communities',
    items: [
      { src: 'amazon-conflux.jpg', title: 'Design Challenges', meta: '2026 @ Amazon Conflux' },
      { src: 'expedia-ux-conference.jpg', title: 'UX Conferences', meta: '2026 @ Expedia Group Campus' },
      { src: 'claude-hackathon.jpg', title: 'AI Hackathons', meta: '2026 @ Claude Seattle Community' },
      { src: 'luma-events.jpg', title: 'Design Events', meta: '2026 @ Seattle Frontier Creatives' },
    ],
  },
  {
    label: 'Lana Loves Designing and Researching',
    items: [
      { src: 'shopback-membership.jpg', title: 'E-Commerce Products', meta: '2026 @ ShopBack' },
      { src: 'shopback-ai-research.jpg', title: 'AI Research Agents', meta: '2024 - 2026 @ ShopBack' },
      { src: 'oec-group.jpg', title: 'Logistic B2B Products', meta: '2023 - 2024 @ OEC Group' },
      { src: 'cathay.jpg', title: 'Financial Products', meta: '2022 @ Cathay Financial Holdings' },
    ],
  },
  {
    label: <>Lana Gets Energy from Her Colleagues’ Notes <em>*Cries*</em></>,
    items: [
      { board: 'pms', title: 'Love from PMs', meta: '@ ShopBack' },
      { board: 'designersShopBack', title: 'Love from Designers', meta: '@ ShopBack' },
      { board: 'researchers', title: 'Love from Researchers', meta: '@ ShopBack' },
      { board: 'designersOec', title: 'Love from Designers', meta: '@ OEC Group' },
    ],
  },
  {
    label: 'When Lana\'s Away from the Screen',
    items: [
      { src: 'milan.jpg', title: 'Travel', meta: '2023 @ Milan, Italy' },
      { src: 'scuba-diving.jpg', title: 'Scuba Diving', meta: '2023 @ Canary Islands, Spain' },
      { src: 'lego.jpg', title: 'Lego', meta: '2025 @ Austin, Texas' },
      { src: 'volleyball.jpg', title: 'Volleyball', meta: '2025 @ Taipei, Taiwan' },
    ],
  },
]

// One colour treatment for every photo on the About page (bright, natural, refined). Change it here to adjust
// them all. The sticky-note boards don't use it.
const ABOUT_PHOTO_FILTER = 'brightness(1.10) contrast(0.98) saturate(0.98)'

// Fine grain laid over the sticky-note backdrop (see NotesBackdrop).
const NOTES_GRAIN = 'url("data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" '
  + 'baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="1.6 0 0 0 -0.3 1.6 0 0 0 -0.3 1.6 0 0 0 -0.3 0 0 0 0 1"/></filter>'
  + '<rect width="100%" height="100%" filter="url(#n)"/></svg>',
) + '")'

const about = {
  // paddingTop + the tab panel's own 16px padding = 32px above the portrait; paddingInline mirrors it on the sides.
  panel: { display: 'flex', flexDirection: 'column', gap: 28, paddingTop: 16, paddingInline: 16, paddingBottom: 12 },
  portrait: { alignSelf: 'center', width: 214, maxWidth: '100%', aspectRatio: '1 / 1', borderRadius: 4, objectFit: 'cover', display: 'block', filter: ABOUT_PHOTO_FILTER },
  divider: { margin: 0, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14, lineHeight: 'normal', color: articleStyles.meta.color, textAlign: 'center' },
  group: { display: 'flex', flexDirection: 'column', gap: 24 },
  // Two items per row, 24px apart; on narrower screens the second item wraps under the first.
  row: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 24 },
  item: { margin: 0, display: 'flex', gap: 10, alignItems: 'flex-start' },
  img: { width: 214, aspectRatio: '1 / 1', borderRadius: 4, objectFit: 'cover', display: 'block', flexShrink: 0, filter: ABOUT_PHOTO_FILTER },
  text: { width: 200, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 4, paddingBlock: 12 },
  title: { ...articleStyles.title, margin: 0, fontSize: 16, fontWeight: 600, lineHeight: 'normal' },
  meta: { margin: 0, fontSize: 14, lineHeight: 'normal', color: articleStyles.meta.color },
  // Sticky notes and their boards
  backdrop: {
    position: 'relative', isolation: 'isolate', overflow: 'hidden', borderRadius: 4,
    background: '#e7f1fb',
  },
  grain: { position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none', backgroundImage: NOTES_GRAIN, backgroundSize: '160px 160px', mixBlendMode: 'overlay', opacity: 0.6 },
  tileButton: { display: 'block', flexShrink: 0, padding: 0, border: 'none', borderRadius: 4, background: 'none', cursor: 'zoom-in', transition: 'transform 0.2s ease' },
  sticky: {
    boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    textAlign: 'left', color: '#1e1e1e', fontFamily: s.page.fontFamily,
    boxShadow: '0 2px 4px rgba(0,0,0,0.08), 0 8px 20px rgba(0,0,0,0.12)',
  },
  stickyText: { margin: 0, whiteSpace: 'pre-line', lineHeight: 1.45, fontWeight: 500 },
  stickyAuthor: { display: 'flex', flexDirection: 'column', gap: '0.25em', color: 'rgba(0,0,0,0.5)', lineHeight: 1.3 },
  lightbox: {
    position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'rgba(0, 30, 60, 0.45)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', cursor: 'zoom-out',
  },
  lightboxBoard: { borderRadius: 8, cursor: 'default', boxShadow: '0 24px 60px rgba(0, 30, 60, 0.3)' },
  lightboxColumn: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, padding: 24,
    width: 'min(90vw, 420px)', boxSizing: 'border-box', maxHeight: '85vh', overflowY: 'auto',
  },
  lightboxClose: {
    position: 'fixed', top: 16, right: 16, width: 40, height: 40, borderRadius: 20, border: 'none', cursor: 'pointer',
    background: 'rgba(255,255,255,0.9)', color: '#004578', fontSize: 24, lineHeight: '40px', padding: 0,
  },
  // Phones: one item per line, photo on the left and its text beside it.
  mobileGroup: { display: 'flex', flexDirection: 'column', gap: 16 },
  mobileImg: { width: 128, aspectRatio: '1 / 1', borderRadius: 4, objectFit: 'cover', display: 'block', flexShrink: 0, filter: ABOUT_PHOTO_FILTER },
  mobileText: { minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4, paddingBlock: 8 },
}

// "Love from…" boards: the sticky notes from FigJam "lanas-port-jam", page "testimonials" (node 10:65).
// Each board keeps the notes' sizes (at 8px text) and places (x, y from the board's top-left) as on FigJam.
const NOTE_COLORS = { yellow: '#ffe299', red: '#ffafa3', blue: '#a8daff', teal: '#b3f4ef', violet: '#d3bdff' }
const BOARDS = {
  pms: {
    w: 129, h: 279, notes: [
      { author: 'Hai Line Hua', role: 'Technical Product Manager @ ShopBack', color: 'red', w: 128, h: 130, x: 0, y: 0,
        text: 'Hi Lana!\nI will miss your soft spoken voice yet full of wisdom and insights. Thanks for supporting the projects we’ve worked on and loved those time together!' },
      { author: 'Charles Lu', role: 'Product Manager @ ShopBack', color: 'blue', w: 128, h: 128, x: 1, y: 151,
        text: 'Thanks for always bringing the user perspective to the table, Lana — it’s been such a pleasure working with you!' },
    ],
  },
  designersShopBack: {
    w: 400, h: 358, notes: [
      { author: 'Zhenzhen Liu', role: 'Product Designer @ ShopBack', color: 'teal', w: 222, h: 130, x: 96, y: 0,
        text: 'Hi Lana😄\nIt was great meeting you at ShopBack!\n\nI loved how you presented your ideas, your talk was interactive, smooth, and engaging. You\'re not just a builder, you\'re also a good seller, I\'m confident you\'ll do great in the coming new chapter ❤️' },
      { author: 'Angelica Dilidili', role: 'Product Designer @ ShopBack', color: 'violet', w: 222, h: 214, x: 0, y: 144,
        text: 'Hello Lana!!!\n\nIt’s always a joy working with you. I’ve loved every time we worked together!\n\nYou’re amazing at what you do from your craft to your persistence. Thank you for making UTs bearable, especially the synthesis (pre-AI era). You always bring such a unique perspective and you’re never afraid to challenge anything.\n\nThank you for bringing such a fun and lively environment to the team. I’m gonna really miss working with you and all of our debrief sessions.' },
      { author: 'Becher Ku', role: 'Product Design Manager @ ShopBack', color: 'red', w: 128, h: 128, x: 240, y: 144,
        text: 'nosy and busy body great as a researcher' },
      { author: 'Becher Ku', role: 'Product Design Manager @ ShopBack', color: 'red', w: 128, h: 142, x: 272, y: 199,
        text: 'So glad our paths crossed, and we\'re all going to miss that energy you bring. It\'s been incredible watching you grow from a researcher into a builder. Can\'t wait to hear all about life on the other side of the globe!' },
    ],
  },
  researchers: {
    w: 255, h: 306, notes: [
      { author: 'Iju Hsu', role: 'UX Research Manager & PM @ ShopBack', color: 'yellow', w: 255, h: 147, x: 0, y: 0,
        text: 'Having you on our research team was one of the best decisions I made at ShopBack. Seeing how much you’ve grown makes me so proud, and I’m thrilled for you as you pursue your dream.\n\nby MUMMY (note: Iju’s my manager - one of the best managers on the earth!! 🤭)' },
      { author: 'Gemma Chrisia', role: 'UX Researcher @ ShopBack', color: 'blue', w: 222, h: 142, x: 17, y: 164,
        text: 'Hey Lana, my buddy since day one!\n\nI loved being explained things by you, because it\'s always so clear and structured~ I learned so much from you. Your way of working, the way you take initiative, the craft you put into everything you do. It\'s been amazing watching you grow into an AI expert over this past year🤖' },
    ],
  },
  designersOec: {
    w: 222, h: 201, notes: [
      { author: 'Yu-Hsuan Sung', role: 'Product Designer @ OEC Group', color: 'red', w: 222, h: 201, x: 0, y: 0,
        text: 'Lana is a highly thorough and hardworking designer. I\'ve seen how quickly she\'s grown during this year. When there was an urgent and complicated project, she dealed with it with strong logic and organization. In result, she handled all the problem successfully with a outstanding design.\n\nAs for personality, she’s a very outgoing and easy going girl who always has smile on her face. Therefore, I highly recommend Lana for her excellent design skills and ability to collaborate.' },
    ],
  },
}

// Backdrop behind the sticky notes: the home page's light background blue (#e7f1fb, the middle of its
// #eff6fc → #deecf9 gradient) with fine grain over it.
function NotesBackdrop({ style, children, ...rest }) {
  return (
    <div style={{ ...about.backdrop, ...style }} {...rest}>
      <div style={about.grain} aria-hidden="true" />
      {children}
    </div>
  )
}

// One sticky note drawn at `scale` times its board size. Padding, text and author sizes all follow the scale.
function Sticky({ note, scale, style }) {
  return (
    <div
      style={{
        ...about.sticky, ...style,
        width: note.w * scale, minHeight: note.h * scale, padding: 12 * scale, gap: 12 * scale,
        background: NOTE_COLORS[note.color], fontSize: 8 * scale,
      }}
    >
      <p style={about.stickyText}>{note.text}</p>
      <span style={{ ...about.stickyAuthor, fontSize: 6.5 * scale }}>
        <span style={{ fontWeight: 600, color: 'rgba(0,0,0,0.65)' }}>{note.author}</span>
        <span>{note.role}</span>
      </span>
    </div>
  )
}

// A board's notes in their FigJam places, `scale` times their board size, with BOARD_PAD around them.
const BOARD_PAD = 28
function BoardStage({ board, scale }) {
  return (
    <div style={{ position: 'relative', width: (board.w + BOARD_PAD * 2) * scale, height: (board.h + BOARD_PAD * 2) * scale }}>
      {board.notes.map((n, i) => (
        <Sticky key={i} note={n} scale={scale} style={{ position: 'absolute', left: (n.x + BOARD_PAD) * scale, top: (n.y + BOARD_PAD) * scale }} />
      ))}
    </div>
  )
}

// The square tile in the About list: the whole board shrunk to fit. Clicking it opens the board at reading size.
function BoardTile({ boardKey, title, size }) {
  const board = BOARDS[boardKey]
  const [open, setOpen] = React.useState(false)
  const scale = Math.min(size / (board.w + BOARD_PAD * 2), size / (board.h + BOARD_PAD * 2))
  return (
    <>
      <button
        type="button"
        aria-label={`Read the notes: ${title}`}
        onClick={() => { setOpen(true); trackClick(title, 'home_about_notes') }}
        style={{ ...about.tileButton, width: size, height: size }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.015)' }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = '' }}
      >
        <NotesBackdrop style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BoardStage board={board} scale={scale} />
        </NotesBackdrop>
      </button>
      {open && <BoardLightbox board={board} title={title} onClose={() => setOpen(false)} />}
    </>
  )
}

// Full-screen view of one board, in a square. Desktop keeps the FigJam layout, as large as fits (up to 2.4x, about 19px text);
// phones list the notes one under another at 1.5x (12px text) so they stay readable.
function BoardLightbox({ board, title, onClose }) {
  const [vw, setVw] = React.useState(window.innerWidth)
  const [vh, setVh] = React.useState(window.innerHeight)
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    const onResize = () => { setVw(window.innerWidth); setVh(window.innerHeight) }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [onClose])
  // Square, like the tiles: the board's longer side plus padding, with the notes centred in it.
  const side = Math.max(board.w, board.h) + BOARD_PAD * 2
  const fit = Math.min(2.4, (vw * 0.9) / side, (vh * 0.85) / side)
  const stacked = fit < 1.4
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title} style={about.lightbox} onClick={onClose}>
      <NotesBackdrop
        style={{
          ...about.lightboxBoard,
          ...(stacked ? about.lightboxColumn : { width: side * fit, height: side * fit, display: 'flex', alignItems: 'center', justifyContent: 'center' }),
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {stacked
          ? board.notes.map((n, i) => <Sticky key={i} note={n} scale={1.5} style={{ position: 'relative' }} />)
          : <BoardStage board={board} scale={fit} />}
      </NotesBackdrop>
      <button type="button" aria-label="Close" onClick={onClose} style={about.lightboxClose}>×</button>
    </div>,
    document.body,
  )
}

// `side` is where the text sits: 'left' items are right-aligned against their photo, 'right' items left-aligned.
function AboutItem({ src, board, title, meta, side, isMobile }) {
  const img = board
    ? <BoardTile boardKey={board} title={`${title} ${meta}`} size={isMobile ? 128 : 214} />
    : <img src={ABOUT_DIR + src} alt={title} loading="lazy" style={isMobile ? about.mobileImg : about.img} />
  // Desktop keeps each line whole, as in Figma: long titles run past the 200px column, away from the photo.
  const nowrap = isMobile ? null : { whiteSpace: 'nowrap', textWrap: 'nowrap' }
  const text = (
    <figcaption style={isMobile ? about.mobileText : { ...about.text, alignItems: side === 'left' ? 'flex-end' : 'flex-start', textAlign: side }}>
      <p style={{ ...about.title, color: 'rgba(58,46,58,0.6)', ...nowrap }}>{title}</p>
      <p style={{ ...about.meta, ...nowrap }}>{meta}</p>
    </figcaption>
  )
  return <figure style={about.item}>{side === 'left' && !isMobile ? <>{text}{img}</> : <>{img}{text}</>}</figure>
}

function AboutPanel({ isMobile }) {
  return (
    <div style={about.panel}>
      <img src={ABOUT_DIR + 'portrait.jpg'} alt="Lana Hung" style={about.portrait} />
      {ABOUT_GROUPS.map(({ label, items }, g) => (
        <React.Fragment key={g}>
          <div style={about.divider}>
            <span aria-hidden="true">· · ·</span>
            <h3 style={{ ...about.title, color: '#1d1d1d' }}>{label}</h3>
            <span aria-hidden="true">· · ·</span>
          </div>
          {isMobile ? (
            <div style={about.mobileGroup}>{items.map((it) => <AboutItem key={it.src || it.board} {...it} isMobile />)}</div>
          ) : (
            <div style={about.group}>
              {[items.slice(0, 2), items.slice(2, 4)].map((pair, r) => (
                <div key={r} style={about.row}>
                  <AboutItem {...pair[0]} side="left" />
                  <AboutItem {...pair[1]} side="right" />
                </div>
              ))}
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

export default function HomeV2() {
  const isMobile = useIsMobile()
  const [tab, setTab] = React.useState('work')
  const tabsRef = React.useRef(null)
  const [pinned, setPinned] = React.useState(false)

  // Show the pinned switcher only while the real one is scrolled up past the top of the window.
  React.useEffect(() => {
    const el = tabsRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setPinned(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // The site-wide page colour (index.css) is pink, and it shows when the page is pulled past its top
  // edge. Match it to the top of the blue page while the home page is open.
  React.useEffect(() => {
    const html = document.documentElement
    const prev = [html.style.background, document.body.style.background]
    html.style.background = document.body.style.background = '#eff6fc'
    return () => { [html.style.background, document.body.style.background] = prev }
  }, [])

  function selectTab(next) {
    if (next === tab) return
    trackClick(`${next}_tab`, 'home_tabs')
    setTab(next)
  }

  // From the pinned switcher, also scroll back to the top of the page.
  function selectPinnedTab(next) {
    selectTab(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div style={s.page}>
      <img src="home-v2/hero-bg-blue.svg" alt="" aria-hidden="true" style={s.heroBg} />
      <HeroStars />
      <BackgroundSparkles />
      <div
        aria-hidden={!pinned}
        inert={pinned ? undefined : ''}
        style={{ ...s.floatingTabs, opacity: pinned ? 1 : 0, transform: `translate(-50%, ${pinned ? 0 : -24}px)`, pointerEvents: pinned ? 'auto' : 'none' }}
      >
        <GlassTabs value={tab} onSelect={selectPinnedTab} floating />
      </div>
      <div style={s.content}>
        <header style={{ ...s.topBar, flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center', gap: isMobile ? 8 : 0 }}>
          {/* The name takes you back to the Work tab, like a home link */}
          <button
            type="button"
            style={{ ...s.name, background: 'none', border: 'none', padding: 0, margin: 0, fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left' }}
            onClick={() => { trackClick('home_logo', 'home_header'); if (tab !== 'work') setTab('work') }}
          >
            Lana Hung<NameStar />
          </button>
          <ContactLinks isMobile={isMobile} />
        </header>

        <main style={s.main}>
          <Hero />

          <div style={s.folder}>
            <div ref={tabsRef}><GlassTabs value={tab} onSelect={selectTab} /></div>
            <section role="tabpanel" id={`home-v2-panel-${tab}`} aria-labelledby={`home-v2-tab-${tab}`} style={s.panel}>
              <span aria-hidden="true" style={s.glassSheen} />
              {tab === 'work' ? (
                <div style={{ ...s.workGrid, gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr' }}>
                  {HOME_WORKS.map((w) => <CaseStudy key={w.id} {...w} aspectRatio="760 / 487" hoverZoom={false} titleSize={16} titleColor="#1d1d1d" />)}
                </div>
              ) : tab === 'article' ? (
                <ArticleList />
              ) : (
                <AboutPanel isMobile={isMobile} />
              )}
            </section>
          </div>
        </main>

        <footer style={s.footer}>
          <div style={s.changelog}>
            <span style={s.changelogLabel}>CHANGELOG</span>
            <span style={s.changelogStamp}>{CHANGELOG_STAMP}</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
