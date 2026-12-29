import { useEffect, useReducer, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, type GestureResponderEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { actions, input, remaining, runner, speed, type Runner } from '../games/run/engine';
import { route } from '../games/run/route';

// Best distance this session, shown on the score card.
let best = 0;

export function RunHud({ r, exit }: { r: Runner; exit: () => void }) {
  const inset = useSafeAreaInsets();
  const [, refresh] = useReducer((n) => n + 1, 0);
  useEffect(() => {
    const id = setInterval(refresh, 80);
    return () => clearInterval(id);
  }, []);
  const start = useRef<{ x: number; y: number } | null>(null);
  function swipe(e: GestureResponderEvent) {
    if (!start.current) return;
    const x = e.nativeEvent.pageX - start.current.x,
      y = e.nativeEvent.pageY - start.current.y;
    if (Math.max(Math.abs(x), Math.abs(y)) < 22) return;
    input(r, Math.abs(x) > Math.abs(y) ? (x < 0 ? 'Left' : 'Right') : y < 0 ? 'Jump' : 'Slide');
    start.current = null;
  }
  const button = (name: string, press: () => void, primary = false) => (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        press();
        refresh();
      }}
      style={[s.box, primary && { backgroundColor: '#ffcc54' }]}
    >
      <Text style={[s.text, primary && { color: '#22183a' }]}>{name}</Text>
    </Pressable>
  );
  const action = actions[r.kind];
  const hint =
    action === 'Dodge'
      ? r.lane === r.blocked
        ? r.lane > 0
          ? '← Left'
          : 'Right →'
        : 'Stay in lane'
      : action === 'Jump'
        ? '↑ Jump'
        : '↓ Slide';
  const countdown = remaining(r) / speed(r);
  const intro = r.phase === 'intro',
    over = r.phase === 'over';
  const score = Math.floor(r.total) + ' m · ' + r.cleared + ' cleared';
  if (over) best = Math.max(best, Math.floor(r.total));
  const banner = (big: string, small: string) => (
    <View pointerEvents="box-none" style={[s.banner, { marginTop: inset.top + 40 }]}>
      <View pointerEvents="none" style={[s.box, { paddingHorizontal: 22, paddingVertical: 12 }]}>
        <Text style={[s.text, { fontSize: 30, color: '#ffcc54' }]}>{big}</Text>
        <Text style={s.text}>{small}</Text>
      </View>
    </View>
  );
  return (
    <View style={StyleSheet.absoluteFill}>
      <View
        style={StyleSheet.absoluteFill}
        onStartShouldSetResponder={() => true}
        onResponderGrant={(e) => {
          start.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
        }}
        onResponderMove={swipe}
        onResponderRelease={swipe}
        onResponderTerminate={() => {
          start.current = null;
        }}
      />
      {r.phase === 'chase' ? (
        <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
          {banner(r.scene < 1.1 ? 'Uh oh…' : 'RUN!', r.scene < 1.1 ? 'The monkey is coming down the steps' : 'Get away from the monkey!')}
          <View style={[s.row, { position: 'absolute', right: inset.right + 10, top: inset.top + 10 }]}>
            {button('Skip', () => {
              r.phase = 'playing';
              r.scene = 0;
            })}
          </View>
        </View>
      ) : r.phase === 'caught' ? (
        banner(r.scene < 2.05 ? 'Caught!' : 'Monkey wins!', r.scene < 2.05 ? 'The monkey jumped on you' : 'It claims victory on your chest')
      ) : intro ? (
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}
          style={{ backgroundColor: '#0c102e55' }}
        >
          <View style={[s.box, { padding: 20, gap: 10, maxWidth: 440 }]}>
            <Text style={s.gold}>SWAYAMBHU ◆ KATHMANDU DASH</Text>
            <Text style={[s.text, { fontSize: 26 }]}>Uh oh!</Text>
            <Text style={[s.text, { fontSize: 16 }]}>You looked at the monkey the wrong way and now it's angry.</Text>
            <Text style={s.text}>Run from the foot of the steps to Jamal and back. Don't let it catch you!</Text>
            <Text style={s.text}>Swipe or use arrow keys · Two lanes in the market</Text>
            <Text style={s.gold}>← Left ↑ Jump ↓ Slide Right →</Text>
            <View style={s.row}>
              {button('Not now', exit)}
              {button(
                'Run!',
                () => {
                  r.phase = 'chase';
                  r.scene = 0;
                },
                true,
              )}
            </View>
          </View>
        </ScrollView>
      ) : over ? (
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}
          style={{ backgroundColor: '#0c102e55' }}
        >
          <View style={[s.box, { padding: 20, gap: 8, maxWidth: 440 }]}>
            <Text style={s.gold}>KATHMANDU DASH ◆ SCORE</Text>
            <Text style={[s.text, { fontSize: 26 }]}>The monkey got you!</Text>
            <View style={[s.row, { gap: 14, marginVertical: 4 }]}>
              {[
                ['Distance', Math.floor(r.total) + ' m'],
                ['Cleared', String(r.cleared)],
                ['Turns', String(r.turns)],
                ['Best', best + ' m'],
              ].map(([label, value]) => (
                <View key={label} style={{ alignItems: 'center' }}>
                  <Text style={[s.text, { fontSize: 20 }]}>{value}</Text>
                  <Text style={s.gold}>{label}</Text>
                </View>
              ))}
            </View>
            <Text style={s.text}>
              Tripped by the {r.kind.toLowerCase()} near {route(r.d).name} ·{' '}
              {action === 'Dodge' ? 'change lanes next time' : action === 'Jump' ? 'jump over it next time' : 'slide underneath next time'}
            </Text>
            <View style={s.row}>
              {button('Back to the temple', exit)}
              {button(
                'Try again',
                () => {
                  Object.assign(r, runner(r.seed + 1));
                  r.phase = 'chase';
                },
                true,
              )}
            </View>
          </View>
        </ScrollView>
      ) : r.phase === 'playing' ? (
        <View
          pointerEvents="box-none"
          style={[
            s.row,
            {
              marginTop: inset.top + 10,
              marginLeft: inset.left + 10,
              marginRight: inset.right + 10,
              justifyContent: 'space-between',
            },
          ]}
        >
          <View pointerEvents="none" style={[s.box, { flexShrink: 1 }]}>
            <Text style={s.gold}>{score}</Text>
            <Text style={s.text}>{route(r.d).name}</Text>
          </View>
          <View pointerEvents="none" style={[s.box, countdown < 0.82 && { backgroundColor: '#006d61' }]}>
            <Text style={s.text}>
              {countdown < 3 ? hint + ' · ' + r.kind : r.dir > 0 ? 'To Jamal' : 'To Swayambhu'}
            </Text>
            <Text style={s.gold}>
              {countdown < 3
                ? countdown < 0.82
                  ? 'NOW'
                  : Math.ceil(remaining(r)) + ' m'
                : Math.round(speed(r) * 3.6) + ' km/h'}
            </Text>
          </View>
          <View style={s.row}>
            {button('Walk', exit)}
            {button('Pause', () => {
              r.phase = 'paused';
            })}
          </View>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}
          style={{ backgroundColor: '#0c102e55' }}
        >
          <View style={[s.box, { padding: 20, gap: 10 }]}>
            <Text style={s.gold}>SWAYAMBHU ◆ BASANTAPUR ◆ ASON ◆ JAMAL</Text>
            <Text style={[s.text, { fontSize: 26 }]}>
              Paused
            </Text>
            <Text style={s.text}>
              {score + ' · ' + r.turns + ' turns'}
            </Text>
            <Text style={s.text}>Swipe or use arrow keys · Two lanes in the market</Text>
            <Text style={s.gold}>← Left ↑ Jump ↓ Slide Right →</Text>
            <View style={s.row}>
              {button('Back to the temple', exit)}
              {button('Resume', () => (r.phase = 'playing'), true)}
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  box: {
    backgroundColor: '#161431ed',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 15,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cab6ed',
  },
  text: { color: 'white', fontSize: 14, fontWeight: '800', textAlign: 'center' },
  banner: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  gold: { color: '#ffd063', fontWeight: '900', fontSize: 13, textAlign: 'center' },
});
