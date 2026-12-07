// Registers the video chosen by the VIDEO env var (render.command asks). Story = src/videos/<VIDEO>/.
import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
import * as storyLook from '@story/look';
const fpsOut = (storyLook as any).OUT_FPS ?? 30;
const durOut = Math.round(TOTAL * (fpsOut / 30));
export const Root = () => (<>
  <Composition id="Video" component={Video} durationInFrames={durOut} fps={fpsOut} width={1080} height={1920} />
  <Composition id="Preview" component={Video} durationInFrames={durOut} fps={fpsOut} width={540} height={960} />
</>);
