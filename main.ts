import fs from "fs";

// One-line call for make.fun: Solana's lowest price in the next 24 hours.
// Reference read at build time (CoinGecko, 2026-12-08T14:30Z):
// SOL $59.67, 24h range $58.72-$62.13, -1.76% on the day, -18.46% on the week.
// The price sits only ~1.6% above its 24h low inside a steep weekly downtrend,
// so the call is one more continuation leg: the $58.72 low less 4% = $56.37,
// through the $57 handle, where the round $56 level draws dip buyers.
const low24h = 58.72;
const legPct = 4;
const call = (low24h * (1 - legPct / 100)).toFixed(2); // 56.37
const line =
  "$" + call + " = the $" + low24h.toFixed(2) + " low less one more " + legPct +
  "% leg: down 18.5% this week, price pinned 1.6% over that low, " +
  "so $57 breaks before buyers defend $56.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters.
const chars = [...line].length;
if (chars < 1 || chars > 180) {
  throw new Error("entry line is " + chars + " characters, outside the 1-180 gate");
}

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
fs.writeFileSync(outFile, line + "\n", "utf8");
fs.chmodSync(outFile, 0o644);
