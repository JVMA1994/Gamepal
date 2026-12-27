import { memo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  G,
  Line,
  Path,
  Polygon,
  RadialGradient,
  Rect,
  Stop,
  Text as Label,
} from 'react-native-svg';
import { radial, sectors, type Point } from '../games/darts/board';
import { distance, impact, sample, type Flight } from '../games/darts/flight';
import { cream } from './controls';

export const Surround = memo(function Surround({ setup }: { setup: boolean }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
        <Defs>
          <RadialGradient id="warm" cx="50%" cy="30%" rx="65%" ry="85%">
            <Stop stopColor="#ac6335" />
            <Stop offset=".53" stopColor="#50271e" />
            <Stop offset="1" stopColor="#100e13" />
          </RadialGradient>
        </Defs>
        <Rect width={1200} height={600} fill="url(#warm)" />
        {Array.from({ length: 60 }, (_, i) => (
          <G key={i} opacity={0.54}>
            <Rect x={i * 20} width={5} height={600} fill="#0c0608" />
            <Rect x={i * 20 + 5} width={1.5} height={600} fill="#db8653" opacity={0.43} />
          </G>
        ))}
        {!setup && (
          <G>
            <Circle cx={600} cy={300} r={317} fill="#170f12" stroke="#c78b46" strokeWidth={2} />
            <Circle cx={600} cy={300} r={307} fill="#0b2825" />
            <Circle cx={600} cy={300} r={302} fill="none" stroke="#926e43" strokeWidth={1.3} />
          </G>
        )}
      </Svg>
    </View>
  );
});
export const Face = memo(function Face({ size }: { size: number }) {
  return (
    <View style={{ width: size, height: size }}>
      <Image
        source={require('../../assets/boards/darts.jpg')}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
      <Svg style={StyleSheet.absoluteFill} width={size} height={size} viewBox="-230 -230 460 460">
        {sectors.map((number, i) => {
          const { x, y } = radial(i, 193);
          return (
            <Label key={i} x={x} y={-y + 8} fontSize={23} fontWeight="700" textAnchor="middle" fill={cream}>
              {number}
            </Label>
          );
        })}
      </Svg>
    </View>
  );
});

// Project a tapered shaft and four fins along the instantaneous velocity.
// The camera is slightly off axis so the flights stay visible near the bull.
function Dart({
  flight: f,
  t,
  color,
  stuck = false,
}: {
  flight: Flight;
  t: number;
  color: string;
  stuck?: boolean;
}) {
  const p = sample(f, t);
  const project = (back: number, right = 0, up = 0) => {
    const scale = (distance + 2500) / (2500 + p.z - back);
    // Track the starting hand horizontally, keeping the board plane fixed.
    const depth = Math.max(0, 1 - p.z / distance);
    return {
      x: (1 - 0.25 * depth) * p.x + scale * (right - (back * p.vx) / p.vz) + 0.215 * back,
      y: -scale * (p.y - (back * p.vy) / p.vz + up),
    };
  };
  const tip = project(0),
    tail = project(145);
  const roll = 1.11 + t * 5.1;
  const section = (back: number, r: number, a: number) => {
    const x = r * Math.cos(a + roll),
      y = r * Math.sin(a + roll);
    return project(back + (x * p.vx) / p.vz + (y * p.vy) / p.vz, x, y);
  };
  const coords = (points: Point[]) => points.map((p) => p.x.toFixed(2) + ',' + p.y.toFixed(2)).join(' ');
  const shaft = (a: number, b: number, w: number, col: string) => {
    const v = project(a),
      u = project(b);
    return (
      <Line
        x1={v.x}
        y1={v.y}
        x2={u.x}
        y2={u.y}
        stroke={col}
        strokeWidth={(w * (distance + 2500)) / (2500 + p.z)}
        strokeLinecap="round"
      />
    );
  };
  return (
    <G>
      {stuck && (
        <Line
          x1={tip.x}
          y1={tip.y}
          x2={tail.x + 7}
          y2={tail.y + 11}
          stroke="#160b08"
          strokeOpacity=".38"
          strokeWidth={7}
          strokeLinecap="round"
        />
      )}
      <Circle cx={tip.x} cy={tip.y} r={2.6} fill="#160e10" stroke="#fff3ca" strokeWidth={0.7} />
      {shaft(0, 31, 1.9, '#b4c0cd')}
      {shaft(27, 85, 8, '#231e24')}
      {shaft(29, 84, 6, '#dfaf5d')}
      {shaft(30, 83, 2.2, '#fff2ba')}
      {[33, 45, 65, 77].map((k) => (
        <G key={k}>{shaft(k, k + 0.3, 4.5, '#584334')}</G>
      ))}
      {shaft(85, 142, 4, '#191922')}
      {shaft(85, 142, 1.6, '#eae3d7')}
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2;
        return (
          <G key={i}>
            <Polygon
              points={coords([project(95), section(118, 16, a), section(136, 17, a), project(149)])}
              fill={color}
              stroke="#21191a"
              strokeWidth={0.8}
            />
            <Polygon
              points={coords([project(95), section(118, 16, a), section(127, 16, a), project(140)])}
              fill={i % 2 ? '#220e15' : '#fffbec'}
              opacity={i % 2 ? 0.39 : 0.48}
            />
            <Polygon
              points={coords([project(114), section(127, 12, a), section(130, 12, a), project(132)])}
              fill="#fff4dc"
            />
          </G>
        );
      })}
    </G>
  );
}

export function Throws({
  size,
  held,
  moving,
  stuck,
  color,
  preview,
}: {
  size: number;
  held?: Flight;
  moving?: { flight: Flight; t: number };
  stuck: Flight[];
  color: string;
  preview: boolean;
}) {
  const reticle = held && preview ? impact(held) : undefined;
  return (
    <Svg width={size} height={size} style={StyleSheet.absoluteFill} viewBox="-230 -230 460 460">
      {stuck.map((flight, i) => (
        <Dart key={i} flight={flight} t={flight.duration} color={color} stuck />
      ))}
      {moving && <Dart flight={moving.flight} t={moving.t} color={color} />}
      {held && <Dart flight={held} t={0} color={color} />}
      {reticle && (
        <G transform={'translate(' + reticle.x + ' ' + -reticle.y + ')'}>
          <Circle r={10} stroke="#0b1218" strokeWidth={3} fill="none" />
          <Circle r={10} stroke="#fff8b0" strokeWidth={1.6} fill="none" />
          <Path d="M-15 0 H-6 M6 0 H15 M0 -15 V-6 M0 6 V15" stroke="white" strokeWidth={1.6} />
          <Circle r={1.6} fill="white" stroke="#141212" strokeWidth={0.8} />
        </G>
      )}
    </Svg>
  );
}
