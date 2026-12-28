import { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { useWallet } from '../arcade/WalletProvider';
import type { Currency } from '../arcade/shop';
import { Button, ui } from './controls';
import { changeChips, chipRate, returnCredit } from './exchange';

type Props = { reception: boolean; close: () => void; guide: () => void; exchange: () => void };
const format = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 6 });
export function Desk({ reception, close, guide, exchange }: Props) {
  const { wallet, saveChips, busy, ready } = useWallet();
  const [buy, setBuy] = useState(true);
  const [currency, setCurrency] = useState<Currency>('coins');
  const [input, select] = useState('100');
  const [message, notify] = useState('');
  const amount = Number(input);
  const unit = currency === 'coins' && amount === 1 ? 'coin' : currency;
  const balance = wallet.casinoChips ?? 0;
  const action = { kind: buy ? ('buy' as const) : ('return' as const), amount, currency };
  const next = changeChips(wallet, action);
  const max = buy ? wallet[currency] : balance;
  const rate = chipRate[currency];
  const credit = returnCredit(wallet, currency) / (100 * rate);
  const choose = (n: string) => {
    select(n);
    notify('');
  };
  function mode(purchase: boolean, unit: Currency) {
    setBuy(purchase);
    setCurrency(unit);
    const suggested = unit === 'cash' ? (purchase ? 1 : chipRate.cash) : 100;
    choose(String(Math.min(suggested, (purchase ? wallet[unit] : balance) || suggested)));
  }
  const options =
    currency === 'cash' ? (buy ? [1, 2, 5, 10] : [100, 1000, 10000, 50000]) : [1, 100, 500, 1000];
  return (
    <View style={ui.cover}>
      <View style={[ui.panel, { maxWidth: 560 }]}>
        <View style={ui.head}>
          <Text style={ui.title}>{reception ? 'Soltini reception' : 'Chip exchange'}</Text>
          <Button title="Close" onPress={close} />
        </View>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 6 }}>
          <Text style={ui.text}>
            {format(wallet.coins)} coins · {format(wallet.cash)} cash · {format(balance)} chips
          </Text>
          {reception ? (
            <>
              <Text style={ui.sub}>
                Welcome to Soltini. The tables and slots take play chips. Exchange in-game coins or cash
                across the lobby or find a seat with the floor guide.
              </Text>
              <View style={ui.row}>
                <Button title="Chip exchange" active onPress={exchange} />
                <Button title="Floor guide" onPress={guide} />
              </View>
            </>
          ) : (
            <>
              <Text style={ui.sub}>
                1 coin = 1 chip · 1 cash = {format(chipRate.cash)} chips · 1% return fee · Play only
              </Text>
              <View style={ui.row}>
                <Button title="Buy chips" active={buy} onPress={() => mode(true, currency)} />
                <Button title="Return chips" active={!buy} onPress={() => mode(false, currency)} />
                <View style={{ width: 1, height: 28, backgroundColor: '#ae825a', marginHorizontal: 4 }} />
                {(['coins', 'cash'] as const).map((unit) => (
                  <Button
                    key={unit}
                    title={unit === 'coins' ? 'Coins' : 'Cash'}
                    active={currency === unit}
                    onPress={() => mode(buy, unit)}
                  />
                ))}
              </View>
              <View style={ui.row}>
                <TextInput
                  accessibilityLabel={buy ? 'Amount in ' + currency : 'Chips to return'}
                  keyboardType="number-pad"
                  value={input}
                  selectTextOnFocus
                  maxLength={15}
                  onChangeText={(s) => choose(s.replace(/[^0-9]/g, ''))}
                  style={[ui.button, ui.text, { width: 102, paddingHorizontal: 4 }]}
                />
                {options.map((n) => (
                  <Button
                    key={n}
                    title={format(n)}
                    active={n === amount}
                    disabled={max < n}
                    onPress={() => choose(String(n))}
                  />
                ))}
                <Button title="All" disabled={!max} onPress={() => choose(String(max))} />
              </View>
              {!buy && (
                <Text style={ui.sub}>
                  Fee {format(amount / 100)} {amount === 100 ? 'chip' : 'chips'} · Saved credit{' '}
                  {format(credit)} {currency}. Fractions carry over.
                </Text>
              )}
              <Button
                active
                disabled={!ready || busy || next === wallet}
                title={
                  !amount
                    ? 'Enter an amount'
                    : next === wallet
                      ? 'Insufficient ' + (buy ? currency : 'chips')
                      : buy
                        ? 'Spend ' +
                          format(amount) +
                          ' ' +
                          unit +
                          ' for ' +
                          format(amount * rate) +
                          (amount * rate === 1 ? ' chip' : ' chips')
                        : 'Return ' +
                          format(amount) +
                          (amount === 1 ? ' chip for ' : ' chips for ') +
                          format((amount * 99) / (rate * 100)) +
                          ' ' +
                          currency
                }
                onPress={async () => {
                  const saved = await saveChips(action);
                  notify(
                    saved
                      ? buy
                        ? 'Added ' + format(amount * rate) + (amount * rate === 1 ? ' chip' : ' chips')
                        : 'Credited ' + format((amount * 99) / (rate * 100)) + ' ' + currency
                      : 'Could not save. Try again.',
                  );
                }}
              />
              {!!message && (
                <Text accessibilityLiveRegion="polite" style={ui.text}>
                  {message}
                </Text>
              )}
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
}
