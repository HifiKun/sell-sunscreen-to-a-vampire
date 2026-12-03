import { mkdirSync, writeFileSync } from "node:fs";

// One line that sells sunscreen to a vampire: after four centuries of
// dodging the sun, the pitch is not protection — it is getting his
// daylight life back. SPF 100 turns sunlight from a death sentence into
// mere weather, and brunch — the most daytime meal there is — is back
// on the menu. The vampire buys because the bottle buys back the day.
const LINE =
  "Four hundred years of dodging the sun ends with one bottle: SPF 100 turns daylight from a death sentence into weather \u2014 buy it, and brunch is back on the menu.";

if ([...LINE].length > 199) {
  throw new Error(`line is ${[...LINE].length} characters, over the 199 limit`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be a single non-empty line");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
