import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm the last slice in the box, and since Marco shut the lid at midnight the fridge light is the only thing that still opens up for me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
