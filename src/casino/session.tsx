import { useWallet } from '../arcade/WalletProvider';

export function useCasino() {
  const { wallet, saveChips, busy, ready, failed } = useWallet();
  const balance = wallet.casinoChips ?? 0;
  return {
    balance,
    busy,
    ready,
    failed,
    setBalance: (after: number) => saveChips({ kind: 'round', before: balance, after }),
  };
}
