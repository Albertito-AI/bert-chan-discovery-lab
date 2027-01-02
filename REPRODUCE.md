# Discovery study · Reproducibility exercise

**One song receives more initial views but reaches fewer continuing listeners. Which ranking answers the research question?**

Use the [2 January 2027 source snapshot](https://github.com/Albertito-AI/bert-chan-discovery-lab/tree/2fbc3b37204911fa1c3b99805a9dc259e3c671ba). Write down your decision and the passage or value on which it depends before opening the guide.

<details>
<summary>Review the reasoning</summary>

Fix the denominator and observation window before comparing candidates. Repeat the ordering with a tie and one missing observation.

**Boundary of the conclusion**
Exclude unavailable observations from numerical comparisons and state the resulting coverage.

</details>

## Find the evidence

- [README.md](https://github.com/Albertito-AI/bert-chan-discovery-lab/blob/2fbc3b37204911fa1c3b99805a9dc259e3c671ba/README.md)
- [protocol/listening.md](https://github.com/Albertito-AI/bert-chan-discovery-lab/blob/2fbc3b37204911fa1c3b99805a9dc259e3c671ba/protocol/listening.md)
- [paper/white-paper.md](https://github.com/Albertito-AI/bert-chan-discovery-lab/blob/2fbc3b37204911fa1c3b99805a9dc259e3c671ba/paper/white-paper.md)
- [results/robustness.md](https://github.com/Albertito-AI/bert-chan-discovery-lab/blob/2fbc3b37204911fa1c3b99805a9dc259e3c671ba/results/robustness.md)
- [protocol/feature.cjs](https://github.com/Albertito-AI/bert-chan-discovery-lab/blob/2fbc3b37204911fa1c3b99805a9dc259e3c671ba/protocol/feature.cjs)

## Compare the workflow

Rank a frozen candidate list against preassigned graded relevance labels for each listening prompt.

Use [scikit-learn NDCG](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.ndcg_score.html) as the reference point. Keep inputs and scoring criteria fixed. Record errors before comparing elapsed times.

- **Measure** NDCG at five and the number of eligible prompts without an answer.
- **Scope** Register tie handling before the run. Ratings must be independent of the ranking method.

This is a comparison design. It makes no claim of superiority.

## Check a local copy

The following command checks the selected bytes at the linked revision from the repository root using GNU coreutils. It reads local files only. If a file differs, check the revision and line endings before relying on it. A later revision may legitimately differ.

```sh
sha256sum --check <<'DIGESTS'
eebf3a5be4da40464d8a2949647ee34c9c01ac9bc801a1f8380abf96e1a05da2  README.md
416227709b16398a98ebe5feea770345ee757a06816689350661c8773da943b1  protocol/listening.md
c64951f8558829fb9ed8623311b43f61725cb9afbbf974ee4228bafbb3dbb7f5  paper/white-paper.md
5725931953af5434a69e57f971c9528e60cdcb45046b4cb7bf0ca3d70082cb3b  results/robustness.md
4c37133528d5880edf7f30ab77f08ba717eb9a49c1f357848db7c43e0e4c3898  protocol/feature.cjs
DIGESTS
```

These digests check the selected files. They cannot establish the correctness of a decision. Keep your source revision, evidence, decision and any unresolved issue together.
