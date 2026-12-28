import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";

const main = new URL("./main.ts", import.meta.url).pathname;

function run(input) {
  const dir = mkdtempSync(join(tmpdir(), "dd-"));
  const inp = join(dir, "in.txt");
  const outp = join(dir, "out.txt");
  writeFileSync(inp, input, "utf8");
  execFileSync(process.execPath, ["--experimental-strip-types", main, inp, outp]);
  const r = readFileSync(outp, "utf8");
  rmSync(dir, { recursive: true, force: true });
  return r;
}

test("duplicates keep last", () => {
  assert.equal(run("a\nb\na\nc\nb\n"), "a\nc\nb\n");
});

test("empty input", () => {
  assert.equal(run(""), "");
});

test("no trailing newline", () => {
  assert.equal(run("x\ny\nx"), "y\nx\n");
});

test("empty lines", () => {
  assert.equal(run("a\n\na\n\n"), "a\n\n");
});

test("large input 100k", () => {
  const lines = [];
  for (let i = 0; i < 100000; i++) lines.push("line" + (i % 1000));
  const input = lines.join("\n") + "\n";
  const r = run(input);
  const outLines = r.split("\n").slice(0, -1);
  assert.equal(outLines.length, 1000);
  assert.equal(outLines[0], "line0");
});
