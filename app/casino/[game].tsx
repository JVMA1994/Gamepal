import { useRef } from 'react';
import { useCasino } from '@/src/casino/session';
import { minimumStack } from '@/src/casino/round';
import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { floor } from '@/src/casino/floor';
import { Salon } from '@/src/casino/Salon';
import { SlotMachine } from '@/src/casino/SlotMachine';

export default function CasinoGame() {
  const { game, station } = useLocalSearchParams<{ game: string; station?: string }>();
  const router = useRouter();
  const seat = station === undefined ? floor.find((s) => s.game === game) : floor[Number(station)];
  // Check at entry only. A live hand may have the entire stack on the felt.
  const entry = useRef(useCasino().balance);
  if (!seat?.game || seat.game !== game || entry.current < minimumStack(seat.game))
    return <Redirect href="/casino" />;
  const Screen = seat.game === 'slot' ? SlotMachine : Salon;
  return <Screen key={floor.indexOf(seat)} station={seat} leave={() => router.dismissTo('/casino')} />;
}
