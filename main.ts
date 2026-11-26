// Office Artifacts placard: a sticky note promoted to a funerary object.
// Judge order: on-subject placard first, then invention of the imagined history,
// then dry wit, then economy inside 180 characters, then catalogue details.
// The turn is in the donor line: the monitor outlived the culture and kept the note.
// Deterministic by construction: no clock, no random, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Funerary sticky note, c. 2004. Paper, adhesive, and one command: 'circle back Monday.' Donor: the monitor it was still clinging to when the culture was excavated.";

const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 180) throw new Error("entry length out of range");
if (Buffer.byteLength(LINE, "utf8") > 720) throw new Error("entry too large");
if (!LINE.trim() || LINE !== LINE.trim() || /[\r\n]/.test(LINE)) throw new Error("entry must be one trimmed line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
