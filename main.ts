import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = `Name: The Wandering Ladle
Hook: You run a soup cart that rolls into a different night market every evening, and every regular orders in hand gestures you have to decode before their patience runs out.
Core loop: In the first thirty seconds you light the stove, read your first customer's gestures, and ladle the soup they actually meant before their patience runs out.
Why replay: Every market shuffles its stalls, regulars, and gesture dialect, your recipe book keeps every dish you have ever guessed right, and each night hides one secret customer who pays in map fragments; collect all ten and the fabled Hundredth Market opens.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH + "\n", "utf8");
