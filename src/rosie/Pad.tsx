import { useRef, useCallback, type ReactNode } from 'react';
import { Platform, View, type GestureResponderEvent, type PointerEvent } from 'react-native';
import type { Point } from '../games/cue/frame';

type Phase = 'start' | 'move' | 'end' | 'cancel';

// A single captured pointer continues to pull even beyond the edge of the table.
export function Pad({
  width,
  height,
  onPoint,
  children,
  label,
  disabled,
}: {
  width: number;
  height: number;
  onPoint: (p: Point, phase: Phase) => void;
  children: ReactNode;
  label: string;
  disabled?: boolean;
}) {
  const pointer = useRef<number | undefined>(undefined);
  const captureNode = useCallback((node: unknown) => {
    if (!node) pointer.current = undefined;
  }, []);
  function native(e: GestureResponderEvent, phase: Phase) {
    const { locationX: x, locationY: y } = e.nativeEvent;
    onPoint({ x, y }, phase);
  }
  function web(e: PointerEvent, phase: Phase) {
    const el = e.currentTarget as unknown as HTMLElement;
    const { pointerId, clientX, clientY } = e.nativeEvent;
    if (phase === 'start') {
      if (e.nativeEvent.button !== 0 || pointer.current !== undefined) return;
      el.setPointerCapture(pointerId);
      pointer.current = pointerId;
    }
    if (pointer.current !== pointerId) return;
    if (phase === 'cancel' || phase === 'end') pointer.current = undefined;
    const rect = el.getBoundingClientRect();
    onPoint({ x: clientX - rect.left, y: clientY - rect.top }, phase);
  }
  return (
    <View style={{ width, height }}>
      <View pointerEvents="none" style={{ width, height }}>
        {children}
      </View>
      {!disabled && (
        <View
          accessibilityLabel={label}
          style={{ position: 'absolute', width, height, ...{ touchAction: 'none' } }}
          {...(Platform.OS === 'web'
            ? {
                onPointerDown: (e: PointerEvent) => web(e, 'start'),
                onPointerMove: (e: PointerEvent) => web(e, 'move'),
                onPointerUp: (e: PointerEvent) => web(e, 'end'),
                onPointerCancel: (e: PointerEvent) => web(e, 'cancel'),
                onLostPointerCapture: (e: PointerEvent) => web(e, 'cancel'),
                ref: captureNode,
              }
            : {
                onStartShouldSetResponder: () => true,
                onResponderGrant: (e: GestureResponderEvent) => native(e, 'start'),
                onResponderMove: (e: GestureResponderEvent) => native(e, 'move'),
                onResponderRelease: (e: GestureResponderEvent) => native(e, 'end'),
                onResponderTerminate: (e: GestureResponderEvent) => native(e, 'cancel'),
              })}
        />
      )}
    </View>
  );
}
