# Joker ruleset

Ruleset ID: `owner-joker-v1`

“Joker” names several unrelated games. This preset records the product owner’s four-player Old Maid-style version.

## Setup and play

- Exactly four players use a standard 52-card deck plus one joker.
- Randomly shuffle and deal all 53 cards as evenly as possible. Player 1 begins unless already safe after initial pair removal; then the next nonempty seat begins.
- Each hand immediately discards every available pair of equal ranks. The joker never pairs.
- On a turn, draw one face-down card from the next clockwise player who still has cards.
- Any equal-rank pair created by the draw is discarded immediately.
- A player with no cards is safe and is skipped for all later draws.
- When only one player still holds cards, that player holds the joker and loses.

## Interface-only controls

- Before the first draw, human players clear their opening pairs in seat order. Computers clear their own pairs automatically.
- The avatar of the next active seat to the left appears beside their face-down cards. Tap one or drag it into your hand.
- A drawn card lands in your hand. If it matches, the turn waits for your discard. For opening and drawn pairs, select two equal ranks and drag either selected card onto the table or tap Discard. Pairs land together face up at scattered positions.
- **Random shuffle & draw** first shuffles the target hand, then draws a random position.
- **Shuffle my hand** randomizes the order of the active player’s cards.
- Selecting two cards and choosing **Switch 2 cards** swaps only their visible positions.

Shuffling, switching and reordering never discard cards.

Source: the product owner’s descriptions on 2026-11-26 and 2026-11-27, with [Pagat’s Old Maid family overview](https://www.pagat.com/passing/oldmaid.html) for terminology and comparison.

## Solo computer opponents

Solo mode provides one human and three **random** computers. At the owner’s request, there is no difficulty selector. Computers randomly choose a face-down position after shuffling and shuffle their remaining hand. Selection receives only target card count, never identities or ranks. Local play and human shuffle/switch controls remain available.

`src/games/joker/table.ts` owns setup, prepared turns, validated draws, the public discard pile, safe-seat skipping and final loser detection. `computer.ts` separates count-only random selection from trusted shuffle/draw execution. In `app/play/joker.tsx`, bots wait 650 ms before each draw and finish playback before the next turn. Bot draws are concealed until they form a public pair. The final Joker flips publicly before the results table. Counts, pair totals, retry, exit and rematch controls are available, including spectating after the human is safe.

Tests finish 60 seeded random games with 53-card accounting, 26 pairs and one final Joker, and cover initial safe seats, invalid draws and spectating. Physical-phone testing remains outstanding. No betting, scoring or traditional rules changed.

## Agent notes (moved from AGENTS.md, 2026-12-28)

- “Joker” is the owner’s `owner-joker-v1` Old Maid-style preset: exactly four players, 52 cards plus one joker, equal-rank pairs, clockwise draws from the next nonempty hand, and the final joker holder loses. Shuffle and switch controls alter hand order only.
- Joker solo: `src/games/joker/table.ts` owns setup/preparation/draw/pair/loser transitions; `computer.ts` chooses positions using only a card count and executes shuffles; `computer.test.ts` verifies complete games, draw traces, and safe-seat handling; `app/play/joker.tsx` sequences the shared deal and card transfers before committing each turn. Solo turns prepare automatically. The next active player to the left appears on the felt with their face-down cards. Tap a card or drag it into your hand, or use Random shuffle & draw. Human players select both cards of each opening or drawn pair and drag them to the felt or tap Discard. Bots discard automatically. Face-up pairs scatter across the center. `CardDragGesture.tsx` allows a vertical lift on touch while the hidden row remains horizontally scrollable. `src/components/JokerMotion.tsx` renders the scattered pairs and final flip. Read `docs/JOKER_RULESET.md` for random-only behavior.
