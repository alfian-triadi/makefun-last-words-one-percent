// Last Words at One Percent — make.fun entry.
// Writes the battery's last words (exactly one line) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You ignored me at 20%, at 10%, at 5% — and now at 1% I'm suddenly your whole world.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
