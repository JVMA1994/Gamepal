import { useEffect, useMemo, useState } from 'react';
import { Text } from 'react-native';

// Subscribe only the readout to avoid re-rendering the world every frame.
export function useSpeed() {
  return useMemo(() => {
    let report: ((kmh: number) => void) | undefined;
    let distance = 0,
      elapsed = 0;
    function sample(meters: number, dt: number) {
      if (!report || dt <= 0) return;
      distance += meters;
      elapsed += dt;
      if (elapsed >= 0.12) {
        report(Math.round((3.6 * distance) / elapsed));
        distance = elapsed = 0;
      }
    }
    sample.subscribe = (update?: typeof report) => {
      report = update;
      distance = elapsed = 0;
    };
    return sample;
  }, []);
}

export function Speedometer({ sample }: { sample: ReturnType<typeof useSpeed> }) {
  const [speed, update] = useState(0);
  useEffect(() => {
    sample.subscribe(update);
    return () => sample.subscribe();
  }, [sample]);
  return (
    <Text
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 59,
        left: 4,
        backgroundColor: '#191631ed',
        borderRadius: 15,
        paddingHorizontal: 13,
        paddingVertical: 5,
        color: '#ffce55',
        fontWeight: '900',
        fontVariant: ['tabular-nums'],
      }}
    >
      {speed} km/h
    </Text>
  );
}
