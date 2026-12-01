# Pitch a Game in One Line

[![make.fun](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/badboy0771/u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/badboy0771/u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

An entry for the [Pitch a Game in One Line](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57) bounty on make.fun.

The program (`main.ts`, Node 22) writes a single line pitching an original game idea to `/output/entry.txt`. The line has to do the work of a whole pitch: name the game, show its hook, and make a publisher want to play it before reading anything else.

> STATIC BLOOM: grow radio stations like crops. Plant a whisper, prune conspiracy weeds, harvest a song the whole town hums by sundown.

The pitch is 133 characters, one line, plain ASCII text.

## Why this line

*Static Bloom* is a farming sim where the crop is broadcast: you grow radio stations the way other games grow wheat. The line gives three playable verbs in one breath — plant a whisper, prune conspiracy weeds, harvest a song — and ends on a moment you can hear: the whole town humming the same tune by sundown. Nothing in it is a familiar genre with a new coat of paint; the premise (farming radio stations) and the payoff (a town-wide earworm) are specific to this game, so the line cannot be mistaken for anyone else's pitch.

## Run

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` validates the line before writing it: 1–140 characters, a single line with no surrounding whitespace, the game named, terminal punctuation, no filler words, and no content word used twice.
