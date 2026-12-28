import { useRef, useState } from 'react';
import { Pressable } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

export function useCameraLock() {
  const enabled = useRef(false);
  const dragging = useRef(false);
  const [locked, setLocked] = useState(false);
  const toggle = () => {
    enabled.current = !enabled.current;
    setLocked(enabled.current);
  };
  return { enabled, dragging, locked, toggle };
}

export function CameraLock({ locked, toggle }: ReturnType<typeof useCameraLock>) {
  const ink = locked ? '#191838' : '#fff8df';
  return (
    <Pressable accessibilityRole="switch" accessibilityLabel="Lock camera behind player"
      accessibilityState={{ checked: locked }} onPress={toggle}
      style={{ width: 44, height: 44, alignSelf: 'center', alignItems: 'center', justifyContent: 'center',
        marginBottom: 10, borderRadius: 16, backgroundColor: locked ? '#ffc950' : '#191838ee',
        borderWidth: 1, borderColor: locked ? '#ffe8a1' : '#a499d6' }}>
      <Svg width={26} height={26} viewBox="0 0 24 24">
        <Path d={locked ? 'M7 11V8a5 5 0 0 1 10 0v3' : 'M7 11V8a5 5 0 0 1 10 0'}
          stroke={ink} strokeWidth={2.4} strokeLinecap="round" fill="none" />
        <Rect x={3.5} y={10} width={17} height={12} rx={3} fill={ink} />
        <Path d="M12 15v2.5" stroke={locked ? '#ffc950' : '#191838'} strokeWidth={2.6} strokeLinecap="round" />
      </Svg>
    </Pressable>
  );
}
