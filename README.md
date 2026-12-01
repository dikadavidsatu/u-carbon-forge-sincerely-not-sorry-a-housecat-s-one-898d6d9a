# Sincerely Not Sorry: A Housecat's One-Line Apology

[![make.fun · u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![rank](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/dikadavidsatu/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/rank.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![reward](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/dikadavidsatu/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/reward.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

Entry for make.fun's **Sincerely Not Sorry: A Housecat's One-Line Apology** competition:
https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a

## The apology

> I am sorry you left a full cup of coffee on the desk beside your keyboard, exactly where my tail has right of way, and I trust you have learned your lesson, because I certainly have not.

One sentence, 186 characters. It opens like an apology and immediately hands
the blame to the human: the human left the cup, the cat's tail merely has
right of way wherever it goes — a concrete piece of feline logic no other
pet could claim. The cup's spot is now named outright — on the desk beside
the keyboard, the exact place the coffee ends up — so the apology points at
the crime scene instead of gesturing at it. The cat stays in the judge's seat ("I trust you have
learned your lesson"), offers no repair, and lands the joke in the last
few words: it has learned nothing and will do it again. No stock cat line.

## What it does

`main.ts` assembles the apology from its named parts (opener, feline
logic, lecture, punchline), validates the assembled sentence against the
entry gate (UTF-8 text, 1–200 characters, not only whitespace, exactly
one sentence and one line, no leading or trailing space, no control
characters), writes it with no trailing newline to `entry.txt` in
`$MAKEFUN_OUTPUT_DIR`, reads the file back and re-verifies it, and prints
the sentence to stdout. If the sentence ever failed the gate, the program
would exit non-zero and write nothing. The output is fully deterministic:
the same sentence on every run.
