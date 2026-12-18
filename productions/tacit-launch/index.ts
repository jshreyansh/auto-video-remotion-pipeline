import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FeynestLaunchV62} from './feynest-launch-v62';
import {FPS, WIDTH, HEIGHT, TOTAL_FRAMES} from './v62-timeline';

const FeynestLaunchRoot: React.FC = () => React.createElement(Composition, {
  id: 'FeynestLaunchV62',
  component: FeynestLaunchV62,
  durationInFrames: TOTAL_FRAMES,
  fps: FPS,
  width: WIDTH,
  height: HEIGHT,
});

registerRoot(FeynestLaunchRoot);
