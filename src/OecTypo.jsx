import React, { useEffect } from 'react'
import './ShopBackNMA.css'
import { useScrollSpy, RailNav, TopBar, CaseFooter, CaseCover, CaseMeta } from './CaseLayout.jsx'

const SECTIONS = [
  { id: 'overview',   label: 'Overview'   },
  { id: 'problem',    label: 'Problem',   sub: true },
  { id: 'role',       label: 'My Role',   sub: true },
  // Design groups the section below it.
  { id: 'design',     label: 'Design'     },
  { id: 'audit',      label: 'System Audit', sub: true },
  { id: 'references', label: 'References', sub: true },
  { id: 'guidelines', label: 'Font Guidelines', sub: true },
  { id: 'impact',     label: 'Impact'     },
  { id: 'reflection', label: 'Reflection' },
]

// Same image frame as OEC Compliance (gradient image plus a separate grain tile), in this page's deeper blues.
const framedImg = { width: '100%', height: 'auto', display: 'block', borderRadius: 12, boxShadow: '0 12px 32px rgba(20, 40, 90, 0.18)' }
// For cut-out images with see-through areas: the shadow follows the shapes, not the image's box.
const cutoutImg = { width: '100%', height: 'auto', display: 'block', filter: 'drop-shadow(0 12px 32px rgba(20, 40, 90, 0.18))' }

function Hero() {
  return (
    <section className="snma-hero" id="top">
      <div className="snma-wrap">
        <h1>
          Rebuilding OEC Portal's{' '}
          Typography{' '}
          System
        </h1>
      </div>
    </section>
  )
}

// Project info (team, timeline, tools), shown below the title.
function Meta() {
  return (
    <CaseMeta>
      <dl className="snma-meta">
        <div><dt>My Role</dt><dd>UI/UX Designer</dd></div>
        <div><dt>Timeline</dt><dd>Apr 2024 · 1 month</dd></div>
        <div><dt>Scope</dt><dd>Typography System · Spacing</dd></div>
        <div><dt>Tools</dt><dd>Figma</dd></div>
      </dl>
    </CaseMeta>
  )
}

function Overview() {
  return (
    <section id="overview" className="snma-section" style={{ paddingBottom: 0 }}>
      <div className="snma-wrap">
        <span className="snma-section-label">Overview</span>
        <h2 className="snma-section-title">
          OEC Group is a global logistics company with a real-time tracking portal
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 0, maxWidth: 'none' }}>
          <b>OEC Group</b> is a leading NVOCC freight forwarding company with cargo volume consistently
          ranking <b>top 2 for Trans-Pacific Trade</b>. Our organization provides freight transportation,
          logistics, and information services to over <b>50,000 customers</b> across North America,
          Europe, Asia, South America, Australia, and the Middle East.
        </p>
        <p className="snma-section-intro" style={{ marginTop: 16, marginBottom: 0, maxWidth: 'none' }}>
          The main product is the B2B tracking portal that allows customers and account managers to track
          their bookings, shipments, and billing. It has around <b>1.9k monthly active users</b>.
        </p>
        <p className="snma-section-intro" style={{ marginTop: 16, marginBottom: 0, maxWidth: 'none' }}>
          Through the portal, OEC admins can switch to the admin view to manage accounts, publish announcements, and
          update customer and company details. The admin view uses a darker blue color scheme and
          less rounded corners.
        </p>
        {/* Same office map as the OEC Compliance Overview, beside the admin view walkthrough */}
        <div className="oec-overview-media">
          {/* Zooms through each office; a looping video, since as a GIF the grain made it 48 MB */}
          <video src="/oec-fin/offices-map.mp4" poster="/oec-fin/offices-map.jpg" width={1280} height={720} autoPlay loop muted playsInline aria-label="World map of OEC Group offices, zooming in on Seattle, New York, Mexico City, Shanghai, Taipei, Shenzhen and Singapore" />
          {/* Customer dashboard, avatar menu, Admin Console list, then an account's detail page */}
          <video src="/oec-typo/admin-flow.mp4" poster="/oec-typo/admin-flow.jpg" width={1920} height={1080} autoPlay loop muted playsInline aria-label="The OEC customer dashboard; the avatar menu opens and Admin Console is chosen, the Customer Account list fills in row by row, and the first account opens its Account Detail page" />
        </div>
      </div>
    </section>
  )
}

function Problem() {
  return (
    <section id="problem" className="snma-section" style={{ paddingTop: 72, paddingBottom: 0 }}>
      <div className="snma-wrap">
        <span className="snma-section-label">Problem</span>
        <h2 className="snma-section-title">
          The typography hierarchy wasn't clear enough
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 0, maxWidth: 'none' }}>
          As the system grew and more features were added to the platform, our system font, Roboto, started
          to affect how designers chose font sizes and weights, since it was missing weights such as 200,
          600, and 800. They struggled to find the right combination for new components, such as
          pagination, section titles, text groups or table items.
        </p>
        <p className="snma-section-intro" style={{ marginTop: 16, marginBottom: 0, maxWidth: 'none' }}>
          The existing hierarchy became messier. But as a B2B platform, <b>finding information
          quickly should be our top priority</b>, so we decided
          to tackle this problem.
        </p>
        <div className="oec-demo oectypo-frame" style={{ marginTop: 40 }}>
          <img src="/oec-typo/problem-screen.png" width={907} height={669} alt="The OEC Portal account page before the redesign, annotated with the three problems: page and section titles can't be distinguished, labels and content can't be differentiated, and it's hard to decide which font size to use" loading="lazy" style={framedImg} />
        </div>
      </div>
    </section>
  )
}

function MyRole() {
  return (
    <section id="role" className="snma-section" style={{ paddingTop: 72 }}>
      <div className="snma-wrap">
        <span className="snma-section-label">My Role</span>
        <h2 className="snma-section-title">
          Redesigning the portal's typography system
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 0, maxWidth: 'none' }}>
          I was responsible for redesigning the typography system and adjusting
          spacing to improve visual hierarchy, readability, and consistency across the whole portal, and
          for writing a typography usage guideline for the design team.
        </p>
        {/* The account page morphing from the old type system (Roboto) to the new one (IBM Plex Sans) */}
        <video src="/oec-typo/type-morph.mp4" poster="/oec-typo/type-morph.jpg" width={1920} height={600} autoPlay loop muted playsInline aria-label="The title and Account Information section of the OEC account detail page morphing from the old Roboto type system to the new IBM Plex Sans one: titles and labels get smaller, labels get lighter, and spacing tightens" style={{ width: '100%', height: 'auto', marginTop: 40, borderRadius: 'var(--snma-radius)', display: 'block' }} />
      </div>
    </section>
  )
}

function Design() {
  return (
    <section id="design" className="snma-section" style={{ paddingBottom: 0 }}>
      <div className="snma-wrap">
        <span className="snma-section-label">Design</span>
        <h2 className="snma-section-title">
          Two levers: spacing and type scale
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 0, maxWidth: 'none' }}>
          To stay in line with industry standards for data-dense B2B products, I referenced Jira's and
          Flexport's type systems before defining our own.
        </p>
        <p className="snma-section-intro" style={{ marginTop: 16, marginBottom: 0, maxWidth: 'none' }}>
          Meanwhile, Google had just released a new typeface, Roboto Flex. We had to decide whether to
          switch to it or explore other typefaces, and we weren't sure which approach would work better for
          visual hierarchy and readability.
        </p>
        <p className="snma-section-intro" style={{ marginTop: 16, marginBottom: 0, maxWidth: 'none' }}>
          The biggest change was doubling the space between the page title and the section title,
          from <b>16px to 32px</b>, so the hierarchy has room to breathe. I also refined type sizes and
          weights so labels stand apart from content.
        </p>
        <div className="oec-demo oectypo-frame" style={{ marginTop: 40 }}>
          <img src="/oec-typo/design-screens.png" width={881} height={666} alt="Before and after of the account page: page title to section title spacing goes from 16px to 32px, and title, section and label font sizes drop to 20px, 16px and 12px" loading="lazy" style={cutoutImg} />
        </div>
      </div>
    </section>
  )
}

function Audit() {
  return (
    <section id="audit" className="snma-section" style={{ paddingTop: 72, paddingBottom: 0 }}>
      <div className="snma-wrap">
        <span className="snma-section-label">System Audit</span>
        <h2 className="snma-section-title">
          Auditing based on a combination of font size, line height and font weight.
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 0, maxWidth: 'none' }}>
          Instead of looking at the designs directly, I take a step back to look at the font size / line
          height / font weight token values, trying to identify the issues from the value themselves.
        </p>
        <div className="oec-demo oectypo-frame" style={{ marginTop: 40 }}>
          <img src="/oec-typo/audit-tokens.png" width={2378} height={1402} alt="The old type tokens as size / line height / weight, annotated with two issues: styles with the same font size but different line heights and font weights, and different font weight patterns within the same style" loading="lazy" style={framedImg} />
        </div>
        <p className="snma-section-intro" style={{ marginTop: 40, marginBottom: 0, maxWidth: 'none' }}>
          Also audited the typography usages across the portal. Headline type is only used in Announcement
          detail pages, Title type is used as page headings, Label type is used as captions or textgroup
          labels, and Body type is used in any body content.
        </p>
        <div className="oec-demo oectypo-frame" style={{ marginTop: 40 }}>
          <img src="/oec-typo/audit-usage.png" width={1272} height={1420} alt="The old type tokens mapped to where they're used: Headline for announcement headings, Title for page headings, Label for captions and labels, Body for page body" loading="lazy" style={{ ...framedImg, width: '53%', margin: '0 auto' }} />
        </div>
      </div>
    </section>
  )
}

function References() {
  return (
    <section id="references" className="snma-section" style={{ paddingTop: 72, paddingBottom: 0 }}>
      <div className="snma-wrap">
        <span className="snma-section-label">References</span>
        <h2 className="snma-section-title">
          Getting inspiration from well established typography systems
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 0, maxWidth: 'none' }}>
          To stay in line with industry standards for data-dense B2B products and developer tools, I
          referenced typography system from Salesforce, Github and Material Design before defining our own.
        </p>
        <p className="snma-section-intro" style={{ marginTop: 16, marginBottom: 0, maxWidth: 'none' }}>
          Github has public typography documentations on their Primer design system, however, they don’t
          have tokens attached in the documentation, so I opened Inspect tool to check the codes to have a
          deeper understanding and match them with the documentation.
        </p>
        <div className="oec-demo oectypo-frame" style={{ marginTop: 40 }}>
          <img src="/oec-typo/references.png" width={2230} height={1516} alt="Typography references side by side: Salesforce's font scale and font weights, GitHub Primer's type styles matched with their CSS tokens from the Inspect tool, and Material Design's headline, title and label styles" loading="lazy" style={framedImg} />
        </div>
        <p className="snma-section-intro" style={{ marginTop: 40, marginBottom: 0, maxWidth: 'none' }}>
          I also referenced the most related logistics product, Flexport. However, their Latitude design
          system was unpublished, so I could only reference from screenshots.
        </p>
        <p className="snma-section-intro" style={{ marginTop: 16, marginBottom: 0, maxWidth: 'none' }}>
          Our team loved how the page title “Guangzhou, China to Chicago...” and section titles “Priority
          level” “Services” are clearly differentiated. As well as how the labels are differentiated from
          the content.
        </p>
        <div className="oec-demo oectypo-frame" style={{ marginTop: 40 }}>
          <img src="/oec-typo/references-flexport.png" width={1606} height={826} alt="Flexport's shipment detail page: the page title Guangzhou, China to Chicago, IL stands clearly above section titles like Priority level and Services, and small grey labels sit apart from their values" loading="lazy" style={framedImg} />
        </div>
        <p className="snma-section-intro" style={{ marginTop: 40, marginBottom: 0, maxWidth: 'none' }}>
          Meanwhile, Google had just released a new typeface, Roboto Flex, that includes the font weights
          Roboto was missing. At this point, we had to decide whether to switch from Roboto to Roboto Flex or
          take this opportunity to explore other typefaces, such as B2B styled IBM Plex Sans.
        </p>
        <p className="snma-section-intro" style={{ marginTop: 16, marginBottom: 0, maxWidth: 'none' }}>
          We want to be sure which approach would work better for visual hierarchy and readability.
        </p>
        {/* Columns sized by each image's aspect ratio, so both come out the same height */}
        <div className="oec-demo oectypo-frame" style={{ marginTop: 40 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.8306fr 0.3601fr', gap: 16, alignItems: 'start' }}>
            <img src="/oec-typo/roboto-flex.png" width={2940} height={1606} alt="Google Fonts page for Roboto Flex, the new variable version of Roboto" loading="lazy" style={framedImg} />
            <img src="/oec-typo/roboto-flex-weights.png" width={314} height={872} alt="Roboto Flex font weights from Thin 100 to Black 900" loading="lazy" style={framedImg} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Guidelines() {
  return (
    <section id="guidelines" className="snma-section" style={{ paddingTop: 72 }}>
      <div className="snma-wrap">
        <span className="snma-section-label">Font Guidelines</span>
        <h2 className="snma-section-title">
          One rulebook for every type decision
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 0, maxWidth: 'none' }}>
          I wrote a font guideline for every designer on the team, spelling out which type style to use
          where, so no one has to guess.
        </p>
        <div className="oec-demo oectypo-frame" style={{ marginTop: 40 }}>
          <img src="/oec-typo/guideline-card.png" width={888} height={561} alt="Font guideline general rules: Title, Label and Body styles in L, M and S sizes, each with where to use it" loading="lazy" style={cutoutImg} />
        </div>
      </div>
    </section>
  )
}

function Impact() {
  return (
    <section id="impact" className="snma-section">
      <div className="snma-wrap">
        <span className="snma-section-label">Impact</span>
        <h2 className="snma-section-title">
          A clearer portal, and one rulebook for the team
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 32, maxWidth: 'none' }}>
          The new type scale and spacing made every portal screen easier to scan, and the guideline kept new features consistent.
        </p>
        <div className="snma-impact-rows">
          <div className="snma-impact-row">
            <div className="snma-impact-row-text">
              <h3>Clearer hierarchy on every screen</h3>
              <p>Users can tell page titles from section titles, and labels from content, at a glance.</p>
            </div>
          </div>
          <div className="snma-impact-row">
            <div className="snma-impact-row-text">
              <h3>One style guide for the whole team</h3>
              <p>Designers pick type from a shared set of rules, so new features stay consistent with less back and forth.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Takeaways() {
  return (
    <section id="reflection" className="snma-section snma-section-end">
      <div className="snma-wrap">
        <span className="snma-section-label">Reflection</span>
        <h2 className="snma-section-title snma-reflection-title">What I'd carry into the next system project</h2>
        <ol className="snma-goal-list snma-reflection-list">
          <li>
            <h4>Small details shape the whole experience</h4>
            <p>Typography and padding are often overlooked, but once clear rules are established, they create harmonious, polished interfaces at scale. The impact of a 16px spacing change was visible across every single screen.</p>
          </li>
          <li>
            <h4>Align with developers early</h4>
            <p>Initial misunderstandings with front-end developers slowed the process. Understanding each other's constraints early on led to a mutually agreeable solution and reminded me that design systems are a collaboration, not a hand-off.</p>
          </li>
        </ol>
      </div>
    </section>
  )
}

export default function OecTypo() {
  const active = useScrollSpy(SECTIONS)

  useEffect(() => {
    const prev = document.title
    document.title = 'OEC Typography System'
    const prevBg = document.body.style.background
    const prevColor = document.body.style.color
    document.body.style.background = '#FFFFFF'
    document.body.style.color = '#1A1A1A'
    document.documentElement.style.scrollBehavior = 'smooth'
    document.documentElement.style.scrollPaddingTop = '80px'
    return () => {
      document.title = prev
      document.body.style.background = prevBg
      document.body.style.color = prevColor
      document.documentElement.style.scrollBehavior = ''
      document.documentElement.style.scrollPaddingTop = ''
    }
  }, [])

  return (
    <div className="snma-root oectypo-root">
      <RailNav sections={SECTIONS} active={active} />
      <TopBar sections={SECTIONS} />
      <CaseCover src="/case-covers/oec-typography-thumbnail.webp" width={1280} height={853} alt="OEC Group Typography System Redesign" uncropped />
      <Hero />
      <Meta />
      <Overview />
      <Problem />
      <MyRole />
      <Design />
      <Audit />
      <References />
      <Guidelines />
      <Impact />
      <Takeaways />
      <CaseFooter />
    </div>
  )
}
