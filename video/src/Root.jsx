import React from 'react'
import { Composition } from 'remotion'
import { TrackingPlatform, TOTAL_FRAMES } from './TrackingPlatform.jsx'
import { OfficeMap, OFFICE_MAP_FRAMES } from './OfficeMap.jsx'
import { ProblemVideo, PROBLEM_FRAMES } from './ProblemVideo.jsx'
import { ComplianceVideo, COMPLIANCE_FRAMES } from './ComplianceVideo.jsx'
import { ShanghaiMap } from './ShanghaiMap.jsx'
import { AdminFlow, ADMIN_FLOW_FRAMES, ADMIN_FLOW_FPS } from './AdminFlow.jsx'
import { TypeMorph, TYPE_MORPH_FRAMES } from './TypeMorph.jsx'
import { TypoGradient } from './TypoGradient.jsx'
import { ShippedTimeline, SHIPPED_FRAMES } from './ShippedTimeline.jsx'
import { ComplianceList, FRAME_W as CL_W, FRAME_H as CL_H } from './ComplianceList.jsx'
import { FitbackOverview, FITBACK_OVERVIEW_FRAMES, W as FB_W, H as FB_H } from './FitbackOverview.jsx'
import { FitbackScreen, W as FS_W, H as FS_H } from './FitbackScreens.jsx'

export const RemotionRoot = () => (
  <>
  <Composition
    id="TrackingPlatform"
    component={TrackingPlatform}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1920}
    height={1080}
  />
  <Composition
    id="OfficeMap"
    component={OfficeMap}
    durationInFrames={OFFICE_MAP_FRAMES}
    fps={30}
    width={1920}
    height={1080}
  />
  <Composition
    id="Problem"
    component={ProblemVideo}
    durationInFrames={PROBLEM_FRAMES}
    fps={30}
    width={1920}
    height={1080}
  />
  {/* Wide crop of the same layout, used as the still image in the Problem section */}
  <Composition
    id="ProblemStill"
    component={ProblemVideo}
    durationInFrames={PROBLEM_FRAMES}
    fps={30}
    width={1920}
    height={600}
  />
  {/* My Role video: Compliance tab pops in, then the list builds from top to bottom */}
  <Composition id="Compliance" component={ComplianceVideo} durationInFrames={COMPLIANCE_FRAMES} fps={30} width={1920} height={600} />
  {/* Static rebuild of the Figma frame, for checking against the design */}
  <Composition id="ComplianceFrame" component={ComplianceList} durationInFrames={1} fps={30} width={CL_W} height={CL_H} />
  {/* Impact section still: office map with only Shanghai lit */}
  <Composition id="ShanghaiMap" component={ShanghaiMap} durationInFrames={1} fps={30} width={1600} height={1000} />
  {/* Impact section video: zooms through the four weeks from PRD to deploy */}
  <Composition id="ShippedTimeline" component={ShippedTimeline} durationInFrames={SHIPPED_FRAMES} fps={60} width={1600} height={1000} />
  {/* OEC Typography frame backdrop (no grain; the site adds it) */}
  <Composition id="TypoGradient" component={TypoGradient} durationInFrames={1} fps={30} width={1600} height={1000} />
  {/* OEC Typography Overview: dashboard, avatar menu, Admin Console list, account detail */}
  <Composition id="AdminFlow" component={AdminFlow} durationInFrames={ADMIN_FLOW_FRAMES} fps={ADMIN_FLOW_FPS} width={1920} height={1080} />
  {/* OEC Typography My Role: Account Detail page morphing from the old type system to the new one */}
  <Composition id="TypeMorph" component={TypeMorph} durationInFrames={TYPE_MORPH_FRAMES} fps={30} width={1920} height={1080} />
  {/* Same morph, cropped to the page title and Account Information */}
  <Composition id="TypeMorphFocus" component={TypeMorph} defaultProps={{ focus: true }} durationInFrames={TYPE_MORPH_FRAMES} fps={30} width={1920} height={600} />
  {/* FitBack Overview: Cathay Life + FitBack logos, then the health data rings and the Life Score card */}
  <Composition id="FitbackOverview" component={FitbackOverview} durationInFrames={FITBACK_OVERVIEW_FRAMES} fps={30} width={FB_W} height={FB_H} />
  {/* FitBack Problem: the app's home screen and its friends tab, side by side on the page */}
  <Composition id="FitbackScreenHome" component={FitbackScreen} defaultProps={{ src: 'fitback/screen-home.jpg' }} durationInFrames={1} fps={30} width={FS_W} height={FS_H} />
  <Composition id="FitbackScreenFriends" component={FitbackScreen} defaultProps={{ src: 'fitback/screen-friends.jpg' }} durationInFrames={1} fps={30} width={FS_W} height={FS_H} />
  </>
)
