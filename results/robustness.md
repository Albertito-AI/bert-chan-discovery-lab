# What the existing catalogue could already find

The [diagnostic protocol](../protocol/diagnostic.md) specifies the paired comparison of two search services. We added a simpler playlist comparator **after** that comparison. It asks how far a reader could get by searching existing catalogue terms alone. Treat it as an exploratory check.

| Method | All prompts | English | Other languages combined |
| --- | ---: | ---: | ---: |
| Original service, archived | 0/24 | 0/8 | 0/16 |
| Revised service, archived | 17/24 | 7/8 | 10/16 |
| Revised playlist rules, offline | 17/24 | 7/8 | 10/16 |
| Existing names and tags alone, offline | 8/24 | 3/8 | 5/16 |

Each score counts the assigned playlist in first place. A recommendation of a single song scores zero, even if a listener might enjoy it. The original and revised service results give 17 gains, no losses and seven shared misses. The revised service retains all eight hits from names and tags alone and adds nine. These comparisons describe a small synthetic test. They cannot identify which individual rule helped or establish a change in listening.

## How to reproduce the check

From the repository root, run `npm test` and `npm run evaluate:diagnostic` with Node 20 or later. Run `node scripts/diagnostic.mjs --json` for every prediction, matched phrase, theme total and scoring decision. No installation or network access is required.

The [script](../scripts/diagnostic.mjs) checks the frozen input and output digests, joins [prompts](../data/diagnostic.json) and [service results](paired.json) by position, language and target, and recomputes each hit from the response status, error and identifier. It does not call the historical services. No prompts repeated after normalisation within this diagnostic or between it and the 16 development cases. Similar meanings and shared vocabulary remain possible.

For the supplementary comparator we use the two playlist names and explicit theme tags in [songs.json](../data/songs.json). We lowercase, decompose characters, remove combining marks in U+0300–U+036F, recompose, map **đ** to **d**, and collapse punctuation and spaces. Each candidate must contain an exact contiguous catalogue phrase in the normalised question. Han, Thai and Hangul phrases can occur within unspaced text. Other phrases require word boundaries. Longest match wins by UTF-16 length with ties settled by playlist slug in English sort order. No match means abstention. There are no extra synonyms, time rules or checks for music intent. This comparator hit items 3, 4, 5, 7, 11, 17, 22 and 24.

## The seven retained errors

| Item | Intended playlist | Revised service returned | Offline playlist rules returned |
| ---: | --- | --- | --- |
| 2 | Wind & Rain | Individual song | No match |
| 6 | After Midnight | Individual song | No match |
| 9 | Love in the Little Things | Individual song | No match |
| 12 | Missing You | Individual song | No match |
| 14 | After Midnight | Wind & Rain | Wind & Rain |
| 16 | Wind & Rain | Individual song | No match |
| 18 | Love in the Little Things | No result | No match |

All five individual-song results were 苦到像子彈下去誰知道. The standalone rules search playlists only, which explains why the two implementations can agree on the score while returning different results. Item 6 uses “2am” without the spaces the time rule expects. In item 14, Vietnamese *giờ* (hour) and *gió* (wind) both reduce to *gio*. The diagnostic preserves the error. Any subsequent repair needs fresh questions for evaluation.
