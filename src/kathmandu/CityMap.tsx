import { stairAt, stairPath } from './ascent';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as Label } from 'react-native-svg';
import { destinations, streetRoute, gateZ, palaceZ, circleZ } from './avenue';
import { heritageStops, maru, alleys, plaza, buildings, monuments, stalls } from './oldTown';
import { canWalk, center, type Point } from './hill';
import { dusk } from '../lounge/Dusk';

type Place = Point & { name: string; local?: string };
export const hillStop = { name: 'Swayambhunath', local: 'स्वयम्भूनाथ', x: 1.48, z: center + 26 };
const places: Place[] = [
  maru,
  hillStop,
  destinations[0],
  ...heritageStops.slice(1),
  destinations[1],
  ...destinations.slice(2 + heritageStops.length),
];
const cityPins = [
  hillStop,
  destinations[0],
  heritageStops[1],
  maru,
  destinations[1],
  destinations.find((d) => d.name === 'Soltini Casino')!,
  destinations.at(-1)!,
];
const ink = '#10182a',
  paper = '#fff3d6',
  gold = '#ffc768',
  water = '#235368';
const marks = [
  'Swayambhu',
  'Bus stop',
  'Bishnumati',
  'Basantapur',
  'King Mahendra',
  'Soltini',
  'Narayanhiti',
];
const detail = [
  'Durbar Square',
  'Bridge',
  'Maju Dega',
  'Kasthamandap',
  'Kumari Ghar',
  'Jagannath',
  'Hanuman Dhoka',
  'Taleju',
  'Tower',
];

export function CityMap({
  player,
  ride,
  visit,
  close,
}: {
  player: Point;
  ride: boolean;
  visit: (d: Place) => void;
  close: () => void;
}) {
  const { width, height } = useWindowDimensions(),
    narrow = width < 590;
  const [size, measure] = useState({ width: 0, height: 0 });
  const [query, setQuery] = useState('');
  const [selected, choose] = useState<Place>(
    player.x > 32 && player.z > 145 && player.z < 221 ? hillStop : maru,
  );
  const [local, zoom] = useState(player.x > 32 && player.z > 145 && player.z < 221);
  const results = places.filter((d) =>
    (d.name + ' ' + (d.local ?? '')).toLowerCase().includes(query.trim().toLowerCase()),
  );
  const route = useMemo(() => {
    const side = Math.sign(player.x - stairAt(-player.z).x) || 1;
    if (player.z < 0 && selected === hillStop) return [player, ...stairPath(player.z, side, true), hillStop];
    const start = player.z < 0 ? destinations[0] : player;
    const points = streetRoute(start, selected === hillStop ? destinations[0] : selected, canWalk);
    if (player.z < 0) points.unshift(player, ...stairPath(player.z, side, false), start);
    if (selected === hillStop) points.push(...stairPath(0, 1, true), hillStop);
    return points;
  }, [player, selected]);
  const px = (z: number) => (local ? 44 + (z - 146) * 5.3 : 37 + (z - center) * 0.69);
  const py = (x: number) => (local ? 21 + (x - 33) * 3.39 : 92 + x * 1.16);
  const w = local ? 506 : 550,
    h = local ? 312 : 260;
  const scale = Math.min(size.width / w, size.height / h);
  const pins = local ? heritageStops : cityPins;
  const go = (d: Place) => visit(d);
  const path = route.map((p, i) => (i ? 'L' : 'M') + px(p.z) + ' ' + py(p.x)).join(' ');

  const caption = ride ? 'Ride' : 'Walk';
  return (
    <View
      accessibilityViewIsModal
      style={[
        styles.card,
        {
          width: Math.min(width * 0.965, 1110),
          height: Math.min(height * 0.95, 620),
          flexDirection: narrow ? 'column-reverse' : 'row',
        },
      ]}
    >
      <View style={[styles.list, narrow ? { height: '45%' } : { width: Math.min(width * 0.34, 318) }]}>
        <TextInput
          accessibilityLabel="Search places"
          placeholder="Search places"
          placeholderTextColor="#c2b9d2"
          style={styles.input}
          value={query}
          onChangeText={(s) => {
            setQuery(s);
            const first = places.find((d) =>
              (d.name + ' ' + (d.local ?? '')).toLowerCase().includes(s.trim().toLowerCase()),
            );
            if (first && s.trim()) {
              choose(first);
              zoom(first.x > 32 && first.z >= 146);
            }
          }}
        />
        <ScrollView keyboardShouldPersistTaps="handled">
          {!results.length && <Text style={styles.name}>No places found</Text>}
          {results.map((d) => (
            <Pressable
              key={d.name}
              accessibilityRole="button"
              accessibilityLabel={d.name}
              style={[styles.row, d === selected && { backgroundColor: '#443755' }]}
              onPress={() => go(d)}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{d.name}</Text>
                {d.local && <Text style={styles.local}>{d.local}</Text>}
              </View>
              <Text style={styles.distance}>{Math.round(Math.hypot(player.x - d.x, player.z - d.z))} m</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
      <View style={{ flex: 1, padding: 7 }}>
        <View style={styles.top}>
          <Pressable accessibilityRole="button" onPress={() => zoom(!local)} style={styles.toggle}>
            <Text style={styles.name}>{local ? 'City map' : 'Square map'}</Text>
          </Pressable>
          {width > 670 && (
            <Text
              style={[styles.name, { fontFamily: 'Lilita', fontSize: 18, alignSelf: 'center', color: gold }]}
            >
              {local ? 'Basantapur' : 'Kathmandu'}
            </Text>
          )}
          <Pressable accessibilityRole="button" onPress={close} style={styles.toggle}>
            <Text style={styles.name}>Close</Text>
          </Pressable>
        </View>
        <View style={{ flex: 1, overflow: 'hidden' }} onLayout={(e) => measure(e.nativeEvent.layout)}>
          <Svg width="100%" height="100%" viewBox={'0 0 ' + w + ' ' + h}>
            <Rect width={w} height={h} fill={ink} />
            {Array.from({ length: 12 }, (_, i) => (
              <Path
                key={i}
                d={'M0 ' + i * 28 + 'h550M' + i * 48 + ' 0v312'}
                stroke="#1c2435"
                strokeWidth={1}
              />
            ))}
            {!local && (
              <>
                {Array.from({ length: 23 }, (_, i) =>
                  [-1, 1].map((s) => {
                    const z = 20 + 10 * i;
                    return s === 1 && (z === 90 || z === 170) ? null : (
                      <Rect
                        key={i + ',' + s}
                        x={px(z) - 3}
                        y={py(17 * s) - 5}
                        width={6}
                        height={11}
                        fill="#514153"
                      />
                    );
                  }),
                )}
                <Path
                  d={'M' + px(90) + ' 92V' + py(45) + 'H' + px(136) + 'V' + py(65) + 'H' + px(146)}
                  stroke="#807065"
                  fill="none"
                  strokeWidth={7}
                />
                <Path d={'M' + px(170) + ' 92V' + py(34)} stroke="#807065" strokeWidth={7} />

                {[48, 60, 72, 84].map((r) => (
                  <Circle
                    key={r}
                    cx={px(center)}
                    cy={py(0)}
                    fill="#193534"
                    stroke="#33524a"
                    r={r}
                    opacity={0.6}
                  />
                ))}
                <Rect x={px(110)} y={py(18)} width={12} height={148} fill={water} />
                <Rect x={px(gateZ)} y={py(-36)} width={43} height={83} fill="#234538" />
                <Rect x={px(palaceZ) - 11} y={py(-20)} width={18} height={46} fill="#aa7156" />
                <Path
                  d={
                    'M' +
                    px(center) +
                    ' 92' +
                    stairPath(center, 0, false)
                      .map((p) => 'L' + px(p.z) + ' ' + py(p.x))
                      .join(' ') +
                    'H' +
                    px(palaceZ)
                  }
                  stroke="#71685d"
                  strokeWidth={10}
                />
                <Path
                  d={'M' + px(0) + ' 92H' + px(palaceZ)}
                  stroke="#dabd86"
                  strokeWidth={1.3}
                  strokeDasharray="6 3"
                />
                <Circle cx={px(circleZ)} cy={92} r={9} fill="#213942" stroke="#978873" strokeWidth={4} />
                {destinations
                  .filter((d) => d.z > 250 && d.z < 410)
                  .map((d) => (
                    <Rect key={d.name} x={px(d.z) - 6} y={py(d.x) - 5} width={12} height={9} fill="#975b4d" />
                  ))}
                <Label x={px(309)} y={155} fill={paper} fontSize={13} textAnchor="middle">
                  DURBAR MARG
                </Label>
              </>
            )}
            {[...alleys, plaza].map(([x, z, u, v], i) => (
              <Rect
                key={i}
                x={px(z)}
                y={py(x)}
                width={px(v) - px(z)}
                height={py(u) - py(x)}
                fill="#665449"
                stroke="#a08967"
                strokeWidth={0.65}
              />
            ))}
            {[...buildings, ...monuments].map(([x, z, a, b], i) => (
              <Rect
                key={i}
                x={px(z - b / 2)}
                y={py(x - a / 2)}
                width={px(b) - px(0)}
                height={py(a) - py(0)}
                fill={i < buildings.length ? '#3b2d34' : '#994a36'}
                stroke="#c98957"
                strokeWidth={1.1}
              />
            ))}
            {local &&
              monuments.map(([x, z, a, b, n]) => (
                <G key={x} transform={'translate(' + px(z) + ' ' + py(x) + ')'}>
                  {Array.from({ length: n }, (_, i) => (
                    <Rect
                      key={i}
                      x={-a * (2.17 - 0.52 * i)}
                      y={-b * (1.37 - 0.33 * i)}
                      width={a * (4.34 - 1.04 * i)}
                      height={b * (2.74 - 0.66 * i)}
                      fill="#663532"
                      stroke={gold}
                      strokeWidth={0.9}
                    />
                  ))}
                  <Circle r={2.2} fill={gold} />
                </G>
              ))}
            {local &&
              stalls.map(([x, z]) => <Circle key={x + ',' + z} cx={px(z)} cy={py(x)} r={4} fill="#f89b52" />)}
            <G transform={'translate(' + (w - 26) + ' 27)'}>
              <Path d="M0 -11 L6 7 L0 4 L-6 7 Z" fill={gold} />
              <Label y={20} textAnchor="middle" fontSize={12} fill={paper}>
                N
              </Label>
            </G>
            {path && (
              <Path d={path} stroke={gold} strokeWidth={local ? 4 : 3} strokeLinejoin="round" fill="none" />
            )}
            {pins.map((d, i) => {
              if (local && i === 1) return null;
              const x = px(d.z),
                y = py(d.x),
                label = local ? detail[i] : marks[i];
              const offset = (local ? [0, 0, 0, 3, 0, 0, 4, 6, 16] : [0, -2, -52, 0, -2, -8, 0])[i];
              const dy = (local ? [-16, 0, 21, 23, -17, -16, 21, -17, 19] : [-18, -18, 6, 24, 33, -22, -17])[
                i
              ];
              const tx = Math.max(label.length * 3.7, Math.min(w - label.length * 3.7, x + offset));
              return (
                <G key={d.name}>
                  <Circle
                    cx={x}
                    cy={y}
                    r={7}
                    fill={selected.name === d.name ? gold : '#d05b3c'}
                    stroke={paper}
                    strokeWidth={1.5}
                  />
                  <Rect
                    x={tx - label.length * 3.7}
                    y={y + dy - 11}
                    width={label.length * 7.4}
                    height={16}
                    rx={4}
                    fill={ink}
                    opacity={0.94}
                  />
                  <Label
                    x={tx}
                    y={y + dy + 1}
                    textAnchor="middle"
                    fontSize={12}
                    fill={paper}
                    fontWeight="bold"
                  >
                    {label}
                  </Label>
                </G>
              );
            })}
            <Circle
              cx={px(selected.z)}
              cy={py(selected.x)}
              r={10}
              fill="none"
              stroke={gold}
              strokeWidth={1.7}
            />
            <Circle
              cx={px(player.z)}
              cy={py(player.x)}
              r={5.7}
              fill="#44c9fd"
              stroke="white"
              strokeWidth={2}
            />
          </Svg>
          {scale > 0 &&
            pins.map((d, i) =>
              local && i === 1 ? null : (
                <Pressable
                  key={d.name}
                  accessibilityRole="button"
                  accessibilityLabel={'Preview ' + d.name}
                  onPress={() => choose(d)}
                  style={{
                    position: 'absolute',
                    width: 44,
                    height: 44,
                    left: size.width / 2 + (px(d.z) - w / 2) * scale - 22,
                    top: size.height / 2 + (py(d.x) - h / 2) * scale - 22,
                  }}
                />
              ),
            )}
        </View>
        <Pressable accessibilityRole="button" onPress={() => go(selected)} style={styles.go}>
          <Text style={styles.action}>
            {selected === hillStop ? 'Climb to Swayambhu' : caption + ' to ' + selected.name}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: ink, overflow: 'hidden', borderWidth: 1.5, borderColor: gold, borderRadius: 19 },
  list: { backgroundColor: dusk.ink, padding: 9, gap: 6 },
  top: { flexDirection: 'row', justifyContent: 'space-between' },
  toggle: {
    paddingHorizontal: 11,
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#33314e',
  },
  input: {
    borderColor: '#817590',
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 13,
    minHeight: 44,
    color: paper,
    fontSize: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderBottomWidth: 1,
    borderColor: '#3c3850',
    padding: 9,
    minHeight: 49,
  },
  name: { color: paper, fontWeight: '700', fontSize: 14 },
  local: { color: '#cebfa9', fontSize: 13 },
  distance: { color: gold, fontSize: 13 },
  go: {
    backgroundColor: gold,
    borderRadius: 12,
    paddingHorizontal: 12,
    minHeight: 44,
    justifyContent: 'center',
  },
  action: { textAlign: 'center', fontWeight: '800', color: ink, fontSize: 15 },
});
