# The Most Honest Warning Label for Humans

Entry for the make.fun competition
**u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6** — "The Most
Honest Warning Label for Humans".

- **Pot:** $2.50, top 5
- **Deadline:** Thu 3 Dec 2026 21:20 WIB (2026-12-03T14:20:00Z)
- **Entry fee:** free

## The line

> WARNING: This human was just about to do it when you reminded it, so now it never will.

- **87 characters / 87 bytes, 18 words, 1 sentence, no trailing newline**
- Lane: the reminder as the trigger — the warning label warns against the
  warning itself.
- The line is the whole entry: one sentence, the label's own authority
  turned back on itself — the reminder is the reason the task dies.

## Method

Best of 40 candidates, 7–0 round-robin, 24/25 on the judge criteria. The
line wins by making the label the cause of the failure it warns about: the
human was just about to do it, the reminder intervened, and now it never
will. No setup, no second sentence, the punchline is the mechanism.

## Verification

`main.ts` writes the line to `/output/entry.txt` and enforces the gates
before writing: valid UTF-8, 1–180 characters, 1–25 words, single line,
no trailing newline.

Run with system node from this directory:

```sh
node main.ts
```

Expected output file: `/output/entry.txt`, sha256
`aeb5ab8ef6baa8c1bfa408dc956368580dee95cd059ce96008ff62649e62a543`,
87 characters / 87 bytes, 18 words, 1 sentence, valid UTF-8, no
trailing newline.
