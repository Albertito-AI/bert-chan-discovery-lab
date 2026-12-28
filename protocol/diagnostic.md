# Validation design, 28 December 2026

A separate agent without access to either implementation or the earlier questions generated 24 synthetic prompts. Each of eight themes has one English and two other prompts in different languages. The generator knew the themes. It received neither the vocabulary nor any outcomes. A fixed shuffle used seed 520311. The original matcher and the proposed revision already existed when these questions were written. Both use the same public catalogue. This local specification predates inspection of the prompt text and scores by the analyst. It is not an external preregistration.

- Query bytes, SHA-256, 67ad5310e6923d10fb2ac14658115c48e574fcca4507246c2c4b4f457a37411d
- Revised worker source, SHA-256, 5bd9da8276f36326c32416fbbe9e684d47a9887d496c43dd1a3781f126c67502
- Baseline worker source revision, 2d578cc1fa74d0e21588b27aa4c4fa44b1a1d31f

Send each question unchanged through the same local public search interface, limit one. Success means that the first result has precisely the assigned playlist identifier. A song, general guide, empty result or error scores zero. Keep every row. Count old and new hits, gains, losses and ties. Describe theme coverage and the English split only. No efficacy threshold, significance testing, causal language, prompt deletion or revision after scoring. The study concerns recommendation relevance only. A subsequent implementation change requires a fresh assessment. Once published, these prompts become regression cases.
