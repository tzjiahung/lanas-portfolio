import React, { useEffect } from 'react'
import './ShopBackNMA.css'
import { useScrollSpy, RailNav, TopBar, CaseFooter, CaseCover, CaseMeta } from './CaseLayout.jsx'

// Cathay FitBack case study. Laid out like the ShopBack, OEC Compliance and OEC Typography pages:
// title, project info, then sections of label, title, intro and framed visuals.

const SECTIONS = [
  { id: 'overview',   label: 'Overview'    },
  { id: 'problem',    label: 'Problem', sub: true },
  { id: 'goals',      label: 'Goals', sub: true },
  { id: 'method',     label: 'Methodology' },
  { id: 'literature', label: 'Literature Review', sub: true },
  { id: 'comparative', label: 'Comparative Audit', sub: true },
  { id: 'expert',     label: 'Expert Audit', sub: true },
  { id: 'survey',     label: 'Survey Research', sub: true },
  { id: 'findings',   label: 'Findings'    },
  { id: 'impact',     label: 'Impact'      },
  { id: 'reflection', label: 'Reflection'  },
]

function Hero() {
  return (
    <section className="snma-hero" id="top">
      <div className="snma-wrap">
        <h1>Survey Research on Social Impact in a Health &amp; Fitness App</h1>
      </div>
    </section>
  )
}

// Project info (team, timeline, tools), shown below the title.
function Meta() {
  return (
    <CaseMeta>
      <dl className="snma-meta">
        <div><dt>My Role</dt><dd>UX/UI Design Intern</dd></div>
        <div><dt>Team</dt><dd>2 Designers, 1 PM</dd></div>
        <div><dt>Duration</dt><dd>Jul–Dec 2023 · 5 months</dd></div>
        <div><dt>Tools</dt><dd>Google Sheets · Google Form</dd></div>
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
          FitBack is a health &amp; fitness feature inside the Cathay Insurance app
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 0, maxWidth: 'none' }}>
          <b>FitBack</b> is an app feature that helps Cathay Insurance users monitor their health and
          fitness performance and encourages them to work out more. Through fitness tasks, users
          accumulate points to redeem discounts from merchants or obtain waivers for policies.
        </p>
        <p className="snma-section-intro" style={{ marginTop: 16, marginBottom: 0, maxWidth: 'none' }}>
          Since 2018, Cathay Life Insurance has incorporated this health &amp; fitness feature in its
          insurance app, empowering policyholders not only to purchase insurance, but to actively{' '}
          <b>promote personal well-being and physical fitness.</b>
        </p>
        {/* Cathay Life + FitBack logos, then the health data rings and the Life Score card (Remotion, video/src/FitbackOverview.jsx).
            Same gradient as the frames on this page, without their grain. */}
        <div className="fitback-video">
          <video src="/fitback/overview.mp4" poster="/fitback/overview.jpg" width={1920} height={466} autoPlay loop muted playsInline aria-label="The Cathay Life Insurance logo appears and FitBack's logo joins it; then FitBack's health data rings fill in for steps, exercise heart rate and sleep, and the Life Score card builds its Activity, Body and Stress triangle as the score counts up to 88" />
        </div>
      </div>
    </section>
  )
}

// Same layout as the OEC pages' Problem: a sub-section of Overview, closer to it (72px above)
function Problem() {
  return (
    <section id="problem" className="snma-section" style={{ paddingTop: 72, paddingBottom: 0 }}>
      <div className="snma-wrap">
        <span className="snma-section-label">Problem</span>
        <h2 className="snma-section-title">
          It was unclear whether more social features would help users stay active
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 0, maxWidth: 'none' }}>
          More and more health &amp; fitness applications are integrating social networking features,
          such as <b>Strava</b> and <b>Nike Run Club.</b> Since FitBack lives inside an insurance app,
          the team wasn't sure whether to build more of them.
        </p>
        <p className="snma-section-intro" style={{ marginTop: 16, marginBottom: 0, maxWidth: 'none', color: 'var(--snma-fg-soft)' }}>
          This research asked: <b>are social features able to promote health awareness and encourage
          people to work out more?</b>
        </p>
        {/* The app's home screen and its friends tab (with the leaderboard), side by side like the OEC Compliance Overview.
            Made with Remotion (video/src/FitbackScreens.jsx) on the same gradient as this page's frames. */}
        <div className="oec-overview-media">
          <img src="/fitback/screen-home.jpg" width={1600} height={900} alt="The FitBack home screen: task points, a Fitbit sync notice, health goals for steps, exercise heart rate and sleep, a Life Score of 85, and ongoing challenges" loading="lazy" />
          <img src="/fitback/screen-friends.jpg" width={1600} height={900} alt="FitBack's friends tab: an invitation to get healthy with friends, and a leaderboard ranking friends by task points" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

const GOALS = [
  {
    title: 'Understand importance of social features',
    body: 'Understand the importance of social features in promoting health awareness and encouraging exercise.',
  },
  {
    title: "Determine FitBack's suitability",
    body: 'Determine whether FitBack is a suitable product context for incorporating social networking features.',
  },
  {
    title: 'How to design social features',
    body: 'If social features are warranted, identify how to design them effectively within the FitBack context.',
  },
]

function Goals() {
  return (
    <section id="goals" className="snma-section" style={{ paddingTop: 72 }}>
      <div className="snma-wrap">
        <span className="snma-section-label">Goals</span>
        <h2 className="snma-section-title" style={{ marginBottom: 24 }}>What we needed to learn</h2>
        <ol className="snma-goal-list" style={{ marginBottom: 0 }}>
          {GOALS.map(g => (
            <li key={g.title}>
              <h4>{g.title}</h4>
              <p>{g.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Method() {
  return (
    <section id="method" className="snma-section">
      <div className="snma-wrap">
        <span className="snma-section-label">Methodology</span>
        <h2 className="snma-section-title">A four-method research approach</h2>
        <p className="snma-section-intro" style={{ marginBottom: 56 }}>
          Each method built on the last: from theory, to competitive context, to the existing system,
          to firsthand user data.
        </p>

        <div id="literature" className="snma-method-block">
          <h3>Literature review</h3>
          <p>
            Explored the impacts of social networking on health and exercise. Found the{' '}
            <b>Five Stages of Behavior Change Model</b>: three of its ten habit-building strategies are
            social-networking-related, and they apply at specific behavior stages.
          </p>
          <div className="fitback-frame">
            <img src="/fitback/stages.avif" width={1920} height={668} alt="Five Stages of Behavior Change Model diagram" loading="lazy" />
          </div>
        </div>

        <div id="comparative" className="snma-method-block">
          <h3>
            Comparative audit{' '}
            <span className="snma-method-scope">(5 apps)</span>
          </h3>
          <p>
            Audited social features across direct competitors (BAM App / Nan Shan Life) and non-direct
            comparators (Nike Run Club, Garmin Connect, iOS Health). The most common were feed,
            leaderboard and group creating.
          </p>
          <div className="fitback-frame">
            <img src="/fitback/matrix.avif" width={1920} height={1152} alt="Comparative audit matrix: BAM, Nike Run Club, Garmin, iOS Health" loading="lazy" />
          </div>
        </div>

        <div id="expert" className="snma-method-block">
          <h3>Expert audit</h3>
          <p>
            Reviewed FitBack's existing system. Leaderboard and group creation features already
            existed, and the team was focusing on group task functions to drive user invitations.
          </p>
        </div>

        <div id="survey" className="snma-method-block" style={{ marginBottom: 0 }}>
          <h3>
            Survey research{' '}
            <span className="snma-method-scope">(356 responses)</span>
          </h3>
          <p>
            Structured into four sections: exercise habits, motivating methods, health &amp; fitness
            club experiences, and app experiences. Distributed via Facebook health &amp; fitness groups
            and Instagram, since as an intern I had limited access to internal users. Most respondents
            were aged 20–30.
          </p>
          {/* The survey's Google Form intro page, shown narrower since it's a tall screenshot */}
          <div className="fitback-frame">
            <img src="/fitback/survey-form.jpg" width={1330} height={1170} alt="The survey's Google Form intro page, titled Exercise Intentions and Habits Survey, with the study's purpose, who should take part, the time it takes and the prize draw" loading="lazy" style={{ maxWidth: 560, margin: '0 auto' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

const FINDINGS = [
  {
    n: 1,
    title: 'Self-related factors dominate',
    body: "Personal goals (77%) and positive emotions (61%) ranked highest. Friends' compliments (37%) was the only social factor in the top three, in third place. This suggests social features alone won't drive exercise adoption.",
    img: '/fitback/bar-chart.avif',
    w: 960, h: 383,
    alt: 'Bar chart of the top motivators to exercise',
  },
  {
    n: 2,
    title: 'Stage 5 users participate most in clubs',
    body: 'Cross-analysis showed that participants at Stage 5 (exercising regularly for 6+ months) had the highest club participation rate, and rated clubs most helpful for motivation (4.4/5). Club engagement is positively correlated with exercise frequency.',
    img: '/fitback/cross-analysis.avif',
    w: 1920, h: 1028,
    alt: 'Cross-analysis chart of behavior stage against club participation',
  },
  {
    n: 3,
    title: '"Feed" is the most preferred social function',
    body: 'Stage 5 users also use health & fitness apps the most (4.1/5 helpfulness). Among the three prevalent social functions audited (feed, leaderboard, group creating), users preferred Feed most: sharing posts and interacting with friends.',
    img: '/fitback/finding3.avif',
    w: 1920, h: 1028,
    alt: 'Chart of app usage by stage and preferred social features',
  },
]

const INSIGHTS = [
  {
    title: 'Know the stage before designing',
    body: 'Users in different behavior stages have very different opinions on what motivates them, so knowing which stage our users are at is critical before designing.',
  },
  {
    title: 'Social is a supporting driver, not the primary one',
    body: "Although social factors aren't the top motivator, they still appear in the top three. The concept can be applied in design, just not as the primary driver.",
  },
  {
    title: 'Start with a feed',
    body: 'Of prevalent social functions, "Feed" is most preferred. If FitBack adds social features, starting with a feed-style interaction is the strongest bet.',
  },
]

function Findings() {
  return (
    <section id="findings" className="snma-section">
      <div className="snma-wrap">
        <span className="snma-section-label">Findings</span>
        <h2 className="snma-section-title">356 responses. Real users, real motivations</h2>
        <p className="snma-section-intro" style={{ marginBottom: 32, maxWidth: 'none' }}>
          The top motivators to exercise were personal goals (77%), positive emotions (61%), and
          friends' compliments (37%). Two of the top three are self-related, not social.
        </p>
        <div className="snma-assumptions">
          {FINDINGS.map(f => (
            <div key={f.n} className="snma-assumption">
              <h3>Finding {f.n}: {f.title}</h3>
              <p>{f.body}</p>
              <div className="fitback-frame" style={{ marginTop: 18 }}>
                <img src={f.img} width={f.w} height={f.h} alt={f.alt} loading="lazy" />
              </div>
            </div>
          ))}
        </div>

        <h3 className="snma-subtitle">Key insights</h3>
        <ol className="snma-goal-list" style={{ marginBottom: 0 }}>
          {INSIGHTS.map(i => (
            <li key={i.title}>
              <h4>{i.title}</h4>
              <p>{i.body}</p>
            </li>
          ))}
        </ol>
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
          Research shifted the roadmap before a single line was designed
        </h2>
        <p className="snma-section-intro" style={{ marginBottom: 32, maxWidth: 'none' }}>
          Before this research, the product team planned to develop social networking functions
          immediately, without supporting evidence. The findings changed that.
        </p>
        <div className="snma-impact-rows">
          <div className="snma-impact-row">
            <div className="snma-impact-row-text">
              <h3>Social features deprioritized, for now</h3>
              <p>
                Data showed self-related motivators dominate over social ones. The team postponed the
                social networking feature timeline and shifted focus to self-improvement flows. The PM
                said: "This is an important research for our team. We would like to conduct the
                research on our internal users."
              </p>
            </div>
          </div>
          <div className="snma-impact-row">
            <div className="snma-impact-row-text">
              <h3>PM &amp; designer aligned on priority</h3>
              <p>
                The designer on the team noted: "Based on this research, we could let PMs know that
                social networking functions may not be necessary at this moment. We could focus on
                designing other functions."
              </p>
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
        <h2 className="snma-section-title snma-reflection-title">What I'd carry into the next study</h2>
        <ol className="snma-goal-list snma-reflection-list">
          <li>
            <h4>Don't be afraid to discard previous content</h4>
            <p>I presented three versions and discussed each with my mentor, but none were clear enough. Mentors and colleagues offered perspectives I'd missed. Iteration isn't failure; it's the process. Being willing to restart is a research skill, not a weakness.</p>
          </li>
          <li>
            <h4>Don't let limited resources restrict you</h4>
            <p>Without access to internal FitBack users, I surveyed external users instead. The insights were still valuable. PMs gave positive feedback and were willing to replicate the study internally. Constraints push creativity; work with what you have.</p>
          </li>
        </ol>
      </div>
    </section>
  )
}

export default function OecFin() {
  const active = useScrollSpy(SECTIONS)

  useEffect(() => {
    const prev = document.title
    document.title = 'Cathay Financial Holdings FitBack'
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
    <div className="snma-root oecfin-root">
      <RailNav sections={SECTIONS} active={active} />
      <TopBar sections={SECTIONS} />
      <CaseCover src="/case-covers/cathay-fitback-thumbnail.webp" width={1280} height={853} alt="Cathay FitBack Exploratory Research" uncropped />
      <Hero />
      <Meta />
      <Overview />
      <Problem />
      <Goals />
      <Method />
      <Findings />
      <Impact />
      <Takeaways />
      <CaseFooter />
    </div>
  )
}
