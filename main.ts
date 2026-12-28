import { readFileSync, writeFileSync } from "node:fs";

const inputPath = process.argv[2] ?? "/input/input.txt";
const outputPath = process.argv[3];

const content = readFileSync(inputPath, "utf8");

const lines = content === "" ? [] : content.split("\n");
if (content !== "" && content.endsWith("\n")) lines.pop();

const last = new Map<string, number>();
for (let i = 0; i < lines.length; i++) last.set(lines[i], i);

const out = lines.filter((_, i) => last.get(lines[i]) === i).join("\n");
const result = lines.length === 0 ? "" : out + "\n";

if (outputPath) writeFileSync(outputPath, result, "utf8");
else process.stdout.write(result);
