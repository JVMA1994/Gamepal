import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ReactNode } from 'react';
export const cream = '#fff3d9',
  brass = '#efbd69',
  dark = '#19151b';
export function Button({
  title,
  onPress,
  active,
  disabled,
  label,
}: {
  title: string;
  onPress: () => void;
  active?: boolean;
  disabled?: boolean;
  label?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label ?? title}
      accessibilityState={{ disabled, selected: active }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        ui.button,
        active && { backgroundColor: brass, borderColor: cream },
        { opacity: disabled ? 0.44 : pressed ? 0.74 : 1 },
      ]}
    >
      <Text style={[ui.bold, active && { color: dark }]}>{title}</Text>
    </Pressable>
  );
}
export function Panel({ children }: { children: ReactNode }) {
  return (
    <View style={ui.cover} accessibilityViewIsModal>
      <ScrollView style={ui.panel} contentContainerStyle={{ padding: 14, gap: 10, alignItems: 'center' }}>
        {children}
      </ScrollView>
    </View>
  );
}
export const ui = StyleSheet.create({
  screen: { flex: 1, backgroundColor: dark },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 7 },
  button: {
    minWidth: 44,
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#886948',
    backgroundColor: '#231c20f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bold: { fontWeight: '800', color: cream, fontSize: 15, textAlign: 'center' },
  text: { color: cream, textAlign: 'center', lineHeight: 20, fontSize: 14 },
  eyebrow: { color: brass, fontSize: 13, fontWeight: '800', letterSpacing: 2, textAlign: 'center' },
  title: { fontFamily: 'Lilita', fontSize: 29, color: cream, textAlign: 'center' },
  cover: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#0d090dc7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 9,
  },
  panel: {
    width: '100%',
    maxWidth: 510,
    flexGrow: 0,
    backgroundColor: '#21191c',
    borderRadius: 20,
    borderColor: '#b78855',
    borderWidth: 1,
  },
});
