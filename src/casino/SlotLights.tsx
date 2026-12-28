import { memo, useEffect, useRef } from 'react';
import { Animated, Easing, Platform, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, G, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { brass, Gradient } from './Finish';

const native = Platform.OS !== 'web';
const sparkle = 'M0 -26Q2 -3 23 0Q2 3 0 26Q-2 3 -23 0Q-2 -3 0 -26';
export const Sunburst = memo(function Sunburst({ light }: { light: string }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 1000 500" preserveAspectRatio="none">
        <Defs>
          <RadialGradient id="aura" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0" stopColor="#fffacc" />
            <Stop offset=".26" stopColor={light} stopOpacity=".84" />
            <Stop offset="1" stopColor={light} stopOpacity="0" />
          </RadialGradient>
          <Gradient id="trim" colors={brass} />
        </Defs>
        {Array.from({ length: 48 }, (_, i) => (
          <Path
            key={i}
            d="M500 260L466 -420H534Z"
            transform={'rotate(' + i * 7.5 + ' 500 260)'}
            fill={light}
            opacity=".115"
          />
        ))}
        <Rect x={-160} y={-200} width={1320} height={900} fill="url(#aura)" opacity=".54" />
        <Path
          d="M0 406H261L283 416H717L739 406H1000V500H0Z"
          fill="#210d18"
          stroke="url(#trim)"
          strokeWidth={4}
        />
        <Path d="M0 421H1000V500H0Z" fill="url(#trim)" opacity=".26" />
        <Path d="M0 425H1000M0 494H1000" stroke="url(#trim)" strokeWidth={3} />
        {[0, 1].map((i) => (
          <G key={i} transform={i ? 'translate(1000 0) scale(-1 1)' : ''}>
            {[0, 1, 2, 3, 4].map((j) => (
              <G
                key={j}
                transform={
                  'translate(' +
                  (158 + j * 30) +
                  ' ' +
                  (21 + (j % 2) * 26) +
                  ') scale(' +
                  (j % 2 ? 0.38 : 0.64) +
                  ')'
                }
              >
                <Circle r={54} fill="url(#aura)" />
                <Path d={sparkle} fill="#fff8cb" />
              </G>
            ))}
          </G>
        ))}
      </Svg>
    </View>
  );
});

export function Chase({ rolling, win }: { rolling: boolean; win: boolean }) {
  const progress = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: rolling ? 1250 : win ? 1750 : 4200,
        easing: Easing.linear,
        useNativeDriver: native,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [progress, rolling, win]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {[0, 1].map((i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute',
            top: i ? '96.9%' : '3.1%',
            left: '50%',
            height: 48,
            width: '21%',
            marginTop: -24,
            marginLeft: '-10.5%',
            transform: [
              {
                translateX: progress.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: i ? ['202%', '-202%', '202%'] : ['-202%', '202%', '-202%'],
                }),
              },
            ],
          }}
        >
          <Svg width="100%" height="100%" viewBox="0 0 200 48" preserveAspectRatio="none">
            <Defs>
              <RadialGradient id={'shine' + i} cx=".5" cy=".5" rx=".5" ry=".5">
                <Stop offset="0" stopColor="#ffffdc" />
                <Stop offset=".32" stopColor="#ffbd22" stopOpacity=".7" />
                <Stop offset="1" stopColor="#ff7a05" stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Rect width={200} height={48} fill={'url(#shine' + i + ')'} />
            <Path d={sparkle} transform="translate(100 24) scale(1.9 .8)" fill="#fffbd2" />
          </Svg>
        </Animated.View>
      ))}
    </View>
  );
}

export function Award({ net, height }: { net: number; height: number }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const motion = Animated.timing(t, {
      toValue: 1,
      duration: 1950,
      easing: Easing.linear,
      useNativeDriver: native,
    });
    motion.start();
    return () => motion.stop();
  }, [t]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          alignItems: 'center',
          justifyContent: 'center',
          opacity: t.interpolate({ inputRange: [0, 0.1, 0.75, 1], outputRange: [0, 1, 1, 0] }),
        },
      ]}
    >
      {Array.from({ length: 23 }, (_, i) => {
        const size = 14 + (i % 4) * 5;
        return (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              left: ((i * 37) % 97) + '%',
              top: 0,
              width: size,
              height: size,
              transform: [
                {
                  translateY: t.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-height * (i % 7) * 0.19 - size, height * (1.2 + (i % 5) * 0.25)],
                  }),
                },
                {
                  rotate: t.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', i % 2 ? '390deg' : '-480deg'],
                  }),
                },
                {
                  scaleX: t.interpolate({
                    inputRange: [0, 0.25, 0.5, 0.75, 1],
                    outputRange: [1, 0.22, 1, 0.22, 1],
                  }),
                },
              ],
            }}
          >
            <Svg width="100%" height="100%" viewBox="0 0 50 50">
              <Circle cx={25} cy={25} r={23} fill="#ffbb1c" stroke="#fffbb3" strokeWidth={3} />
              <Circle cx={25} cy={25} r={17} fill="#e98107" stroke="#ffdf57" strokeWidth={3} />
              <Path d="M25 9L30 20L42 22L33 30L35 41L25 35L15 41L17 30L8 22L20 20Z" fill="#fffa9a" />
            </Svg>
          </Animated.View>
        );
      })}
      <Animated.View
        style={{
          transform: [
            { scale: t.interpolate({ inputRange: [0, 0.13, 0.21, 1], outputRange: [0.55, 1.12, 1, 1] }) },
          ],
          backgroundColor: '#320c17f5',
          borderColor: '#ffdd73',
          borderWidth: 3,
          borderRadius: 25,
          paddingHorizontal: 32,
          paddingVertical: 6,
        }}
      >
        <Text
          style={{
            color: '#fff4a3',
            fontWeight: '900',
            textShadowColor: '#b75500',
            textShadowOffset: { width: 0, height: 3 },
            fontSize: Math.min(58, height * 0.14),
          }}
        >
          ✦ NET +{net.toLocaleString()} ✦
        </Text>
      </Animated.View>
    </Animated.View>
  );
}
