import {Composition} from 'remotion';
import {AnimationDemo} from './AnimationDemo';

export const Root = () => (
  <Composition
    id="AnimationDemo"
    component={AnimationDemo}
    durationInFrames={180}
    fps={30}
    width={1080}
    height={1920}
  />
);
