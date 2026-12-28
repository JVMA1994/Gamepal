import { Stack } from 'expo-router';
import { useWallet } from '@/src/arcade/WalletProvider';
import { Text } from 'react-native';

export default function CasinoLayout() {
  const { ready, failed } = useWallet();
  if (!ready) return <Text>{failed ? 'Unable to load wallet' : 'Opening Soltini…'}</Text>;
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        orientation: 'landscape',
        contentStyle: { backgroundColor: '#100c1c' },
      }}
    />
  );
}
