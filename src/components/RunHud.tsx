import { useEffect, useReducer, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, type GestureResponderEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { actions, input, remaining, runner, speed, type Runner } from '../games/run/engine';
import { route } from '../games/run/route';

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
      {r.phase === 'playing' ? (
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
              {intro ? 'Kathmandu Dash' : over ? 'Run over' : 'Paused'}
            </Text>
            <Text style={s.text}>
              {intro
                ? 'Run to Jamal bus park and back. Turns are automatic.'
                : score + ' · ' + r.turns + ' turns'}
            </Text>
            {over && (
              <Text style={s.gold}>
                {r.kind} ·{' '}
                {action === 'Dodge'
                  ? 'Change lanes'
                  : action === 'Jump'
                    ? 'Jump over it'
                    : 'Slide underneath'}
              </Text>
            )}
            <Text style={s.text}>Swipe or use arrow keys · Two lanes in the market</Text>
            <Text style={s.gold}>← Left ↑ Jump ↓ Slide Right →</Text>
            <View style={s.row}>
              {button('Walk', exit)}
              {button(
                intro ? 'Start' : over ? 'Retry' : 'Resume',
                () => {
                  if (over) Object.assign(r, runner(r.seed));
                  r.phase = 'playing';
                },
                true,
              )}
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
  gold: { color: '#ffd063', fontWeight: '900', fontSize: 13, textAlign: 'center' },
});
