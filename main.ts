// One Line, Anyone: Advice for a Fresh Start
// main.ts — re-runs the local judging pass over the shortlist of candidate
// lines built during development, picks the highest-scoring line, gates it,
// and writes exactly that one line to /output/entry.txt (no trailing newline).
// No network, no dependencies, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  actionable: number; // 0-30: advice you can act on today
  warmth: number; // 0-25: kind voice in a hard moment, not a lecture
  insight: number; // 0-20: specific and true about beginning again
  freshness: number; // 0-15: avoids worn journey/chapter/silver-lining phrases
  craft: number; // 0-10: concise, rhythmic, easy to remember and repeat
};

// Local DEV rubric scores (development judging only — NOT the real judge).
const CANDIDATES: Candidate[] = [
  { text: "Keep one photo from your old life on the wall, so the new one starts with something already yours.", actionable: 26, warmth: 22, insight: 18, freshness: 13, craft: 8 },
  { text: "Make your bed in the new place before you unpack anything, so day one already has one thing finished.", actionable: 29, warmth: 18, insight: 15, freshness: 12, craft: 8 },
  { text: "Eat one real meal at a real table before you decide anything big about the life ahead.", actionable: 28, warmth: 20, insight: 15, freshness: 12, craft: 8 },
  { text: "Introduce yourself by the name you want now, and let the new life hear it first from you.", actionable: 24, warmth: 20, insight: 18, freshness: 14, craft: 8 },
  { text: "Call one person who knew you before and tell them who you are now, so the fresh start has a witness.", actionable: 25, warmth: 23, insight: 17, freshness: 13, craft: 8 },
  { text: "Keep one hour the same every morning, so the new life has at least one steady place to stand.", actionable: 26, warmth: 19, insight: 18, freshness: 13, craft: 8 },
  { text: "Unpack one drawer tonight and leave the rest boxed, so the new room already knows where something lives.", actionable: 27, warmth: 18, insight: 16, freshness: 12, craft: 8 },
  { text: "Write down one thing you kept from before, and build the new days around what survived, not what broke.", actionable: 22, warmth: 21, insight: 18, freshness: 13, craft: 8 },
  { text: "Keep one photo from your old life on the wall, so your new life starts with something already yours.", actionable: 26, warmth: 23, insight: 18, freshness: 13, craft: 9 },
  { text: "Hang one photo from your old life on the wall today, so your new life starts with something already yours.", actionable: 28, warmth: 23, insight: 18, freshness: 13, craft: 9 },
  { text: "Hang one photo from your old life beside your bed tonight, so your new life starts with something already yours.", actionable: 28, warmth: 24, insight: 18, freshness: 13, craft: 9 },
];

function total(c: Candidate): number {
  return c.actionable + c.warmth + c.insight + c.freshness + c.craft;
}

function gateOk(text: string): boolean {
  if (text.length < 1 || text.length > 120) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  if (!text.endsWith(".")) return false;
  for (const ch of text) {
    const code = ch.codePointAt(0) as number;
    if (code < 0x20 || code === 0x7f) return false;
  }
  return true;
}

const eligible = CANDIDATES.filter((c) => gateOk(c.text));
if (eligible.length === 0) throw new Error("no candidate passes the gate");
let best = eligible[0];
for (const c of eligible) {
  if (total(c) > total(best)) best = c;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== best.text) throw new Error("read-back mismatch");
console.log(`picked (${total(best)} DEV): ${best.text}`);
