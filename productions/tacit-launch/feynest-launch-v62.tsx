import React, {useEffect, useState} from 'react';
import {
  AbsoluteFill,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {
  BlenderFinale,
  CinematicScreen,
  FamousClipClean,
  FilmyIntertitle,
  SpeakerCaption,
  TopCallout,
} from './v62-components';
import type {SpeakerCue, TakeTelemetry} from './v62-components';
import {DISSOLVE_FRAMES, FPS, IDENT, SHOTS, TAKES, VOICES} from './v62-timeline';
import type {ProductShot, TakeId} from './v62-timeline';
import captionsData from './public/launch/clips-v62/captions-v63.json';

type CaptionsMap = Record<string, {speaker: string; text: string; cues: readonly SpeakerCue[]}>;
const CAPTIONS = captionsData as CaptionsMap;

const pointerCache = new Map<string, Promise<TakeTelemetry>>();
function loadPointer(pointerSrc: string, take: TakeId): Promise<TakeTelemetry> {
  const cached = pointerCache.get(pointerSrc);
  if (cached) return cached;
  const promise = fetch(staticFile(pointerSrc))
    .then(async (response) => {
      if (!response.ok) throw Error(`${take} pointer telemetry (${pointerSrc}): HTTP ${response.status}`);
      const value: unknown = await response.json();
      return validatePointer(value, take);
    })
    .catch((error: unknown) => {
      pointerCache.delete(pointerSrc);
      throw error;
    });
  pointerCache.set(pointerSrc, promise);
  return promise;
}

function validatePointer(value: unknown, take: TakeId): TakeTelemetry {
  const fail = (): never => {throw Error(`${take}: invalid feynest/take/v1 pointer telemetry`);};
  if (!value || typeof value !== 'object') return fail();
  const data = value as Partial<TakeTelemetry>;
  if (data.schema !== 'feynest/take/v1' || !Array.isArray(data.pixelSize) ||
      data.pixelSize[0] !== 3200 || data.pixelSize[1] !== 1800 || !Array.isArray(data.events)) return fail();
  let previousTime = -Infinity;
  for (const event of data.events) {
    if (!event || !Number.isFinite(event.t) || event.t < 0 || event.t < previousTime ||
        !Number.isFinite(event.xPx) || !Number.isFinite(event.yPx) ||
        !['move', 'down', 'up', 'click'].includes(event.kind)) return fail();
    previousTime = event.t;
  }
  return data as TakeTelemetry;
}

const ProductPicture: React.FC<{shot: ProductShot}> = ({shot}) => {
  const takeSpec = TAKES[shot.take];
  const [handle] = useState(() => delayRender(`Loading ${shot.take} pointer telemetry`));
  const [telemetry, setTelemetry] = useState<TakeTelemetry | null>(null);
  const frame = useCurrentFrame();

  useEffect(() => {
    let active = true;
    loadPointer(takeSpec.pointerSrc, shot.take).then((data) => {
      if (!active) return;
      setTelemetry(data);
      continueRender(handle);
    }).catch((error: unknown) => {
      if (active) cancelRender(error instanceof Error ? error : Error(String(error)));
    });
    return () => {
      active = false;
      continueRender(handle);
    };
  }, [handle, shot.take, takeSpec.pointerSrc]);

  const dissolveOpacity = shot.dissolveIn > 0
    ? interpolate(frame, [0, shot.dissolveIn], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : 1;
  const unveilP = shot.unveilIn && shot.unveilIn > 0
    ? interpolate(frame, [0, shot.unveilIn], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : 1;
  // Ease-out quadratic bloom for clean cinematic unveil on Desk Reveal
  const unveilEased = 1 - (1 - unveilP) * (1 - unveilP);
  const opacity = dissolveOpacity * (shot.unveilIn ? 0.08 + 0.92 * unveilEased : 1);
  const scale = shot.unveilIn ? 1.035 - 0.035 * unveilEased : 1;
  const blurPx = shot.unveilIn ? (1 - unveilEased) * 6 : 0;
  return (
    <AbsoluteFill style={{opacity, background: '#000'}}>
      <AbsoluteFill style={{transform: scale !== 1 ? `scale(${scale})` : undefined, filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : undefined}}>
        {telemetry ? (
          <CinematicScreen
            src={staticFile(takeSpec.src)}
            sourceIn={takeSpec.sourceIn}
            playbackRate={takeSpec.playbackRate}
            move={takeSpec.move}
            moves={takeSpec.moves}
            telemetry={telemetry}
          />
        ) : null}
      </AbsoluteFill>
      {shot.callouts && shot.callouts.length > 0 ? <TopCallout cues={shot.callouts} /> : null}
    </AbsoluteFill>
  );
};

const CLOSEUP_CAPTION_Y: Readonly<Record<string, number>> = {
  jobs: 80,
  feynman: 80,
};

const VoiceCaptionLayer: React.FC<{cues: readonly SpeakerCue[]; yPercent?: number}> = ({cues, yPercent}) => {
  const localFrame = useCurrentFrame();
  return <SpeakerCaption cues={cues} fps={FPS} localFrame={localFrame} yPercent={yPercent} />;
};

const ident = SHOTS.find((shot) => shot.kind === 'ident');
const lockup = SHOTS.find((shot) => shot.kind === 'lockup');
if (!ident || !lockup || ident.frames[1] !== lockup.frames[0] ||
    ident.frames[1] - ident.frames[0] !== IDENT.identFrames ||
    lockup.frames[1] - lockup.frames[0] !== IDENT.lockupFrames) {
  throw Error('The finale must be one contiguous ident + lockup matching IDENT durations');
}
const finaleStart = ident.frames[0];

/** Silent 1080p24 picture. Dialogue, SFX and score are mastered and muxed externally. */
export const FeynestLaunchV62: React.FC = () => (
  <AbsoluteFill style={{background: '#000000'}}>
    {SHOTS.map((shot, index) => {
      if (shot.kind === 'ident' || shot.kind === 'lockup') return null;
      const next = SHOTS[index + 1];
      const tail = shot.kind === 'product' && next?.kind === 'product' ? next.dissolveIn : 0;
      if (tail < 0 || tail > DISSOLVE_FRAMES) throw Error(`Invalid product dissolve after ${shot.id}`);
      if (shot.kind === 'product' && shot.dissolveIn > 0) {
        const previous = SHOTS[index - 1];
        if (previous?.kind !== 'product' || previous.frames[1] !== shot.frames[0]) {
          throw Error(`Dissolve into ${shot.id} requires an adjacent preceding product shot`);
        }
      }
      return (
        <Sequence key={shot.id} name={shot.id} from={shot.frames[0]} durationInFrames={shot.frames[1] - shot.frames[0] + tail}>
          {shot.kind === 'product' ? <ProductPicture shot={shot} /> :
            shot.kind === 'clip' ? (
              <FamousClipClean src={staticFile(shot.src)} sourceIn={shot.clipIn / FPS} playbackRate={shot.playbackRate} tag={shot.tag} muted />
            ) : shot.kind === 'card' ? <FilmyIntertitle text={shot.text} chatBox={shot.chatBox} unveilOut={shot.unveilOut} /> : null}
        </Sequence>
      );
    })}

    {/* Synced cinema captions over all 7 speaking famous voices (Jony Ive spans ive + handoff cleanly) */}
    {VOICES.map((voice) => {
      const entry = CAPTIONS[voice.id];
      if (!entry || !entry.cues.length) return null;
      return (
        <Sequence key={`cap-${voice.id}`} name={`caption-${voice.id}`} from={voice.at} durationInFrames={voice.durationFrames}>
          <VoiceCaptionLayer cues={entry.cues} yPercent={CLOSEUP_CAPTION_Y[voice.id]} />
        </Sequence>
      );
    })}

    <Sequence name="Blender ident and lockup" from={finaleStart} durationInFrames={IDENT.identFrames + IDENT.lockupFrames}>
      <BlenderFinale
        src={staticFile(IDENT.src)}
        finalFrameSrc={staticFile(IDENT.stillSrc)}
        markRegion={IDENT.finaleRegion}
        identFrames={IDENT.identFrames}
        lockupFrames={IDENT.lockupFrames}
        brand={IDENT.brand}
        headline={IDENT.headline}
        url={IDENT.url}
      />
    </Sequence>
  </AbsoluteFill>
);
