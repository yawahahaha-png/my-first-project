import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {AnimatedTitle} from './components/AnimatedTitle';
import {SpinningBox} from './components/SpinningBox';

export const AnimationDemo = () => {
  const {width, height} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: '#101b2e'}}>
      <ThreeCanvas width={width} height={height} camera={{position: [0, 1, 7], fov: 45}}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 5, 6]} intensity={3} />
        <directionalLight position={[-4, 1, -2]} intensity={1.5} color="#ffbe87" />
        <SpinningBox />
      </ThreeCanvas>
      <AnimatedTitle />
    </AbsoluteFill>
  );
};
