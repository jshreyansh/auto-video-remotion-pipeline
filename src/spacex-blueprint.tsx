/**
 * "SpaceX has an AI phone. Musk says that's a lie." — first video built on
 * the AvatarSplitLayout/AvatarPipLayout templates, using a real HeyGen
 * Digital Twin (avatar_id 5f970af907e346fea19b0b697f61e879) lip-synced to
 * the pipeline's own Cartesia narration audio.
 *
 * Image sources (see docs/ASSET_SOURCING.md for the sourcing rule):
 * - musk.jpg: Wikimedia Commons, "Elon Musk in 2023 (cropped).jpg", CC BY 2.0
 * - altman.jpg: Wikimedia Commons, "Sam Altman speaking at TED.jpg", CC BY 2.0
 * - ive.jpg: Wikimedia Commons, "Jonathan Ive (OTRS).jpg", CC BY-SA 3.0
 * - spacex-logo.svg: Wikimedia Commons, "SpaceX-Logo.svg", public domain (PD-textlogo)
 * - xai-logo.svg: Wikimedia Commons, "XAI Logo.svg", CC BY-SA 4.0
 * - openai-logo.svg: Wikimedia Commons, "OpenAI logo 2025 (symbol).svg", public domain (PD-textlogo)
 * - tesla-logo.svg: Wikimedia Commons, "Tesla T symbol.svg", public domain (PD-textlogo)
 * Paul Meade has no cleanly-licensed photo available, so per ASSET_SOURCING.md
 * he gets a name/title card instead of a fabricated face.
 */

import "react";
import { Audio, Sequence, staticFile, AbsoluteFill } from "remotion";
import { AvatarSplitLayout, AvatarPipLayout, AvatarFullBleed, avatarSplitCaptionPos } from "./components/avatar-layout";
import { CAPTION_POS } from "./components/layout";
import { KineticCaption } from "./components/kinetic-captions";
import { CINEMATIC_THEME, CinematicPhotoCard, CinematicBox } from "./components/cinematic";
import { StampFlash, RedactedReveal, AcquisitionSlam } from "./components/editfx";
import { ElevatedImage } from "./components/media";
import { Outro } from "./components/modcontv2";
import seg00 from "../public/audio/spacex/segment00.json";
import seg01 from "../public/audio/spacex/segment01.json";
import seg02 from "../public/audio/spacex/segment02.json";
import seg03 from "../public/audio/spacex/segment03.json";
import seg04 from "../public/audio/spacex/segment04.json";
import seg05 from "../public/audio/spacex/segment05.json";
import seg06 from "../public/audio/spacex/segment06.json";

const T = CINEMATIC_THEME;
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-20 / 20);
const vo = (segment: string) => staticFile(`audio/spacex/${segment}.wav`);
const avatarClip = (segment: string) => staticFile(`video/spacex-avatar/${segment}.mp4`);
const img = (name: string) => staticFile(`images/spacex-story/${name}`);
const f = (seconds: number) => Math.round(seconds * 30);

const Scrim = () => (
  <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)" }} />
);

const D = {
  s00: 132, s01: 233, s02: 85, s03: 245, s04: 425, s05: 269, s06: 188, outro: 140,
} as const;

let cursor = 0;
const START: Record<string, number> = {};
for (const [k, v] of Object.entries(D)) {
  START[k] = cursor;
  cursor += v;
}
export const DURATION = cursor;
export const FPS = 30;

export const SpacexBlueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Audio src={staticFile("audio/music/tech/investigations.mp3")} volume={MUSIC_VOLUME} />

    {/* SEG 00 — HOOK: AI phone / Musk says lie */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment00")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: "#000" }}>
          <ElevatedImage src={img("spacex-logo.svg")} width={320} height={100} padding={24} background="#fff" position={{ x: 540, y: 200 }} delay={0} />
        </AbsoluteFill>
      </AvatarSplitLayout>
      <KineticCaption lines={["SpaceX is reportedly building an AI phone.", "Elon Musk says that's a lie."]} startFrame={0} totalDuration={D.s00} wordTimings={seg00} position={avatarSplitCaptionPos()} fontSize={34} maxWidth={920} theme={T} flat />
    </Sequence>
    <Sequence from={START.s00 + f(1.9)} durationInFrames={D.s00 - f(1.9)}>
      <StampFlash text="AI PHONE?" mode="chip" delay={0} durationInFrames={D.s00 - f(1.9)} theme={T} />
    </Sequence>

    {/* SEG 01 — REVEAL: handset-like / xAI tech */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment01")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: "#000" }} />
      </AvatarSplitLayout>
      <KineticCaption
        lines={["The prototype is handset like, sleeker and slimmer than an iPhone.", "It runs its own operating system, built on technology from X A I."]}
        startFrame={0}
        totalDuration={D.s01}
        wordTimings={seg01}
        position={avatarSplitCaptionPos()}
        fontSize={34}
        maxWidth={920}
        theme={T}
        flat
      />
    </Sequence>
    <Sequence from={START.s01 + f(1.7)} durationInFrames={f(7.01) - f(1.7)}>
      <StampFlash text="SLEEKER. SLIMMER." mode="chip" delay={0} durationInFrames={f(7.01) - f(1.7)} theme={T} />
    </Sequence>
    <Sequence from={START.s01 + f(7.01)} durationInFrames={D.s01 - f(7.01)}>
      <ElevatedImage src={img("xai-logo.svg")} width={140} height={140} padding={28} background="#fff" position={{ x: 540, y: 200 }} delay={0} />
    </Sequence>

    {/* SEG 02 — THE DENIAL: Musk's face, PiP avatar reacting */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <AvatarPipLayout avatarSrc={avatarClip("segment02")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: "#000" }}>
          <CinematicPhotoCard src={img("musk.jpg")} name="Elon Musk" title="CEO, SpaceX & Tesla" width={640} height={820} position={{ x: 540, y: 760 }} delay={0} theme={T} />
        </AbsoluteFill>
      </AvatarPipLayout>
      <Scrim />
      <KineticCaption lines={["Musk's response?", "Utterly false."]} startFrame={0} totalDuration={D.s02} wordTimings={seg02} position={CAPTION_POS} fontSize={34} maxWidth={920} theme={T} flat />
    </Sequence>
    <Sequence from={START.s02 + f(1.83)} durationInFrames={D.s02 - f(1.83)}>
      <RedactedReveal text="UTTERLY FALSE" mode="declassify" position={{ x: 540, y: 1080 }} fontSize={44} delay={0} theme={T} />
    </Sequence>

    {/* SEG 03 — THE TWIST: xAI acquisition / Tesla manufacturing */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment03")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: "#000" }} />
      </AvatarSplitLayout>
      <KineticCaption
        lines={["Here's the context. SpaceX quietly acquired X A I earlier this year.", "And Tesla already knows how to manufacture hardware at massive scale."]}
        startFrame={0}
        totalDuration={D.s03}
        wordTimings={seg03}
        position={avatarSplitCaptionPos()}
        fontSize={34}
        maxWidth={920}
        theme={T}
        flat
      />
    </Sequence>
    <Sequence from={START.s03 + f(1.7)} durationInFrames={f(4.92) - f(1.7)}>
      <AcquisitionSlam leftSrc={img("xai-logo.svg")} rightSrc={img("spacex-logo.svg")} caption="xAI -> SpaceX" position={{ x: 540, y: 200 }} delay={0} theme={T} />
    </Sequence>
    <Sequence from={START.s03 + f(4.92)} durationInFrames={D.s03 - f(4.92)}>
      <ElevatedImage src={img("tesla-logo.svg")} width={140} height={140} padding={28} background="#fff" position={{ x: 540, y: 200 }} delay={0} />
    </Sequence>

    {/* SEG 04 — THE RIVAL: OpenAI / Jony Ive / Paul Meade */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment04")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: "#000" }} />
      </AvatarSplitLayout>
      <KineticCaption
        lines={[
          "But SpaceX isn't alone in this race. OpenAI is building a competing device.",
          "Jony Ive, Apple's former chief design officer, is leading it.",
          "Paul Meade, who ran Apple's Vision Pro team, just joined OpenAI's hardware group too.",
        ]}
        startFrame={0}
        totalDuration={D.s04}
        wordTimings={seg04}
        position={avatarSplitCaptionPos()}
        fontSize={30}
        maxWidth={940}
        theme={T}
        flat
      />
    </Sequence>
    <Sequence from={START.s04 + f(2.32)} durationInFrames={f(4.9) - f(2.32)}>
      <ElevatedImage src={img("openai-logo.svg")} width={140} height={140} padding={28} background="#fff" position={{ x: 540, y: 200 }} delay={0} />
    </Sequence>
    <Sequence from={START.s04 + f(4.9)} durationInFrames={f(9.15) - f(4.9)}>
      <CinematicPhotoCard src={img("ive.jpg")} name="Jony Ive" title="Former Chief Design Officer, Apple" width={420} height={320} position={{ x: 540, y: 200 }} delay={0} theme={T} />
    </Sequence>
    <Sequence from={START.s04 + f(9.15)} durationInFrames={D.s04 - f(9.15)}>
      <div style={{ position: "absolute", left: 540, top: 200, transform: "translate(-50%, -50%)", textAlign: "center" }}>
        <div style={{ fontFamily: T.font, fontWeight: 800, fontSize: 36, color: T.text }}>Paul Meade</div>
        <div style={{ fontFamily: T.font, fontWeight: 600, fontSize: 19, color: T.primary, marginTop: 8 }}>Ex-Apple Vision Pro Lead</div>
      </div>
    </Sequence>

    {/* SEG 05 — THE PATTERN: Humane/Rabbit failed, now the big two */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment05")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: "#000" }} />
      </AvatarSplitLayout>
      <KineticCaption
        lines={["We've seen this movie before.", "Humane and Rabbit both tried AI hardware, and both face planted.", "This time, it's the two most powerful labs in AI trying it instead."]}
        startFrame={0}
        totalDuration={D.s05}
        wordTimings={seg05}
        position={avatarSplitCaptionPos()}
        fontSize={32}
        maxWidth={940}
        theme={T}
        flat
      />
    </Sequence>
    <Sequence from={START.s05 + f(1.6)} durationInFrames={f(6.01) - f(1.6)}>
      <CinematicBox label="HUMANE" position={{ x: 420, y: 200 }} delay={0} theme={T} />
      <CinematicBox label="RABBIT" position={{ x: 660, y: 200 }} delay={5} theme={T} />
    </Sequence>
    <Sequence from={START.s05 + f(4.09)} durationInFrames={f(6.01) - f(4.09)}>
      <StampFlash text="FAILED." invert mode="chip" delay={0} durationInFrames={f(6.01) - f(4.09)} theme={T} />
    </Sequence>
    <Sequence from={START.s05 + f(6.01)} durationInFrames={D.s05 - f(6.01)}>
      <ElevatedImage src={img("spacex-logo.svg")} width={180} height={60} padding={16} background="#fff" position={{ x: 410, y: 200 }} delay={0} />
      <ElevatedImage src={img("openai-logo.svg")} width={90} height={90} padding={16} background="#fff" position={{ x: 690, y: 200 }} delay={5} />
    </Sequence>

    {/* SEG 06 — THE BUTTON: everyone racing to escape the phone. Full-bleed
        avatar for the closer — the presenter IS the whole frame for the
        thesis line, logos small and out of the way up top, caption at the
        standard bottom position since there's no reserved zone here. */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
      <AvatarFullBleed avatarSrc={avatarClip("segment06")}>
        <ElevatedImage src={img("spacex-logo.svg")} width={130} height={42} padding={10} background="#fff" position={{ x: 300, y: 130 }} delay={0} />
        <ElevatedImage src={img("openai-logo.svg")} width={56} height={56} padding={10} background="#fff" position={{ x: 540, y: 130 }} delay={5} />
        <ElevatedImage src={img("xai-logo.svg")} width={56} height={56} padding={10} background="#fff" position={{ x: 780, y: 130 }} delay={10} />
      </AvatarFullBleed>
      <KineticCaption lines={["True or not, one thing is certain.", "Every major AI lab is now racing to escape the phone."]} startFrame={0} totalDuration={D.s06} wordTimings={seg06} position={CAPTION_POS} fontSize={34} maxWidth={920} theme={T} flat />
    </Sequence>
    <Sequence from={START.s06 + f(5.29)} durationInFrames={D.s06 - f(5.29)}>
      <StampFlash text="ESCAPE THE PHONE." mode="chip" delay={0} durationInFrames={D.s06 - f(5.29)} theme={T} />
    </Sequence>

    {/* OUTRO */}
    <Sequence from={START.outro} durationInFrames={D.outro}>
      <Outro takeaway="Everyone's racing to escape the phone." cta="Follow for the next one" duration={D.outro} theme={T} />
    </Sequence>
  </AbsoluteFill>
);
