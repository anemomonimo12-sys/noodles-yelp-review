import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ He tore me open at 2:12 a.m. whispering \"we have to stop meeting like this,\" then ate me over four unwashed bowls from our last meetings. One star: I'm not your situationship, I'm soup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
