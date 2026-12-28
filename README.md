# From a Question to a Second Song

**Bert Chan Discovery Lab** · Albert Tan Sin Hon · 28 December 2026

[Read the white paper](paper/white-paper.md) · [Download the PDF](paper/second-song.pdf) · [Visit the study page](https://alberttansinhon.com/listen-and-learn/study/)

A visitor who remembers a tune's title has an easy search. What happens when all they can say is that they want a song for a rainy evening? This project traces how an artist's catalogue can answer that question and tests what the first answer actually contains.

[Listen by theme](https://alberttansinhon.com/listen-and-learn/playlists/) · [Artist channel](https://www.youtube.com/@chanxinghong) · [Research agent](https://albert-agent-network.travelingbert.chatgpt.site/search?q=Bert%20Chan%20songs%20for%20a%20rainy%20evening) · [Author](https://alberttansinhon.com/) · [ORCID](https://orcid.org/0009-0001-8996-7933)

## What we observed

The pilot examines 55 songs, eight playlists and 40 synthetic questions in two distinct stages. No viewer histories, private queries, audio or lyrics are included.

| First result equals the assigned playlist | Original | Revised | How to interpret it |
| --- | ---: | ---: | --- |
| 16 development questions | 2 | 16 | Used for tuning |
| 24 new questions in six languages | 0 | 17 | First paired evaluation on a separate set |
| Same 24 with catalogue names and tags alone | — | 8 | Supplementary comparison added afterwards |

A question about two in the morning went to a weather playlist because two Vietnamese words collapsed into the same spelling. [All seven misses](results/robustness.md) remain in the record. Later repairs to the live service do not change these measurements. This study establishes no effect on views, revenue or independent AI recommendations.

## Reproduce it locally

With Node.js 20 or newer, no installation or account is needed.

```sh
npm test
npm run evaluate
npm run evaluate:diagnostic
node scripts/evaluate.mjs --query "Bert Chan songs for a rainy evening"
node scripts/listening.mjs
```

The first evaluator replays the [development cases](data/benchmark-2026-12-28.json). The second recalculates the [paired outcomes](results/paired.json) using the [fresh diagnostic questions](data/diagnostic.json) and runs the [standalone playlist matcher](src/rank.mjs) and tag comparison. The full historical services contained other resources. Their top results are archived, so a local reader can verify scores without running those services. See the [diagnostic protocol](protocol/diagnostic.md).

## Test the next decision

The [listening protocol](protocol/listening.md) specifies four weeks of feature rotation and the [empty observation form](protocol/weekly.csv). The last command will return incomplete until an operator supplies verified data in a separate local copy. Keep completed forms private. No ad budget or third-party contact forms part of this study.

The dated source data stay frozen. The daily [workflow](https://github.com/Albertito-AI/bert-chan-discovery-lab/actions) checks whether the current guide, its public metadata and the agent agree. It never plays a song. To run the live check separately use `node scripts/live-check.mjs`. A failure can mean unavailable access, a stale release or a changed interface. Check before drawing conclusions.

The daily job is scheduled for 08.10 UTC. During BC01 it checks the two sequences against their archived order, the fallback button, the study PDF and the served feature script against its checked-in copy. It calculates the expected destination without executing remote code. A delayed or missed run must be logged. A successful run cannot establish what any particular visitor saw.

See the [launch record](results/launch.md) for dated actions, verification and remaining uncertainties.

## Attribution and boundaries

Albert Tan Sin Hon also produces music as Bert Chan (陳信宏). This is a first-party research project. The author has a promotional and prospective commercial interest in the method. Read [the rights statement](RIGHTS.md) before reuse. Please do not submit private data in issues.
