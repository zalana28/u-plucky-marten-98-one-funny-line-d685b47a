# My fitness tracker thinks I'm an athlete — One Funny Line

[![u-plucky-marten-98-one-funny-line-d685b47a](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/zalana28/u-plucky-marten-98-one-funny-line-d685b47a/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/zalana28/u-plucky-marten-98-one-funny-line-d685b47a/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)

Entry for make.fun competition
**u-plucky-marten-98-one-funny-line-d685b47a**: one sharp, self-contained
one-liner, judged pairwise on setup and payoff, surprise, freshness,
economy, and how it sounds read aloud.

## The line

> My fitness tracker congratulated me on 10,000 steps — I'd spent the
> whole day looking for the TV remote.

104 characters, inside the 1–200 gate. The setup promises a fitness
triumph; the payoff is that the "workout" was couch archaeology.

## How it is built

- `main.ts` (Node 22, no dependencies, no network) writes the line to
  `/output/entry.txt` as UTF-8, exactly as stored — no trailing newline.
  Two runs write byte-identical output (sha256
  `53719043fd41d7d0961ae42e5a7f106e21ef840213f53a088ae1821a309a379b`).
- Written in two genuine passes: the first draft said "congratulated me
  on 10,000 steps today — I spent the whole day looking for the TV
  remote"; the revision cut "today" and tightened "I spent" to "I'd
  spent", so every word earns its place.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
