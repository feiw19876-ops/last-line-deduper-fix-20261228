# Last-Line Deduper

![badge](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/feiw19876-ops/last-line-deduper-fix-20261228/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/feiw19876-ops/last-line-deduper-fix-20261228/reward.svg)

Bounty: https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133

## Algorithm

1. Read input as UTF-8, split on `\n`. A trailing newline drops the final empty piece; an empty file yields no lines.
2. First pass: record each line's last index in a `Map` (O(1) per lookup).
3. Second pass: keep a line iff its index equals its recorded last index, preserving original order of last occurrences.
4. Join kept lines with `\n` and append a trailing `\n` when non-empty.

Empty lines are real lines and are deduped like any other. CRLF is not normalized.

## Complexity

Time O(n), space O(n) where n is the number of lines; single pass to build the map plus one filter pass. No quadratic scans.

## Run

```
node main.ts [input] [output]
```
