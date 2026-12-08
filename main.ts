import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch = `The Quiet Auction
You bid on haunted objects at an auction where speaking wakes the lot — speak and the ghost raises the price — so every bid is a nod, a blink, or a finger held up one heartbeat too long.
A cursed violin slides onto the block, and you clock the rival bidders' tells, raise one finger to bid, and freeze before the gavel falls; win it and its ghost moves in with you.
Each midnight unveils a fresh catalogue of haunted lots and ghosts with grudges still warm, while rival bidders shuffle their tells and your cabinet of won curiosities grows — outbid them all and the final gavel falls for you.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch);
