import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  StyleSheet,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Svg, { Defs, Circle, Path, G, Text as Label } from 'react-native-svg';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePreventRemove } from 'expo-router';
import { useGameFeedback } from '../components/GameFeedback';
import { useCasino } from './session';
import { Die, Felt, Cards, Chip } from './TableArt';
import { brass, Gradient, useReducedMotion, Finish } from './Finish';
import { Button, ui } from './controls';
import { stationLabel, type Station } from './floor';
import {
  rules,
  raiseBy,
  canStart,
  initial,
  toggleBet,
  stakeAt,
  totalStake,
  instructions,
  options,
  play,
  reds,
  starting,
  verbs,
  wheel,
  type Round,
} from './round';

const numbers = Array.from({ length: 80 }, (_, i) => i + 1);
const pockets = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22,
  18, 29, 7, 28, 12, 35, 3, 26,
];
// The roulette ball circles the rim five times against the wheel, drops, hops once and settles
// at the top, where the winning pocket stops. Sampled so the angle eases out while the drop stays late.
const ballTurns = 5;
const ballSteps = Array.from({ length: 25 }, (_, i) => i / 24);
const ballAngle = ballSteps.map((t) => -ballTurns * 360 * (1 - (1 - (1 - t) ** 3)) + 'deg');
function Wheel({
  big,
  rolling,
  result,
  size,
  rotation,
  ball,
}: {
  size: number;
  big: boolean;
  rolling: boolean;
  result?: number;
  rotation: Animated.Value;
  ball?: Animated.Value;
}) {
  const seq = big ? wheel : pockets;
  const arc = 360 / seq.length,
    a = (arc * Math.PI) / 360;

  const degrees = rotation.interpolate({ inputRange: [0, 360], outputRange: ['0deg', '360deg'] });
  return (
    <View style={{ width: size, height: size }}>
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ rotate: degrees }] }]}>
        <Svg width={size} height={size} viewBox="-106 -106 212 212">
          <Defs>
            <Gradient id="rim" colors={brass} />
          </Defs>
          <Circle r={101} fill="#441b16" stroke="url(#rim)" strokeWidth={8} />
          <Circle r={98} fill="#170d20" stroke="#ffdb86" strokeWidth={1} />
          <G>
            {seq.map((n, i) => (
              <G key={i} transform={'rotate(' + i * arc + ')'}>
                <Path
                  d={`M0 0 L${-96 * Math.sin(a)} ${-96 * Math.cos(a)} H${96 * Math.sin(a)}Z`}
                  stroke="#e7bc76"
                  strokeWidth={0.65}
                  fill={
                    big
                      ? ['#763480', '#ac233c', '#176376', '#0d4949'][i % 4]
                      : n === 0
                        ? '#0e8364'
                        : reds.includes(n)
                          ? '#c11f44'
                          : '#140d19'
                  }
                />
                <Label x={0} y={-76} fill="#fff" textAnchor="middle" fontSize={10} fontWeight="bold">
                  {n}
                </Label>
              </G>
            ))}
          </G>
          <Circle r={57} fill="#562015" stroke="url(#rim)" strokeWidth={4} />
          <Circle r={49} fill="#271022" stroke="url(#rim)" strokeWidth={3} />
          <Circle r={44} fill="#1a0d17" stroke="#c19b65" strokeWidth={1} />
        </Svg>
      </Animated.View>
      <View style={StyleSheet.absoluteFill}>
        <Svg width={size} height={size} viewBox="-106 -106 212 212">
          <Label x={0} y={11} fontWeight="bold" fill="#fff1c2" textAnchor="middle" fontSize={33}>
            {rolling ? '✦' : (result ?? '✦')}
          </Label>
          {big && <Path d="M-8 -104 L8 -104 L0 -88Z" fill="#ffda78" />}
          {!big && !rolling && result !== undefined && (
            <Circle cx={0} cy={-63} r={4} fill="white" stroke="#c98f4b" />
          )}
        </Svg>
      </View>
      {!big && rolling && ball && (
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            { transform: [{ rotate: ball.interpolate({ inputRange: ballSteps, outputRange: ballAngle }) }] },
          ]}
        >
          <Animated.View
            style={{
              position: 'absolute',
              left: size / 2 - (4.2 * size) / 212,
              top: size / 2 - (4.2 * size) / 212,
              width: (8.4 * size) / 212,
              height: (8.4 * size) / 212,
              borderRadius: size,
              backgroundColor: 'white',
              borderWidth: Math.max(1, size / 212),
              borderColor: '#c98f4b',
              transform: [
                {
                  translateY: ball.interpolate({
                    inputRange: [0, 0.7, 0.84, 0.9, 0.95, 1],
                    outputRange: [-92, -90, -64, -73, -63, -63].map((r) => (r * size) / 212),
                  }),
                },
              ],
            }}
          />
        </Animated.View>
      )}
    </View>
  );
}
// Five rows per digit. Each bit lights one diode in the history strip.
const digits = [
  [7, 5, 5, 5, 7],
  [2, 6, 2, 2, 7],
  [7, 1, 7, 4, 7],
  [7, 1, 7, 1, 7],
  [5, 5, 7, 1, 1],
  [7, 4, 7, 1, 7],
  [7, 4, 7, 5, 7],
  [7, 1, 2, 2, 2],
  [7, 5, 7, 5, 7],
  [7, 5, 7, 1, 7],
];
function SpinLog({ history }: { history: number[] }) {
  const { width } = useWindowDimensions();
  const visible = history.slice(0, Math.max(1, Math.floor((width - 246) / 34)));
  return (
    <View
      accessible
      accessibilityLabel={'Latest spins first, ' + history.join(', ')}
      style={{
        flexDirection: 'row',
        backgroundColor: '#050a13',
        borderWidth: 2,
        borderColor: '#455361',
        borderRadius: 6,
        padding: 2,
        gap: 2,
      }}
    >
      {visible.map((n, i) => {
        const color = n === 0 ? '#54ffae' : reds.includes(n) ? '#ff5775' : '#b9edff';
        const dots = String(n)
          .split('')
          .flatMap((d, j) =>
            digits[Number(d)].flatMap((bits, row) =>
              [0, 1, 2].map((col) => {
                if (!(bits & (4 >> col))) return '';
                const x = (n < 10 ? 10 : 3 + j * 14) + col * 3.5;
                return 'M' + x + ' ' + (2 + row * 3.5) + 'h2.7v2.7h-2.7Z';
              }),
            ),
          )
          .join('');
        return (
          <Svg width={31} height={21} key={i}>
            <Path d={dots} fill={color} stroke={color} strokeOpacity={0.24} strokeWidth={1.4} />
            {i === 0 && <Path d="M2 20H29" stroke="#ffc952" strokeWidth={2} />}
          </Svg>
        );
      })}
    </View>
  );
}

function Numerals({ s, set, pick }: { s: Round; set: (s: Round) => void; pick: (n: number) => void }) {
  const keno = s.id === 'keno';
  const { width } = useWindowDimensions();
  const cell = Math.min(56, Math.max(44, (width - 84) / (keno ? 16 : 13)));
  return (
    <View style={[ui.row, { gap: 0, maxWidth: cell * (keno ? 16 : 13) + 1, alignSelf: 'center' }]}>
      {(keno ? numbers : pockets.slice().sort((a, b) => a - b)).map((n) => {
        const selected = keno ? s.selected.includes(n) : !!stakeAt(s, String(n));
        const hit = s.phase === 'done' && s.numbers.includes(n);
        return (
          <Pressable
            key={n}
            accessibilityRole="button"
            accessibilityLabel={String(n)}
            accessibilityValue={!keno && selected ? { text: stakeAt(s, String(n)) + ' chips' } : undefined}
            accessibilityState={{ selected }}
            onPress={() => (keno ? pick(n) : set(toggleBet(s, String(n))))}
            style={{
              width: cell,
              height: 44,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: keno ? 22 : 3,
              backgroundColor: keno
                ? '#21343a'
                : n === 0
                  ? '#0b775b'
                  : reds.includes(n)
                    ? '#ab1a36'
                    : '#140d21',
              borderWidth: selected ? 3 : 1,
              borderColor: selected ? '#ffcf68' : '#76726a',
            }}
          >
            <Text style={[ui.text, hit && { color: '#7efae3' }]}>
              {selected ? '•' : ''}
              {n}
              {hit ? '✓' : ''}
            </Text>
            {!keno && selected && (
              <Text style={{ fontSize: 11, fontWeight: '900', color: '#ffdf89' }}>
                {stakeAt(s, String(n))} ●
              </Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}
export function Salon({ station, leave }: { station: Station; leave: () => void }) {
  const { balance, setBalance, busy: saving } = useCasino();
  const { cue } = useGameFeedback();
  const reduce = useReducedMotion();
  const inset = useSafeAreaInsets();
  const [s, set] = useState(() => ({
    ...initial(station.game!, balance, station.bank),
    ...(station.game === 'roulette' ? { bets: [] } : {}),
  }));
  const { id, phase } = s;
  const [tick, spin] = useState(0),
    [quit, ask] = useState(false),
    [expanded, expand] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const { height, width } = useWindowDimensions();
  const short = height < 475;
  const keno = id === 'keno',
    roulette = id === 'roulette',
    rolling = !!tick;
  const [info, show] = useState(false);
  const busy = phase === 'turn';
  const rotation = useRef(new Animated.Value(0)).current;
  const ball = useRef(new Animated.Value(0)).current;
  const motion = useRef<Animated.CompositeAnimation | undefined>(undefined);
  useEffect(
    () => () => {
      clearInterval(timer.current);
      motion.current?.stop();
    },
    [],
  );

  async function perform(action: string) {
    if (saving || s.chips !== balance) return;
    if (rolling || timer.current !== undefined || motion.current) return;
    const next = play(s, action, Math.random);
    if (next === s) return;
    if (s.chips !== next.chips && !(await setBalance(next.chips))) return;
    cue(id === 'sic' || id === 'craps' ? 'dice' : id === 'wheel' || roulette || keno ? 'chip' : 'card');
    if (reduce && (roulette || id === 'wheel')) {
      const seq = roulette ? pockets : wheel;
      rotation.setValue((-(next.slice ?? seq.indexOf(next.numbers[0])) * 360) / seq.length);
    }
    if (reduce || !['roulette', 'craps', 'sic', 'wheel', 'keno'].includes(id)) {
      set(next);
      return;
    }
    let count = 1;
    spin(count);
    if (roulette || id === 'wheel') {
      // Land the winning pocket at the top (under the pointer on the big wheel, under the ball in roulette).
      const seq = roulette ? pockets : wheel;
      // The Big Six has many slices of the same value: land on the slice that was drawn,
      // not the first slice showing that number.
      const angle = (r: Round) => (-Math.max(0, r.slice ?? seq.indexOf(r.numbers[0])) * 360) / seq.length;
      rotation.setValue(angle(s));
      ball.setValue(0);
      const native = Platform.OS !== 'web';
      const turn = Animated.timing(rotation, {
        toValue: (roulette ? 720 : 1080) + angle(next),
        duration: roulette ? 4300 : 2080,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: native,
      });
      // Roulette: the ball rolls against the wheel and lands with it.
      motion.current = roulette
        ? Animated.parallel([
            turn,
            Animated.timing(ball, { toValue: 1, duration: 4300, easing: Easing.linear, useNativeDriver: native }),
          ])
        : turn;
      motion.current.start(({ finished }) => {
        motion.current = undefined;
        if (finished) {
          set(next);
          spin(0);
          cue('piece');
        }
      });
      return;
    }
    timer.current = setInterval(() => {
      if (++count < 9) spin(count);
      else {
        clearInterval(timer.current);
        timer.current = undefined;
        set(next);
        spin(0);
      }
    }, 55);
  }
  function pick(c: number) {
    if (rolling) return;
    const selected = s.selected.includes(c) ? s.selected.filter((n) => n !== c) : [...s.selected, c];
    if (selected.length > (id === 'pai' ? 2 : 5)) return;
    set({ ...s, selected, message: '', phase: keno ? 'ready' : s.phase });
  }
  const result = phase === 'done' ? (s.net === 0 ? 'Push' : (s.net > 0 ? '+' : '') + s.net + ' chips') : '';
  const betOptions = options[id]?.slice(0, roulette ? 4 : undefined);
  const extra = id === 'stud' || id === 'three';
  const noFunds = s.chips < (extra ? 10 : 5);
  const rollDice = id === 'sic' || id === 'craps';
  const label = rolling
    ? 'In play…'
    : s.message ||
      (id === 'pai' && busy
        ? 'Select your two low cards'
        : id === 'video' && busy
          ? 'Tap cards to hold'
          : id === 'blackjack' && busy
            ? 'Hit or stand?'
            : (id === 'holdem' || id === 'ultimate') && busy
              ? 'Check or raise?'
              : busy
                ? 'Match your stake or fold'
                : keno
                  ? s.selected.length + ' / 5 selected'
                  : 'Choose your stake');
  const [leaving, markLeaving] = useState(false);
  const unguard = usePreventRemove((busy || rolling) && !leaving, () => {
    if (!rolling) ask(true);
  });
  const compact = roulette && expanded && !rolling && height < 480;
  const wheelGame = roulette || id === 'wheel';
  const space = height - inset.top - inset.bottom - (short ? 152 : 211);
  const size = Math.max(119, Math.min(space, width * 0.45, 448));
  const gameColor = wheelGame
    ? '#046950'
    : keno
      ? '#234f87'
      : rollDice
        ? '#862345'
        : id === 'video'
          ? '#652c80'
          : '#097663';
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#130a17' }}>
      <Felt color={gameColor} />
      <View
        style={[
          ui.head,
          {
            height: short ? 48 : 64,
            paddingHorizontal: 10,
            backgroundColor: '#130a17',
            borderBottomColor: '#efbe7a',
            borderBottomWidth: 1,
          },
        ]}
      >
        <Button
          title="‹  Floor"
          label="Back to floor"
          disabled={rolling}
          onPress={() => (busy ? ask(true) : leave())}
        />
        <View style={{ flex: 1 }}>
          <Text style={[ui.title, { fontSize: short ? 18 : 24 }]} numberOfLines={1} adjustsFontSizeToFit>
            {stationLabel(station)}
          </Text>
          <Text style={ui.sub}>
            {rolling ? s.chips - (busy ? 0 : totalStake(s)) : s.chips} play chips
            {busy ? '   ·   ' + s.wager + ' in play' : ''}
          </Text>
        </View>
        <Button
          title={info ? 'Close' : 'Rules'}
          active={info}
          disabled={rolling || quit}
          onPress={() => show(!info)}
        />
      </View>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: 'center',
          justifyContent: 'center',
          gap: short ? 6 : 14,
          paddingHorizontal: 13,
          paddingVertical: 4,
        }}
      >
        {info ? (
          <View
            style={{ maxWidth: 540, gap: 15, backgroundColor: '#0c1022e6', padding: 20, borderRadius: 16 }}
          >
            <Text style={ui.title}>Soltini house rules</Text>
            <Text style={[ui.text, { fontSize: 17, lineHeight: 25 }]}>{instructions[id]}</Text>
            <Text style={ui.sub}>Play chips only · No real-world value</Text>
          </View>
        ) : (
          <>
            {wheelGame ? (
              <View style={[ui.row, { gap: width > 710 ? 40 : 10 }]}>
                {!compact && (
                  <Wheel
                    rolling={rolling}
                    rotation={rotation}
                    ball={ball}
                    result={s.numbers[0]}
                    big={!roulette}
                    size={expanded ? Math.min(size, Math.max(119, space - 144)) : size}
                  />
                )}
                <View
                  style={[
                    { maxWidth: Math.min(width - 34, roulette ? 425 : 194), gap: 7 },
                    compact && [ui.row, { maxWidth: width - 34 }],
                  ]}
                >
                  <Text style={[ui.title, compact && { fontSize: 15 }]}>
                    {roulette
                      ? totalStake(s) > s.chips
                        ? 'Over balance'
                        : 'Total · ' + totalStake(s)
                      : 'Payout · ' + s.choice + ' to 1'}
                  </Text>
                  <View style={ui.row}>
                    {betOptions?.map((c) => (
                      <Button
                        key={c}
                        title={roulette && stakeAt(s, c) ? c + ' · ' + stakeAt(s, c) : c}
                        active={roulette ? !!stakeAt(s, c) : c === s.choice}
                        disabled={rolling}
                        onPress={() => set(roulette ? toggleBet(s, c) : { ...s, choice: c })}
                      />
                    ))}
                  </View>
                  {roulette && (
                    <View style={ui.row}>
                      <Button
                        title="Clear bets"
                        disabled={rolling || !totalStake(s)}
                        onPress={() => set({ ...s, bets: [] })}
                      />
                      <Button
                        disabled={rolling}
                        title={expanded ? 'Hide numbers' : 'Pick numbers'}
                        onPress={() => expand(!expanded)}
                      />
                    </View>
                  )}
                </View>
              </View>
            ) : rollDice ? (
              <View style={{ alignItems: 'center', gap: 12 }}>
                <Text style={ui.title}>
                  {id === 'sic' ? 'SIC BO' : s.point && busy ? 'Point  •  ' + s.point : 'PASS LINE'}
                </Text>
                <View style={[ui.row, { gap: 24, paddingVertical: 7 }]}>
                  {Array.from({ length: id === 'sic' ? 3 : 2 }, (_, i) => (
                    <Die
                      key={i}
                      size={Math.max(50, Math.min(132, (space - 98) * 0.73, width * 0.21))}
                      turn={rolling ? tick * 44 + i * 21 : i % 2 ? 9 : -9}
                      value={rolling ? ((tick + i) % 6) + 1 : (s.numbers[i] ?? i + 2)}
                    />
                  ))}
                </View>
              </View>
            ) : keno ? null : (
              <Cards
                reduce={reduce}
                s={s}
                pick={pick}
                space={space - (betOptions ? 53 : 0)}
                width={width - inset.left - inset.right}
              />
            )}
            {!wheelGame && betOptions && (
              <View style={ui.row}>
                {betOptions.map((c) => (
                  <Button
                    key={c}
                    title={c}
                    disabled={busy || rolling}
                    active={s.choice === c}
                    onPress={() => set({ ...s, choice: c })}
                  />
                ))}
              </View>
            )}
            {keno && (
              <Button
                title="Clear picks"
                disabled={rolling}
                onPress={() => set({ ...s, phase: 'ready', selected: [], message: '' })}
              />
            )}
            {(keno || (roulette && expanded && (!rolling || height >= 480))) && (
              <Numerals
                s={s}
                set={(v) => {
                  if (!rolling) set(v);
                }}
                pick={pick}
              />
            )}
          </>
        )}
      </ScrollView>
      <View
        style={{
          alignItems: 'center',
          flexDirection: 'row',
          gap: 6,
          minHeight: short ? 29 : 42,
          justifyContent: 'center',
        }}
      >
        <Text
          accessibilityLiveRegion="polite"
          style={[
            ui.text,
            {
              color: '#ffe2a5',
              fontSize: short ? 14 : 17,
              backgroundColor: '#0d0b19eb',
              paddingVertical: 5,
              paddingHorizontal: 19,
              borderRadius: 21,
            },
          ]}
        >
          {quit
            ? 'Forfeit ' + s.wager + ' chips in play?'
            : label + (!rolling && result ? '   ·   ' + result : '')}
        </Text>
        {roulette && !!s.history?.length && !quit && <SpinLog history={s.history} />}
      </View>
      <View style={[ui.row, { minHeight: short ? 64 : 89, paddingVertical: 6, gap: width < 500 ? 6 : 18 }]}>
        <Finish colors={['#48211f', '#1d101b', '#0c0913']} />
        <View style={{ position: 'absolute', top: 0, width: '100%', height: 3 }}>
          <Finish colors={brass} />
        </View>
        {info && !quit ? (
          <Button title="Back to game" active onPress={() => show(false)} />
        ) : quit ? (
          <>
            <Button title="Stay" active onPress={() => ask(false)} />
            <Button
              title="Forfeit"
              onPress={() => {
                markLeaving(true);
                unguard();
                leave();
              }}
            />
          </>
        ) : busy ? (
          verbs[id]?.map((a) => (
            <Button
              key={a}
              active={a !== 'Fold'}
              title={a + (a === 'Raise' || a === 'Call' ? ' +' + raiseBy(s) : '')}
              disabled={
                rolling ||
                (a === 'Raise' && s.chips < raiseBy(s)) ||
                (id === 'pai' && s.selected.length !== 2)
              }
              onPress={() => perform(a)}
            />
          ))
        ) : noFunds ? (
          <Button title="Back to floor · Exchange chips" onPress={leave} />
        ) : (
          <>
            {rules.stakes.map((n, i) => (
              <Chip
                key={n}
                idx={i}
                selected={s.stake === n}
                size={short || width < 500 ? 46 : 63}
                disabled={rolling || s.chips < n * (extra ? 2 : 1)}
                n={n}
                press={() => {
                  cue('chip');
                  set({ ...s, stake: n });
                }}
              />
            ))}
            <Button
              title={starting(id) + ' · ' + totalStake(s)}
              active
              disabled={rolling || !canStart(s)}
              onPress={() => perform(starting(id))}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
