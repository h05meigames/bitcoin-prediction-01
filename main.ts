// bitcoin-prediction-01 — Bitcoin Prediction Price Tomorrow
// Slug: u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe
// Target close: 6 December 2026 (the day after entries close, 5 Dec 14:20 UTC).
// Market context at build time (3 Dec 2026 ~23:50 WIB, CoinGecko):
//   BTC $54,240, -9.25% in 24h; 27 Nov $60,510 -> 2 Dec ~$59,633 ->
//   3 Dec flush to ~$54,180. A sharp one-day selloff after a slow drift down.
//
// v1 (draft in-session):
//   "Bitcoin closes at $56,000 on December 6. After falling from $59,600 to
//   $54,200 in one day, the sharp drop looks overdone and should bounce back
//   toward $56,000. If it closes below $53,000 instead, the bounce idea is wrong."
//   (measured: 221 characters)
//   Known defects to fix in v2 (measured from the v1 output, see commit):
//   (1) "$56,000" stated twice — pure repetition.
//   (2) "looks overdone" is vibes, no mechanism (no buyer, flow or level).
//   (3) "should bounce back toward" hedges and gives no chain from cause
//       to number: nothing explains why $56,000 and not $55,000 or $57,000.
//   (4) The drop is never quantified (-9.2% / $5,400), so the reasoning
//       stays abstract.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes at $56,000 on December 6. After falling from $59,600 to $54,200 in one day, the sharp drop looks overdone and should bounce back toward $56,000. If it closes below $53,000 instead, the bounce idea is wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
