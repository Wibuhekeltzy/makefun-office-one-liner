// The Office One-Liner Open — make.fun entry
// One short office-life joke in a real coworker's voice. The twist is earned
// by the setup: a name label never protected the lunch, but a scarier label did.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Someone kept stealing my labeled lunch, so today I labeled it 'Q3 Performance Reviews — Do Not Touch' and it's the first meal that's survived till noon.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
