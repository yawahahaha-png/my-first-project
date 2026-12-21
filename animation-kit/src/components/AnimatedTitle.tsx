import {Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const AnimatedTitle = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <Interactive.Div
      name="动画标题"
      style={{
        position: 'absolute',
        top: 180,
        left: 80,
        right: 80,
        fontFamily: 'sans-serif',
        fontSize: 76,
        fontWeight: 700,
        textAlign: 'center',
        color: '#f4f7ff',
        opacity: interpolate(frame, [0, fps], [0, 1], {extrapolateRight: 'clamp'}),
        translate: interpolate(frame, [0, fps], ['0px 36px', '0px 0px'], {extrapolateRight: 'clamp'}),
      }}
    >
      开始制作动画
    </Interactive.Div>
  );
};
