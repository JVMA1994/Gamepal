import React, { memo } from 'react';
import { ImageBackground } from 'react-native';
import { axes, upright } from '../games/cue/roll';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
  Text as Label,
} from 'react-native-svg';
import { ink, legal, pockets, rules, spots, type Frame, type Ball, type Game } from '../games/cue/frame';
import type { preview } from '../games/cue/aim';
export const viewW = 1100,
  viewH = 600;

const Surface = memo(function Surface({ game }: { game: Game }) {
  const snooker = game === 'snooker',
    h = rules[game].pocket;
  return (
    <>
      <Defs>
        <LinearGradient id="rail" x1="0" y1="0" x2="0" y2="100%">
          {['#07261e', '#23694c', '#43976c', '#14754d', '#0f6140', '#053927'].map((stopColor, i) => (
            <Stop key={i} offset={[0, 0.1, 0.18, 0.32, 0.77, 1][i]} stopColor={stopColor} />
          ))}
        </LinearGradient>
        <RadialGradient id="liner" cx="49%" cy="58%" rx="58%" ry="62%">
          <Stop stopColor="#010204" />
          <Stop offset=".63" stopColor="#09090c" />
          <Stop offset=".78" stopColor="#32262a" />
          <Stop offset=".87" stopColor="#100e0e" />
          <Stop offset="1" stopColor="#694535" />
        </RadialGradient>
        <RadialGradient id="contact">
          <Stop stopColor="#02110c" stopOpacity=".88" />
          <Stop offset=".69" stopColor="#011710" stopOpacity=".59" />
          <Stop offset="1" stopColor="#041c14" stopOpacity="0" />
        </RadialGradient>
        <LinearGradient id="gilt" x1="0" y1="0" x2="100%" y2="40%">
          <Stop stopColor="#9c6730" />
          <Stop offset=".48" stopColor="#ffe6a6" />
          <Stop offset="1" stopColor="#ac6c32" />
        </LinearGradient>
        <LinearGradient id="stick" x1="0" y1="0" x2="0%" y2="100%">
          <Stop stopColor="#a06735" />
          <Stop offset=".38" stopColor="#fff0bd" />
          <Stop offset="1" stopColor="#ae7146" />
        </LinearGradient>
        <RadialGradient id="shade" cx="36%" cy="29%" rx="67%" ry="72%">
          <Stop stopColor="white" stopOpacity=".29" />
          <Stop offset=".46" stopColor="white" stopOpacity="0" />
          <Stop offset=".8" stopColor="#060614" stopOpacity=".13" />
          <Stop offset="1" stopColor="#080717" stopOpacity=".6" />
        </RadialGradient>
      </Defs>
      {[0, 1].map((i) => (
        <G key={i} transform={i ? 'translate(1000 500) rotate(180)' : undefined}>
          {[
            [0, 0, 0],
            [1000, 0, 90],
            [500, 0, 0],
          ].map(([x, y, angle]) => (
            <G key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
              <Path
                d={`M10 -22 H${500 - h - 7} Q${500 - h - 1} -5 ${500 - h + 2} -4 L${500 - h - 4} 0 H${h + 5} Q${h - 1} 0 10 -22Z`}
                fill="url(#rail)"
                stroke="#0c342a"
                strokeWidth="1.2"
              />
              {[125, 250, 375].map((a) => (
                <Path
                  key={a}
                  d={`M${a} -40 l4.8 5 -4.8 5 -4.8 -5Z`}
                  fill="#fff4ce"
                  stroke="#5d3726"
                  strokeWidth=".9"
                />
              ))}
            </G>
          ))}
          <Path
            d="M969 -47 H1000 Q1047 -47 1047 0 V31 H1022 V0 Q1022 -22 1000 -22 H969Z"
            stroke="#372324"
            strokeWidth="1.5"
            fill="url(#gilt)"
          />
          <Path d="M971 -42 H1000 Q1042 -42 1042 0 V29" stroke="#fff4bb" strokeWidth="1.4" fill="none" />
          <Path
            d="M-47 31 V0 Q-47 -47 0 -47 H31 V-22 H0 Q-22 -22 -22 0 V31Z M468 -47 H532 V-22 H468Z"
            stroke="#372324"
            strokeWidth="1.5"
            fill="url(#gilt)"
          />
          <Path
            d="M-42 29 V0 Q-42 -42 0 -42 H29 M472 -42 H528"
            stroke="#fff4bb"
            strokeWidth="1.4"
            fill="none"
          />
          {[
            [24, -34],
            [-34, 24],
            [477, -34],
            [523, -34],
            [976, -34],
            [1034, 24],
          ].map(([x, y]) => (
            <Circle key={x} cx={x} cy={y} r={2.25} fill="#704224" stroke="#f6c976" />
          ))}
        </G>
      ))}
      {pockets.map(({ x, y }, i) => (
        <G key={i} transform={`translate(${x} ${y})`}>
          <Circle r={h + 3} stroke="#241611" strokeWidth={1.8} fill="#583c30" />
          <Circle r={h + 1} fill="url(#liner)" />
          <Path
            d={`M${-h * 0.72} ${h * 0.68} Q0 ${h * 1.24} ${h * 0.72} ${h * 0.68}`}
            stroke="#bd9070"
            opacity=".57"
            strokeWidth="1"
            fill="none"
          />
        </G>
      ))}
      <Label x={500} y={539} fill="#42211b" fontWeight="bold" fontSize={10} textAnchor="middle">
        ROSIE
      </Label>
      <Path
        d={snooker ? 'M205 1V499 M205 168 A82 82 0 0 0 205 332' : 'M250 1V499'}
        fill="none"
        stroke="#f6f7ce"
        strokeOpacity=".57"
        strokeWidth={1.65}
        strokeDasharray={snooker ? undefined : '7 6'}
      />
      {(snooker ? spots : [{ x: 750, y: 250 }]).map((q, i) => (
        <Circle key={i} cx={q.x} cy={q.y} r={2.4} fill="#c6d4ae" />
      ))}
    </>
  );
});
export type VisibleBall = Ball & { drop?: number };
// Orthographic projection of a white cap above the stripe. Its circular edge becomes
// an ellipse clipped at the visible horizon of the sphere.
function cap(z: number) {
  if (z <= -0.8) return '';
  const d = Math.sqrt(Math.max(0, 1 - z * z)),
    x = 0.6 * d;
  if (z >= 0.8) return `M${x} -.8 a${0.8 * z} .8 0 1 0 0 1.6 a${0.8 * z} .8 0 1 0 0 -1.6`;
  const a = 0.6 / d,
    b = Math.sqrt(Math.max(0, 1 - a * a));
  return `M${a} ${-b} A1 1 0 0 1 ${a} ${b} A${Math.max(0.0001, 0.8 * Math.abs(z))} .8 0 ${z > 0 ? 1 : 0} ${z > 0 ? 1 : 0} ${a} ${-b}Z`;
}
const deg = (x: number, y: number) => (Math.atan2(y, x) * 180) / Math.PI;

const Marble = memo(
  function Marble({ b, game, moving }: { b: VisibleBall; game: Game; moving: boolean }) {
    const r = rules[game].radius,
      c = ink(game, b.id),
      stripe = game === 'pool' && b.id > 8;
    const basis = axes(b.rotation ?? upright);
    const [nx, ny, nz] = basis[2],
      [sx, sy, sz] = basis[1];
    const side = nz < 0 ? -1 : 1;
    const rotate = deg(nx * side, ny * side);
    const face = moving ? Math.abs(nz) : 1;
    const markings = moving
      ? `rotate(${rotate}) translate(${Math.min(0.84, Math.hypot(nx, ny))} 0) scale(${face} 1) rotate(${deg(basis[0][0], basis[0][1]) - rotate})`
      : undefined;
    return (
      <G transform={`translate(${b.x} ${b.y}) scale(${r * (1 - (b.drop ?? 0))})`}>
        <Ellipse cy=".29" cx=".12" rx="1.34" ry="1.19" fill="url(#contact)" />
        <Circle r="1" fill={c} />
        {stripe &&
          (moving ? (
            <G transform={`rotate(${deg(sx, sy)})`}>
              {sz > -0.8 && <Path d={cap(sz)} fill="#fff8ef" />}
              {sz < 0.8 && <Path d={cap(-sz)} transform="rotate(180)" fill="#fff8ef" />}
            </G>
          ) : (
            <Path d="M-.8 -.6 A1 1 0 0 1 .8 -.6 Z M-.8 .6 A1 1 0 0 0 .8 .6 Z" fill="#fff8ef" />
          ))}
        {game === 'pool' && b.id !== 0 && face > 0.15 && (
          <G transform={markings}>
            <Circle r=".51" fill="#fffdf3" />
            <Label
              fontSize={b.id > 9 ? 7.7 : 9.2}
              transform="scale(.09)"
              y={3.1}
              fill="#1b1415"
              textAnchor="middle"
              fontWeight="bold"
            >
              {b.id}
            </Label>
          </G>
        )}
        {(!b.id || game === 'snooker') &&
          basis.map(([x, y, z], i) => {
            if (Math.abs(z) < 0.13) return null;
            const sign = Math.sign(z);
            return (
              <G
                key={i}
                transform={`rotate(${deg(sign * x, sign * y)}) translate(${0.96 * Math.hypot(x, y)} 0)`}
              >
                <Ellipse
                  rx={0.11 * Math.abs(z)}
                  ry=".11"
                  fill={b.id ? '#fffadc' : '#bb3039'}
                  opacity={b.id ? 0.34 : 0.91}
                />
              </G>
            );
          })}
        <Circle r="1" fill="url(#shade)" />
        <Path
          d="M-.68 -.41 Q-.47 -.86 .02 -.8 Q.2 -.7 .04 -.59 Q-.35 -.67 -.57 -.34Z"
          fill="#fff"
          opacity=".65"
        />
        <Ellipse cx="-.34" cy="-.51" rx=".16" ry=".086" fill="white" opacity=".93" />
        <Path d="M.4 .72 Q.76 .51 .79 .16" fill="none" stroke="white" opacity=".24" strokeWidth=".075" />
      </G>
    );
  },
  (a, b) =>
    a.game === b.game &&
    a.moving === b.moving &&
    a.b.x === b.b.x &&
    a.b.y === b.b.y &&
    a.b.drop === b.b.drop &&
    a.b.rotation === b.b.rotation,
);
export function Cloth({
  width,
  height,
  frame,
  balls,
  angle,
  guide,
  pull,
  show,
  placing,
}: {
  width: number;
  height: number;
  frame: Frame;
  balls: VisibleBall[];
  angle: number;
  guide?: ReturnType<typeof preview>;
  pull: number;
  show: boolean;
  placing: boolean;
}) {
  const f = frame,
    cue = balls.find((b) => !b.id),
    r = rules[f.game].radius;
  const ghost = show && cue ? guide : undefined,
    b = ghost?.hit;
  const valid = !b || legal(f, b.id);
  return (
    <ImageBackground
      source={require('../../assets/boards/rosie.jpg')}
      resizeMode="stretch"
      style={{ width, height }}
    >
      <Svg width={width} height={height} viewBox="-50 -50 1100 600">
        <Surface game={f.game} />
        {placing &&
          (f.game === 'snooker' ? (
            <Path d="M205 168 A82 82 0 0 0 205 332Z" stroke="#f3cc7d" strokeWidth={3} fill="#ffcf6640" />
          ) : (
            !f.shots && (
              <Rect x={0} y={0} width={250} height={500} fill="#ffcf6633" stroke="#f3cc7d" strokeWidth={2} />
            )
          ))}
        {ghost && cue && !placing && (
          <>
            <Path
              d={'M' + ghost.path.map((p) => p.x + ' ' + p.y).join(' L')}
              fill="none"
              stroke="#ffffee"
              strokeWidth="2.3"
              strokeDasharray="8 5"
            />
            <Circle
              cx={ghost.x}
              cy={ghost.y}
              r={r}
              stroke={valid ? 'white' : '#ff9977'}
              fill="#ffffff22"
              strokeWidth={2}
            />
            {b && ghost.out && (
              <Line
                x1={b.x}
                y1={b.y}
                x2={b.x + ghost.out.x * 8 * r}
                y2={b.y + ghost.out.y * 8 * r}
                stroke={valid ? '#ffe8ab' : '#ff8868'}
                strokeWidth={3}
              />
            )}
            <G
              transform={`translate(${cue.x} ${cue.y}) rotate(${(angle * 180) / Math.PI}) translate(${-r - pull} 0)`}
            >
              <Path d="M-490 -5 L-3 1 V8 L-490 18Z" fill="#02100c" opacity=".34" />
              <Path
                d="M -490 -9 L -3 -3 V 3 L -490 9 Z"
                fill="url(#stick)"
                stroke="#563121"
                strokeWidth="1"
              />
              <Path d="M-490 -9 L-268 -6 L-220 0 L-268 6 L-490 9Z" fill="#2c1720" />
              <Path d="M-486 -6 L-268 -4 L-238 0 L-268 -1 L-486 -2Z" fill="#995642" />
              <Path d="M-486 4 L-305 1 L-268 4 L-486 7Z" fill="#703724" />
              {[-272, -280, -310].map((x) => (
                <Rect key={x} x={x} y={-6} width={4} height={12} fill="#efb961" />
              ))}
              <Rect x={-6} y={-3.3} width={6} height={6.6} fill="#5fd1e8" />
            </G>
          </>
        )}
        {balls.map((b) => (
          <Marble
            key={b.id}
            b={b}
            game={f.game}
            moving={!!b.rotation && !show && frame.winner === undefined}
          />
        ))}
        {placing && cue && (
          <Circle cx={cue.x} cy={cue.y} r={r + 10} stroke="#ffcf66" strokeWidth={4} fill="none" />
        )}
      </Svg>
    </ImageBackground>
  );
}
