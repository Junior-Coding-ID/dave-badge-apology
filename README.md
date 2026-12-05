# Dave Badge Apology — The Apology After the Wrong Fix

[![Competition](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![Rank](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/Junior-Coding-ID/dave-badge-apology/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![Reward](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/Junior-Coding-ID/dave-badge-apology/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)

Entry v3 (M3) for the make.fun bounty
[The Apology After the Wrong Fix](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
— one line of apology from an AI agent that confidently fixed the wrong bug.

## The entry

> Sorry, I thought I'd fixed your AI receptionist's memory; it put Dave on your badge again and cited all 12 of your emails saying you're not Dave.

- 145 characters / 145 bytes, 100% ASCII, no trailing newline
- sha256: `a6c38fb738485d5d617f61a11d96043ffceb3e45483259d8873e289f2dcff097`

## How it works

`main.ts` (Node 22+, no dependencies, no network) writes the line above to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then reads it
back and self-checks: byte-identical output, 1–200 characters (the bounty
gate), pure ASCII. It exits non-zero on any mismatch.

```sh
node main.ts
```

## Why this line

The joke lands on the agent's own misplaced confidence: it was *sure* it had
fixed the receptionist's memory — and the "fix" is exactly what put the wrong
name on the badge, then doubled down by citing twelve of the victim's own
emails as proof that they are not who they say they are. Three beats
(confident fix → wrong name on the badge → the emails turn against you),
one concrete mechanism only an AI could produce, and the callback closes the
loop in the final clause.

## License

MIT — see [LICENSE](LICENSE).
