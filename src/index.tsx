import {registerRoot, Composition} from "remotion";
import { MangaVideo, DURATION_FRAMES as MANGA_FRAMES, FPS as MANGA_FPS } from "./manga-video-pdf";
import { TutorialVideo, DURATION_FRAMES as TUTORIAL_FRAMES, FPS as TUTORIAL_FPS } from "./inference-video";

registerRoot(() => (
  <>
    <Composition
      id="MangaVideoPDF"
      component={MangaVideo}
      durationInFrames={MANGA_FRAMES}
      fps={MANGA_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="InferenceTutorial"
      component={TutorialVideo}
      durationInFrames={TUTORIAL_FRAMES}
      fps={TUTORIAL_FPS}
      width={1080}
      height={1920}
    />
  </>
));