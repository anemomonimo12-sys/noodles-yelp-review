import { mkdirSync, writeFileSync } from "node:fs";

// Revised: "last four dates" ties the unwashed bowls to the situationship
// punchline, and composing from beats keeps the one-liner easy to tighten.
const beats = [
  "★☆☆☆☆ He tore me open at 2:12 a.m. whispering \"we have to stop meeting like this,\"",
  "then ate me over four unwashed bowls from our last four dates.",
  "One star: I'm not your situationship, I'm soup.",
];
const line = beats.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
