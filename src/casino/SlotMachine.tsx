import { memo, useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, Path, Rect, Circle, G, Stop, LinearGradient, Text as Label } from 'react-native-svg';
import { useGameFeedback } from '../components/GameFeedback';
import { slots, type Station } from './floor';
import {
  canStart,
  initial,
  paidLines,
  activeLines,
  centerLine,
  totalStake,
  crossLines,
  lineReturns,
  play,
  rules,
  type Round,
} from './round';
import { useCasino } from './session';
import { brass, Finish, Gradient, useReducedMotion } from './Finish';
import { SymbolArt } from './Symbol';
import { Award, Chase, Sunburst } from './SlotLights';
import { Lever } from './Lever';
import { Button, serif, ui } from './controls';

type Bank = (typeof slots)[number];
const native = Platform.OS !== 'web';
const gilded = (spec: Bank) => spec.name === 'Golden Peak' || spec.name === 'Ruby Seven';
const row = [0, 1, 2];

const Cabinet = memo(function Cabinet({ spec }: { spec: Bank }) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" viewBox="0 0 1000 420" preserveAspectRatio="none">
        <Defs>
          <Gradient id="plate" colors={brass} />
          <Gradient
            id="edge"
            horizontal
            colors={['#150a23', spec.paint, spec.light, '#fff8bc', spec.light, spec.paint, '#110622']}
          />
          <Gradient
            id="enamel"
            colors={[spec.light, spec.paint, '#270d36', '#130623', spec.paint, spec.light]}
          />
        </Defs>
        <Rect
          x={5}
          y={3}
          width={990}
          height={414}
          rx={49}
          stroke="url(#plate)"
          strokeWidth={8}
          fill={gilded(spec) ? 'url(#plate)' : 'url(#enamel)'}
        />
        <Rect
          x={15}
          y={13}
          width={970}
          height={394}
          rx={41}
          stroke={spec.light}
          strokeWidth={4}
          fill={gilded(spec) ? '#6c2103' : '#14081f'}
        />
        <Rect
          x={43}
          y={23}
          width={914}
          height={374}
          rx={21}
          stroke="url(#plate)"
          strokeWidth={10}
          fill={spec.paint}
        />
        {[0, 1].map((side) => (
          <G key={side} transform={side ? 'translate(1000 0) scale(-1 1)' : 'translate(0 0)'}>
            <Rect x={20} y={52} width={15} height={316} rx={8} fill="url(#edge)" />
            {Array.from({ length: 34 }, (_, i) => (
              <G key={i}>
                {[13, 407].map((y) => (
                  <G key={y}>
                    <Circle
                      cx={55 + i * 27}
                      cy={y}
                      r={7}
                      fill={i % 3 ? spec.light : '#ffad26'}
                      opacity=".6"
                    />
                    <Circle cx={55 + i * 27} cy={y} r={4} fill={i % 3 ? '#fffcdf' : '#ffe358'} />
                  </G>
                ))}
              </G>
            )).slice(0, 17)}
            {(spec.lines === 3 ? row : [1]).map((i) => (
              <Path
                key={i}
                d={'M10 ' + (75 + i * 117) + 'l37 18 -37 18Z'}
                stroke="#ffed8b"
                strokeWidth={2}
                fill="url(#plate)"
              />
            ))}
          </G>
        ))}
      </Svg>
    </View>
  );
});
// Two identical six-symbol bands keep the mounted SVG count fixed. Wrap
// between identical windows while cruising, then roll onto the settled grid.
function reelTravel(duration: number, cell: number) {
  const loops = Math.round((duration - 165) / 250) - 2;
  const distance = 15 + 6 * loops;
  const inputRange = [0],
    outputRange = [-15 * cell];
  for (let i = 0; i < loops; i++) {
    const wrap = (9 + 6 * i) / distance;
    inputRange.push(wrap, wrap + 1e-7);
    outputRange.push(-6 * cell, -12 * cell);
  }
  inputRange.push(1);
  outputRange.push(0);
  return { distance, inputRange, outputRange };
}
function Drum({
  spec,
  col,
  values,
  previous,
  rolling,
  height,
  winning,
  onStop,
}: {
  onStop: (col: number) => void;
  spec: Bank;
  col: number;
  values: number[];
  previous: number[];
  rolling: boolean;
  height: number;
  winning: boolean[];
}) {
  const amount = useRef(new Animated.Value(0)).current;
  const duration = 2360 + Math.round((1940 * col) / (spec.width - 1));
  const { distance, inputRange, outputRange } = reelTravel(duration, height / 3);
  useEffect(() => {
    if (!rolling) return;
    amount.setValue(0);
    // Ease into a steady roll, brake to a fraction of a cell past the
    // selected stop, then let the drum settle back into the detent.
    const motion = Animated.sequence([
      Animated.timing(amount, {
        toValue: 1 + 0.095 / distance,
        duration: duration - 165,
        easing: Easing.bezier(0.11, 0.01, 0.84, 1),
        useNativeDriver: native,
      }),
      Animated.timing(amount, {
        toValue: 1,
        duration: 165,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: native,
      }),
    ]);
    motion.start(({ finished }) => {
      if (finished) onStop(col);
    });
    return () => motion.stop();
  }, [values, amount, rolling, col, duration, distance, onStop]);
  const cell = height / 3;
  const strip = (v: number[]) => row.map((i) => v[i * spec.width + col] ?? (i * 2 + col) % 6);
  const icons = rolling
    ? [...strip(values), ...Array.from({ length: 12 }, (_, i) => (i + col) % 6), ...strip(previous)]
    : strip(values);
  return (
    <View style={{ flex: 1, overflow: 'hidden', backgroundColor: '#18092b', borderRadius: 7 }}>
      <Finish
        horizontal
        colors={
          gilded(spec)
            ? ['#441204', '#811f0d', '#340910', '#561004', '#390910', '#811f0d', '#441204']
            : ['#110923', spec.paint, '#190c30', spec.paint, '#0c081a']
        }
      />
      <Animated.View
        style={{
          height: cell * icons.length,
          transform: [
            {
              translateY: rolling ? amount.interpolate({ inputRange, outputRange }) : 0,
            },
          ],
        }}
      >
        {icons.map((v, i) => (
          <View
            key={i}
            style={{
              height: cell,
              alignItems: 'center',
              justifyContent: 'center',
              borderBottomWidth: 1,
              borderBottomColor: '#ffcd8045',
            }}
          >
            {!rolling && winning[i] && (
              <View
                style={[
                  StyleSheet.absoluteFill,
                  { borderColor: '#ffea74', borderWidth: 4, borderRadius: 10, backgroundColor: '#ffae2044' },
                ]}
              >
                <Finish horizontal colors={['#ffe66a', '#e85c00', '#ffb800', '#ee6400', '#ffe66a']} />
                <View style={{ flex: 1, margin: 3, backgroundColor: '#5f1005', borderRadius: 5 }} />
              </View>
            )}
            <View style={StyleSheet.absoluteFill}>
              <SymbolArt face={spec.icons[v]} />
            </View>
          </View>
        ))}
      </Animated.View>
    </View>
  );
}
const Glass = memo(function Glass({ lines }: { lines: number }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 900 360" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="glass" x1="0%" y1="0%" x2="0%" y2="100%">
            {[0, 0.12, 0.24, 0.34, 0.66, 0.9, 1].map((f, i) => (
              <Stop
                key={i}
                offset={f}
                stopColor={i < 1 || i > 4 ? '#090321' : '#fff4ff'}
                stopOpacity={[0.74, 0.04, 0.12, 0, 0, 0.1, 0.75][i]}
              />
            ))}
          </LinearGradient>
        </Defs>
        <Rect width={900} height={360} fill="url(#glass)" />
        {lines === 1 && <Path d="M0 120H900M0 240H900" stroke="#ffd886" strokeWidth={1.4} opacity=".66" />}
      </Svg>
    </View>
  );
});
function Marquee({ spec }: { spec: Bank }) {
  return (
    <View style={{ flex: 1, height: '100%' }}>
      <Svg width="100%" height="100%" viewBox="0 0 560 95">
        <Defs>
          <Gradient id="lettering" colors={['#fffef4', '#fff5a2', '#ffb33c', '#fffac3', '#f69823']} />
        </Defs>
        {[0, 1].map((i) => (
          <G key={i} transform={i ? 'translate(560 0) scale(-1 1)' : 'translate(0 0)'}>
            <Path d="M4 45H50L76 76L27 60ZM21 30L47 37L13 36ZM60 82H239L225 87Z" fill="url(#lettering)" />
            <Path d="M3 52L46 65L57 77L24 66Z" fill={spec.light} />
            <Path d="M68 3L72 16L85 20L72 24L68 37L64 24L51 20L64 16Z" fill="#fff9b8" />
          </G>
        ))}
        {[3, 0].map((offset) => (
          <Label
            key={offset}
            x={280}
            y={65 + offset}
            textAnchor="middle"
            fontFamily={serif}
            fontWeight="bold"
            fontSize={spec.name.length > 10 ? 48 : 54}
            stroke={offset ? '#430d19' : '#ffe5a8'}
            strokeWidth={offset ? 7 : 1}
            fill={offset ? '#8b3111' : 'url(#lettering)'}
          >
            {spec.name.toUpperCase()}
          </Label>
        ))}
        <Path d="M280 75L300 84L280 93L260 84Z" fill="url(#lettering)" />
      </Svg>
    </View>
  );
}
function Key({
  title,
  label,
  go,
  disabled,
  main = false,
}: {
  title: string;
  label?: string;
  go: () => void;
  disabled?: boolean;
  main?: boolean;
}) {
  const { width, height } = useWindowDimensions();
  const size = Math.min(width / 1000, height / 500);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label ?? title}
      disabled={disabled}
      onPress={go}
      accessibilityState={{ disabled: !!disabled }}
      style={[
        styles.key,
        !main && width >= 670 && { minWidth: width * 0.092 },
        { opacity: disabled && title !== '•••' ? 0.6 : 1 },
        main && { width: '24%', borderRadius: 50 },
      ]}
    >
      {({ pressed }) => {
        const down = pressed || title === '•••';
        return (
          <>
            <Finish colors={['#32110c', '#ffedab', '#af590e', '#3e1609', '#ffbd51']} />
            <View
              style={{
                ...StyleSheet.absoluteFill,
                margin: 3,
                borderRadius: main ? 50 : 11,
                backgroundColor: main ? '#833000' : '#280811',
                borderColor: '#32110e',
                borderWidth: 2,
              }}
            />
            <View
              style={{
                flex: 1,
                alignSelf: 'stretch',
                alignItems: 'center',
                justifyContent: 'center',
                marginHorizontal: 5,
                marginTop: down ? 8 : 2,
                marginBottom: down ? 5 : 11,
                overflow: 'hidden',
                paddingHorizontal: main ? 0 : 9,
                borderRadius: main ? 50 : 10,
                borderWidth: 1.5,
                borderColor: '#fff4ad',
              }}
            >
              <Finish
                colors={
                  main
                    ? ['#ffffce', '#ffd457', '#ffa81a', '#fd7909', '#ffbe1a', '#fff581']
                    : ['#ffb6a2', '#d4323b', '#90102a', '#6d091f', '#b22635']
                }
              />
              <Text
                style={[
                  ui.text,
                  {
                    fontSize: main
                      ? Math.max(14, Math.min(34, 26 * size))
                      : title.length === 1
                        ? 25
                        : Math.max(11, Math.min(18, 15 * size)),
                    letterSpacing: main ? 2 : 0,
                    color: main ? '#581b06' : '#fffce6',
                    textShadowColor: main ? '#fff492' : '#350120',
                    textShadowRadius: 2,
                    textShadowOffset: { width: 0, height: 2 },
                  },
                ]}
              >
                {title}
              </Text>
            </View>
          </>
        );
      }}
    </Pressable>
  );
}
function Route({
  rows,
  columns,
  color,
  small = false,
}: {
  rows: number[];
  columns: number;
  color: string;
  small?: boolean;
}) {
  const d = rows
    .map((r, i) => (i ? 'L' : 'M') + ((i + 0.5) * 100) / columns + ' ' + ((r + 0.5) * 100) / 3)
    .join(' ');
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        <Path d={d} stroke="#240516" strokeWidth={1.7} fill="none" />
        <Path d={d} stroke={color} strokeWidth={small ? 5 : 0.85} fill="none" />
      </Svg>
    </View>
  );
}
function Meter({ name, value }: { name: string; value: number }) {
  const { width, height } = useWindowDimensions();
  return (
    <View style={styles.meter}>
      <Text style={styles.small}>{name}</Text>
      <Text
        style={{
          color: '#fff0a9',
          fontSize: Math.min(32, Math.max(17, Math.min(height * 0.047, width * 0.05))),
          fontWeight: '900',
          fontVariant: ['tabular-nums'],
        }}
      >
        {value.toLocaleString()}
      </Text>
    </View>
  );
}
export function SlotMachine({ station, leave }: { station: Station; leave: () => void }) {
  const { balance, setBalance, busy: saving } = useCasino();
  const { cue } = useGameFeedback();
  const spec = slots[station.bank];
  const [s, set] = useState(() => initial('slot', balance, station.bank));
  const [previous, save] = useState<Round>();
  const cross = s.choice === crossLines;
  const choose = (choice: string) => set({ ...initial('slot', s.chips, s.bank), choice, stake: s.stake });
  const [info, show] = useState(false);
  const [height, measure] = useState(0);
  const locked = useRef(false);
  const reduce = useReducedMotion();
  const onStop = useCallback(
    (col: number) => {
      if (col !== spec.width - 1) {
        cue('piece');
        return;
      }
      locked.current = false;
      save(undefined);
      cue(s.net > 0 ? 'chip' : 'piece');
    },
    [cue, spec.width, s.net],
  );
  const rolling = !!previous;
  const empty = s.chips < rules.stakes[0],
    index = rules.stakes.indexOf(s.stake as (typeof rules.stakes)[number]);
  const disabled = rolling || !canStart(s) || info;
  async function spin() {
    if (saving || s.chips !== balance) return;
    if (disabled || locked.current || !height) return;
    const result = play(s, 'Spin', Math.random);
    cue('chip');
    if (result.chips !== balance && !(await setBalance(result.chips))) return;
    set(result);
    if (reduce) return;
    locked.current = true;
    save(s);
  }
  const wins = paidLines(s);
  const paths = activeLines(s);
  const payout = s.net + s.wager;
  const { width } = useWindowDimensions();
  const skinny = width < 530;
  const change = (i: number) => {
    if (!rolling) set({ ...s, stake: rules.stakes[i] });
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0716' }}>
      <View style={{ flex: 1, paddingHorizontal: '2%', paddingVertical: 4 }}>
        <Finish
          colors={
            gilded(spec)
              ? ['#120405', '#732006', '#ffb832', '#ffdb63', '#de720b', '#501305', '#2f0b10']
              : ['#100621', spec.paint, '#180926', '#0a0514', spec.paint, '#11071e']
          }
        />
        <Sunburst light={gilded(spec) ? '#ffbd40' : spec.light} />
        <View style={[ui.head, { height: '15%', minHeight: 46 }]}>
          <Key title={skinny ? '‹' : '‹  FLOOR'} label="Back to floor" go={leave} />
          <Marquee spec={spec} />
          <Meter name="PLAY CHIPS" value={previous ? previous.chips - s.wager : s.chips} />
        </View>
        <View style={{ flexDirection: 'row', flex: 1 }}>
          <View style={{ flex: 8.5 }}>
            <Cabinet spec={spec} />
            {!reduce && <Chase rolling={rolling} win={s.net > 0} />}
            <View style={styles.window} onLayout={(e) => measure(e.nativeEvent.layout.height)}>
              <Finish horizontal colors={brass} />
              {height > 0 &&
                Array.from({ length: spec.width }, (_, i) => (
                  <Drum
                    key={i + String(rolling)}
                    onStop={onStop}
                    height={height}
                    spec={spec}
                    col={i}
                    values={s.numbers}
                    previous={previous?.numbers ?? []}
                    rolling={rolling}
                    winning={row.map((r) => wins.some((line) => line.rows[i] === r))}
                  />
                ))}
              <Glass lines={spec.lines} />
              {!rolling &&
                wins.map((line) => (
                  <Route
                    key={line.name}
                    rows={line.rows}
                    columns={spec.width}
                    color={line.name === 'Down' ? '#6effff' : line.name === 'Up' ? '#ff96ff' : '#ffe56d'}
                  />
                ))}
              {!rolling && s.net > 0 && !reduce && <Award net={s.net} height={height} />}
              {info && (
                <ScrollView
                  style={[StyleSheet.absoluteFill, { backgroundColor: '#10081cf7' }]}
                  contentContainerStyle={{
                    padding: 12,
                    gap: 9,
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexGrow: 1,
                  }}
                >
                  <Text style={ui.title}>
                    {spec.name} · {paths.length} × {s.stake} = {totalStake(s)} chips
                  </Text>
                  <View style={ui.row}>
                    <Button
                      title="Center row"
                      active={s.choice === centerLine}
                      onPress={() => choose(centerLine)}
                    />
                    {spec.lines === 3 && (
                      <Button title="3 rows" active={s.choice === 'rows'} onPress={() => choose('rows')} />
                    )}
                    <Button
                      title={spec.lines === 3 ? '3 rows + diagonals' : 'Center + diagonals'}
                      active={cross}
                      onPress={() => choose(crossLines)}
                    />
                  </View>
                  <View style={ui.row}>
                    {paths.map((path) => (
                      <View key={path.name} style={{ alignItems: 'center' }}>
                        <View
                          style={{
                            width: skinny ? 48 : 68,
                            height: 38,
                            backgroundColor: '#39162f',
                            borderRadius: 5,
                          }}
                        >
                          <Route small rows={path.rows} columns={spec.width} color="#ffdc6b" />
                        </View>
                        <Text style={ui.sub}>{path.name}</Text>
                      </View>
                    ))}
                  </View>
                  <View style={ui.row}>
                    {spec.icons.map((face) => (
                      <View key={face} style={{ width: skinny ? 33 : 54, aspectRatio: 1 }}>
                        <SymbolArt face={face} />
                      </View>
                    ))}
                  </View>
                  <Text style={ui.text}>
                    Match from the left. Rows need 2 or more.{cross ? ' Diagonals need 3 or more.' : ''} Each
                    line pays its longest run. Each active line costs {s.stake} chips and pays on its own
                    stake.
                    {spec.icons[0] === 'wild' ? ' Lotus substitutes for any symbol.' : ''}
                  </Text>
                  <Text style={ui.title}>
                    {[2, 3, 4, 5]
                      .slice(0, spec.width - 1)
                      .map((n) => n + ' alike   ' + lineReturns[n] + '×')
                      .join('     ')}
                  </Text>
                  <Text style={ui.sub}>Returns include the bet. Play chips have no real-world value.</Text>
                </ScrollView>
              )}
            </View>
          </View>
          <Lever disabled={disabled} onSpin={spin} reduce={reduce} />
        </View>
        <View
          style={{
            minHeight: 26,
            height: '6%',
            justifyContent: 'center',
            alignSelf: 'center',
            paddingHorizontal: skinny ? 6 : 14,
            maxWidth: '100%',
            borderRadius: 20,
            backgroundColor: '#1c0715',
            borderWidth: 1,
            borderColor: '#f8bc61',
          }}
        >
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            accessibilityLiveRegion="polite"
            style={[
              ui.text,
              { color: !rolling && payout > 0 ? '#fff57e' : '#ffe1af', fontSize: skinny ? 12 : 15 },
            ]}
          >
            {!rolling && wins.length
              ? wins.map((l) => l.name + ' ' + l.multiple + '×').join(' + ')
              : cross
                ? paths.length + ' LINES · DIAGONALS ON'
                : paths.length === 3
                  ? 'ALL 3 ROWS'
                  : 'CENTER ROW'}{' '}
            ◆{' '}
            {rolling
              ? 'Spinning…'
              : !canStart(s)
                ? empty
                  ? 'Visit the chip exchange'
                  : 'Lower your bet'
                : payout > 0
                  ? 'Won ' + payout + ' chips'
                  : s.message || 'Pull the handle or press Spin'}
          </Text>
        </View>
        <View
          style={[
            ui.head,
            { height: '15%', minHeight: 48, gap: skinny ? 2 : 9, justifyContent: 'space-evenly' },
          ]}
        >
          <Key
            title={info ? 'CLOSE' : 'LINES'}
            label={info ? 'Close payouts' : 'Lines and payouts'}
            go={() => show(!info)}
            disabled={rolling}
          />
          <Key title="−" label="Lower bet" disabled={index === 0 || rolling} go={() => change(index - 1)} />
          <Meter name="PER LINE" value={s.stake} />
          <Key
            title="+"
            label="Raise bet"
            disabled={
              rolling || index === rules.stakes.length - 1 || s.chips < paths.length * rules.stakes[index + 1]
            }
            go={() => change(index + 1)}
          />
          <Meter name="WIN" value={rolling ? 0 : payout} />
          {empty && !rolling ? (
            <Key title="FLOOR" label="Return to floor for chip exchange" go={leave} main />
          ) : (
            <Key
              main
              title={rolling ? '•••' : 'SPIN · ' + totalStake(s)}
              label={'Spin · ' + totalStake(s)}
              disabled={disabled}
              go={spin}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  window: {
    position: 'absolute',
    top: '7%',
    bottom: '7%',
    left: '5%',
    right: '5%',
    overflow: 'hidden',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 5,
    backgroundColor: '#f7c054',
  },
  key: {
    minWidth: 44,
    minHeight: 44,
    height: '96%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.6,
    borderColor: '#ffdc8d',
    backgroundColor: '#391813',
    borderRadius: 13,
    overflow: 'hidden',
  },
  small: { color: '#fdc16a', fontWeight: '800', fontSize: 10, letterSpacing: 0.8, textAlign: 'center' },
  meter: {
    width: '17%',
    minWidth: 54,
    backgroundColor: '#090514',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1.4,
    borderColor: '#ce9348',
    height: '85%',
  },
});
