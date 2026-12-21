import {useCurrentFrame, useVideoConfig} from 'remotion';

export const SpinningBox = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <mesh rotation={[0.3, (frame / fps) * 0.7, 0.15]}>
      <boxGeometry args={[2.2, 2.2, 2.2]} />
      <meshStandardMaterial color="#68c8ee" metalness={0.25} roughness={0.3} />
    </mesh>
  );
};
