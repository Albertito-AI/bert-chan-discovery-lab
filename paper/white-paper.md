# From a Question to a Second Song

**A field protocol for multilingual music promotion and a retrieval study of the Bert Chan catalogue**

Albert Tan Sin Hon  |  [ORCID 0009-0001-8996-7933](https://orcid.org/0009-0001-8996-7933)

Research white paper 1.0  |  28 December 2026  |  Independent, first-party study

### Abstract

A listener asks for a song at two in the morning. A search service answers with a playlist about wind and rain. The error is small enough to diagnose and large enough to expose a problem in how independent artists assess promotion. A page can be available to search engines while the listener still gets the wrong music.

I examine 55 recordings released under my artist name, Bert Chan, in eight public playlists. I compare two versions of an artist-controlled search service on 24 separately generated requests in six languages. The earlier version ranked the assigned playlist first in none of the requests. The revision did so in 17. A supplementary comparison using catalogue names and tags recovered eight. All seven failures are retained. The separate set of 16 development requests had already informed the revision.

The test measures the retrieval of an intended collection. It leaves open whether anyone listens for longer. I specify a four-week feature rotation, an evidence log and a decision rule for the next promotion. The immediate commercial proposition is a reproducible catalogue audit. Any claim about incremental audience or income requires further observation.

**Keywords**  Music information retrieval, independent artists, multilingual discovery, playlist promotion, platform governance, programme evaluation.

[Research package](https://github.com/Albertito-AI/bert-chan-discovery-lab)  |  [Listening guide](https://alberttansinhon.com/listen-and-learn/playlists/)  |  [Public study page](https://alberttansinhon.com/listen-and-learn/study/)

## 1. What should an artist count?

A person who types *Mi Gato Tiene Ritmo* knows the answer to much of the question. A person who asks for something to dance to does not. Both may be happy to hear the same song. Only the first has supplied the name under which the recording was filed.

For an artist with a large catalogue, that difference changes the work of promotion. Another post about the newest release may leave hundreds of older recordings invisible to people who would enjoy them. A carefully chosen first song can introduce the second. The operational question is where to place that invitation and what evidence would justify keeping it there.

### Three questions with different answers

| Question | Unit of observation | Evidence required |
| --- | --- | --- |
| Can a service find the intended collection? | One request and its first result | An advance label, the actual identifier and a recorded miss if they differ |
| Does a featured route attract listening? | One playlist during one complete reporting week | Views and watch minutes attributed to that playlist |
| Would another artist buy the method? | A qualified buyer and a completed engagement | A paid agreement, delivery costs, acceptance and a reason to renew |

The first question has a result in this paper. The second has a protocol. The third has a proposed test. This separation matters whenever an investigator has an interest in making the outcome appear favourable.

The contribution is an auditable comparison across these decisions. For every promotional action, I identify the observation that would support the next decision, the nearest misleading substitute and the action to take if the observation is missing. That makes a failed search, an inaccessible account and a disappointing listening week usable research records.

## 2. Evidence from music discovery research

Lee studied the features of real requests for music information [1]. A useful implication is that a catalogue search should be tested with the information a person happens to possess. A title lookup and a request for an occasion impose different burdens on the system. The questions here are constructed probes. They cannot tell us how often people express either kind of need.

Epure and colleagues investigate natural-language music recommendation using high-level song descriptors [2]. This study works at a smaller scale. A handful of editorial choices about places, moods and occasions can be inspected term by term. A reader can locate a mistake in the vocabulary and ask what an alternative spelling would change. No acoustic analysis or inference about musical taste enters the score.

### Exposure changes the evidence it creates

Aguiar and Waldfogel investigate the promotional power of Spotify playlists using identification strategies suited to their platform setting [3]. An independent artist controls a much smaller surface. Evidence about the power of a platform-operated playlist cannot supply an expected change in YouTube views from one link on a personal website.

Salganik, Dodds and Watts found that social information could make success both more unequal and less predictable in an experimental cultural market [4]. Chaney, Stewart and Engelhardt explore in simulation how recommendations can influence the observations later used to train the next recommender [5]. Together they suggest a practical risk. If the same song receives every prominent position, the artist may learn mainly that people use prominent positions.

I therefore record where each song was placed, leave space for less exposed material and require a comparison for each playlist against itself. That discipline does not eliminate selection bias. It makes the selection visible.

## 3. The artist, the catalogue and its boundaries

Bert Chan (陳信宏) is the name under which I make music. The official channel, [@chanxinghong](https://www.youtube.com/@chanxinghong), also carries educational material. An increase in returning viewers across that channel could come from either activity. I keep the music selection separate from the educational collections and from the scholarly records on my research service.

The first review traversed 800 positions in a popularity-ordered source list that displayed 4,134 entries on 27 December 2026. The review reached about 19.4% of the list by position. I selected 55 distinct public videos. Popularity ordering can change between visits. The remaining 3,334 positions were a workload estimate at that date. Neither selection nor exclusion amounts to a judgement of musical quality.

| Collection | Songs | Editorial starting point |
| --- | ---: | --- |
| Shall We Dance? | 7 | Movement, play and social dancing |
| Missing You | 7 | Absence and longing |
| Hong Kong in Song | 5 | Streets, landmarks and transit |
| After Midnight | 8 | Late hours and wakefulness |
| Love in the Little Things | 8 | Everyday expressions of affection |
| Songs by the Sea | 5 | Coastlines, water and walking |
| Wind & Rain | 8 | Weather, motion and atmosphere |
| One Step Forward | 7 | Beginning again after difficulty |

The frozen catalogue contains the displayed title, video identifier, position, playlist and destination link. It preserves scripts and version distinctions. The eight collections are editorial interpretations based on public metadata. The exercise does not certify song language, genre, audience nationality, ownership of every underlying right or the emotional response of a listener.

## 4. What the promotion actually changed

The intervention began by shortening the choice facing a first-time listener. The artist’s existing playlists stayed intact. Eight additional public collections gave each of the 55 selected songs a place in a sequence. An ordinary web link points to the video at its playlist position. Playback remains on YouTube and under the visitor’s control.

The [guide](https://alberttansinhon.com/listen-and-learn/playlists/) presents titles in reading order even when scripts are disabled. Its [machine-readable list](https://alberttansinhon.com/listen-and-learn/playlists/songs.json) supplies the same identifiers to the agent. The site also describes the collections and recordings in structured data. The agent exposes search through a web interface and agent protocols. These are several ways into one catalogue.

### Evidence ledger at launch

| Observed action | Evidence retained | What remains unknown |
| --- | --- | --- |
| Verified eight lists and 55 distinct video links | Dated selection and sequence | Future availability and listening completion |
| Published the guide and agent links | Public catalogue, site map and [GitHub changes](https://github.com/Albertito-AI/Albertito-AI/commit/acf80b135d38837b9c6e02048f63f8ac1d951cbb) | Independent discovery and referral volume |
| Submitted six website and three agent URLs | [IndexNow receipts](https://github.com/Albertito-AI/Albertito-AI/actions/runs/52118529550), both HTTP 200 | Inclusion in an index or a particular ranking |
| Requested a Google crawl of the guide | Operator observed acceptance into the priority queue | Whether Google indexed or recommended the page |

IndexNow describes a successful response as receipt. Google cautions that repeated requests do not expedite crawling [8, 9]. A daily resubmission of unchanged pages would create a regular activity count while adding little information about reach. The maintenance rule is to notify on material change and preserve the receipt.

## 5. A test a second investigator can inspect

I retained the earlier service and the proposed revision against the same dated selection. The service searches a mixed collection. It can return an individual recording, an educational page or a playlist. The test asks whether the first record is the specific playlist assigned before the search. One recording from that list still scores zero. This strict choice penalises plausible alternatives, but it captures whether the listener receives an ordered route.

### How the revision works

The earlier service recognised exact titles and some short theme terms. In a full sentence, artist-name overlap could leave the same individual recording near the top. The revision checks for musical intent or the artist’s name, recognises catalogue phrases within sentences and adds multilingual expressions for moods and occasions. It gives longer matching phrases priority within a bounded score. A clock rule recognises certain late hours. Exclusions limit spillover into legal and research queries.

The implementation lowercases text, decomposes Unicode characters, removes combining marks in a specified range and normalises punctuation. It permits substring matches in some scripts without reliable whitespace delimiters. These choices improve recall for some spellings and create false equivalences for others. The service applies deterministic rules. An agent can call it without the service learning from the caller.

### A reproducibility distinction

The repository preserves the two full services’ first-result records and the code for a smaller, runnable playlist matcher. The latter cannot return a competing academic record or a standalone song. Agreement on whether an answer scored a point does not guarantee that a visitor would have seen the same alternative. Section 8 shows the practical consequence.

## 6. Development and fresh evaluation

Eight English requests, one per theme, formed set A. A separate writer generated eight more requests in five languages for set B after the first revision. The first revision answered all of A correctly and only two of B. Both sets then informed the final development vocabulary. Success on all 16 became a useful regression test. Repeated adjustment to a test set weakens its value as independent evidence [6].

For the next assessment, a separate software agent received the eight theme descriptions, a language brief and instructions to avoid literal playlist names and known song titles. It had no access to the earlier examples or either implementation. It assigned one intended playlist to each question. This generated a fixed set of 24 requests, three per theme. All name the artist. There are eight English requests, four Chinese and three each in Spanish, Korean, Thai and Vietnamese.

The two services already existed. The analyst fixed the input digest and scoring rule locally before inspecting the fresh questions and scores. This was a prospective local check, without an external preregistration or independent human labelling panel. The public release records the specification and outcomes together.

### Scoring rule

For each question, request one result from each local service through the same search interface. Count one if the returned identifier exactly matches the assigned playlist. Count zero for an empty answer, another playlist, a track or an error. Keep all 24 cases in the denominator. Count gains and losses within pairs. The scripts check for repeated normalised prompts, but different wordings can express similar intentions.

The eight themes and three prompts per theme fix the balance by design. Sampling probabilities for people or real searches are unknown. I therefore report counts and arithmetic differences without population confidence intervals or significance claims.

## 7. Results and the value of a simpler comparison

On the 24 new requests, the revision produced 17 gains, seven shared misses and no losses relative to the earlier service. The earlier service returned the same individual recording 20 times and no record four times. Its zero score tells us something important about the chosen endpoint. A service can find the artist consistently while failing to provide the particular collection requested.

| Evaluation and use | Earlier service | First revision | Study revision |
| --- | ---: | ---: | ---: |
| A · original development questions | 2/8 | 8/8 | 8/8 |
| B · additional development questions | 0/8 | 2/8 | 8/8 |
| New diagnostic questions | 0/24 | Unmeasured | 17/24 |

A weak starting point can make a repair look unusually impressive. I therefore added a supplementary comparator after reviewing the paired test. It searches only the playlist names and existing theme tags as contiguous phrases. It uses the same broad normalisation rules, ranks by longest matching phrase and breaks ties by slug. It receives neither the added expressions nor the clock rule.

| New diagnostic subset | Catalogue alone | Study revision |
| --- | ---: | ---: |
| English | 3/8 | 7/8 |
| Other five languages combined | 5/16 | 10/16 |
| All requests | 8/24 (33.3%) | 17/24 (70.8%) |

All eight successes of the supplementary comparator remained successes. Nine additional requests found the assigned collection, a difference of 37.5 percentage points. The offline playlist rules reproduced the same 17 successful assignments. This exploratory comparison cannot isolate the effect of one rule. It does show why a consultancy should test inexpensive catalogue improvements before proposing a more elaborate service.

## 8. What the seven failures teach

| Item | Intended collection | First result | Diagnostic clue |
| ---: | --- | --- | --- |
| 2 | Wind & Rain | Individual recording | Spanish verbs and weather vocabulary |
| 6 | After Midnight | Individual recording | A compact time expression, 2am |
| 9 | Love in the Little Things | Individual recording | Everyday affection expressed in Korean |
| 12 | Missing You | Individual recording | A Korean expression of longing |
| 14 | After Midnight | Wind & Rain | Vietnamese tone marks collapsed |
| 16 | Wind & Rain | Individual recording | A Korean compound for wind and rain |
| 18 | Love in the Little Things | Empty | A missing expression for thoughtfulness |

The most informative mistake concerns item 14. A Vietnamese question referred to two in the morning. The word *giờ* denotes an hour in that sentence. The weather vocabulary contained *gió*, meaning wind. Removing the marks reduced both to *gio*. The rule found a clean textual match for the wrong reason. A simple policy of accepting more spellings can therefore make some searches worse.

The five individual-recording responses all pointed to the same song. The standalone matcher abstained on those five. The distinction affects design. An abstention invites a visitor to browse. An apparently confident but irrelevant result may end the visit. Neither behavioural consequence was measured.

The subsequent release added missing expressions, distinguished the Vietnamese forms for weather matching and allowed compact time notation. Once these repairs used the answers, the 24 questions became a second regression set. The reported score stays at 17. A future assessment should include requests with no artist name, competing themes, negation, unavailable songs and questions for which no playlist is appropriate.

## 9. How to run the campaign as a learning process

Begin with a listener’s problem. For a question about dancing, the guide offers *Mi Gato Tiene Ritmo* at the start of Shall We Dance? The next recording is already in sequence. For a listener thinking of someone absent, Missing You opens with 你敢閣會轉來 and continues with 我还是想你. These two routes can be checked without playing either recording.

### Decisions during a release cycle

| Signal | Response | Evidence to carry forward |
| --- | --- | --- |
| A confirmed public song fits an existing theme | Check the video ID and manual removals before adding it. Verify its position afterwards. | Prior and new order, date and public URL |
| An owned page or index is stale | Rebuild from one verified list. Compare the public outputs and retry only the failed step. | Version, digest and mismatch |
| A search repeatedly chooses the wrong theme | Reproduce the phrasing with a constructed example. Compare with simpler catalogue terms. | Intended label, observed answer and repair |
| A featured list gains visits without listening time | Check the link, the first song and disruptions. Hold the sequence stable during measurement. | Comparable periods and limits on attribution |

Search failures suggest what to investigate. They do not establish how large an audience exists. For example, a missing Korean phrase justifies a language review. It cannot establish demand in South Korea. Language, location and preference require different evidence.

For partnerships, shortlist a musician or creator outside Singapore only when a specific recording suggests a genuine creative contribution. Document the proposed exchange and permissions. Keep any collaboration out of the primary test windows where possible. A guest appearance is a separate intervention and deserves its own record.

## 10. The prospective listening pilot

The guide has one prominent song link above the eight collections. The pilot changes that link on a new scripted page load. A is Shall We Dance? and B is Missing You. Both remain available throughout. Weeks use Pacific reporting dates [10]. These winter boundaries fall at 16.00 Singapore time. The default HTML retains A if scripts are unavailable. Open tabs, cached pages and incorrectly set device clocks can affect actual exposure.

| Week | Inclusive dates | Featured song |
| --- | --- | --- |
| 1 | 29 Dec 2026 to 4 Jan 2027 | A · Mi Gato Tiene Ritmo |
| 2 | 5 to 11 Jan 2027 | B · 你敢閣會轉來 |
| 3 | 12 to 18 Jan 2027 | B · 你敢閣會轉來 |
| 4 | 19 to 25 Jan 2027 | A · Mi Gato Tiene Ritmo |

Hold the two sequences and the guide layout steady throughout. Record any necessary correction, new release, major publicity, outage, manual intervention or failure to confirm the featured link. If access fails, preserve the dates and record the missing observation.

YouTube distinguishes activity within a playlist from totals for the videos it contains [11]. The primary outcome is watch minutes in the playlist. Secondary measures are views from the playlist and minutes per such view. Optional site click counts can help diagnose the route. They do not identify the viewer.

An important limitation follows from the title of this paper. Aggregate watch time does not reveal whether the same visitor proceeded to track two. The platform’s playlist starts and views per start measures have web-only coverage [12]. Any reported continuation rate would need a valid numerator, a compatible denominator and a stated device scope. This pilot will not manufacture one.

## 11. When should the next feature change?

Let A1 denote minutes watched within playlist A in week one. Use the same notation for the other seven cells. Each contrast has two weeks on each side. A positive number means more minutes during featured weeks.

| Playlist | Primary difference in minutes | Adjacent checks |
| --- | --- | --- |
| A | (A1 + A4) − (A2 + A3) | A1 − A2 and A4 − A3 |
| B | (B2 + B3) − (B1 + B4) | B2 − B1 and B3 − B4 |

Calculate minutes per view by dividing total minutes by total views for the relevant two weeks. Averaging weekly ratios would give a quiet week the same weight as a busy one. A zero denominator has no defined rate. Leave suppressed observations blank. Prefer a provisional extraction at least 72 hours after each week and a final reconciliation at least seven days after the fourth ends.

A positive directional signal requires complete verified observations, views in each week, both adjacent contrasts above zero and no unresolved disruption. Where a large increase in views accompanies shorter listening per view, examine both. If the pairs disagree, retain the current order and report the uncertainty. A reviewer may reject an apparently positive pattern after inspecting the change log.

### What the design cannot settle

Both positions have a mean week number of 2.5, which cancels a strictly linear common time trend in the contrast. A holiday shock, a release or prior exposure can still change behaviour. One playlist is always featured, so the comparison cannot identify total gain against a neutral page. Future work could randomise repeated blocks, include a neutral option and specify carryover periods before assignment [7]. Four fixed weeks cannot support that inference.

## 12. What makes the workflow dependable?

A scheduled job finished on 28 December, but its YouTube step could not verify signed-in owner controls. It reviewed no new entries and made no playlist changes. A green indication that the task had run would have overstated what the curator accomplished. This is the clearest operational lesson of the first cycle.

The last verified position remained 800. The next review must locate overlapping video identifiers before proceeding because popularity rankings can move. Previously curated songs and manual removals must be respected. The agent handling public consistency checks can continue even when the curator cannot access the channel.

### Three records with different lifetimes

**The live catalogue.** A curator verifies public status, credits and order. A single selection supplies the guide, its structured data and the agent index. A daily automated check compares the published links, counts and metadata digest. That check cannot establish whether YouTube still offers every video in every country.

**The research record.** The dated snapshot, labels, failures and comparison outputs remain fixed. A subsequent search improvement gets a separate entry. The earlier service can be rescored from the saved responses. To inspect the narrower mechanism directly, run the standalone evaluator in the repository. Live queries will change as the system evolves.

**The private operating record.** Keep account problems, analytics exports, costs, correspondence, permissions and any identifying information separate. A missed run should identify the failed prerequisite and the last verified state. It should not trigger speculative additions or another publication of the same data.

These boundaries allow the artist’s website and the research service to support each other. The discovery experiment can be found by title, alongside a clear distinction between artist material and the author’s other research.

## 13. From a case study to a service

The most defensible first engagement is a discovery audit. An artist provides a catalogue and identifies an intended audience. A reviewer verifies a selection of links, asks people competent in the relevant languages to define plausible requests and records which routes the catalogue can already answer. A second reviewer should assess ambiguous labels without seeing system rankings.

Deliver the failures alongside the improvements. An artist who can repair most mistakes by renaming a collection or correcting one link should learn that early. If a richer service adds value, the buyer should be able to see which decisions it changes, which permissions it requires and how much continuing work it creates.

### Three gates before expanding

**Transfer.** Repeat the exercise on a second, independently controlled catalogue with prior permission. Freeze new prompts, include abstention cases and compare against the buyer’s current system and a simple tag search. Record reviewer disagreements. A transfer failure narrows the offer.

**Listening.** Run the field protocol only with reliable access to aggregate reports. If the buyer wants a causal claim, agree on a defensible comparison, feasible sample and measurement scope first. Report negative findings and distinguish improvements in navigation from changes in income.

**Economics.** Record acquisition time, curation, translation, quality assurance, hosting, support, failed attempts and collected fees. A method that requires repeated emergency access to an owner’s account may have poor margins despite low infrastructure costs. Compare realised contribution across completed paid engagements before recommending a recurring service.

No client revenue, willingness to pay, labour saving or incremental royalties have been observed in this study. Publishing the method lets a prospective buyer judge the evidence. A paid service would supply catalogue-specific judgement, implementation and accountable maintenance.

## 14. Limitations, disclosure and conclusion

This is one artist’s study of one deliberately selected catalogue. I am the investigator, the artist and a prospective supplier of the service. Each role creates incentives to prefer a favourable result. The public record therefore includes the supplementary comparison, every failure and instructions for reproducing the score. No institution or platform is presented as an endorser.

The prompts are synthetic. A separate generator supplied the new questions and their theme assignments. No independently recruited listeners judged the matches. The three Korean requests all failed in the first assessment, but each language has very few observations and the distribution of themes varies. This is a reason to seek better linguistic evaluation, not a ranking of languages or markets.

The research package contains public catalogue metadata and constructed requests. It does not contain audio, lyrics, audience identities, private searches or client records. Before recruiting participants or using client data in research, determine what permissions, ethics review and data protections apply. Agreement to provide a service should be kept separate from agreement to use a client as a case study.

### Conclusion

The most useful finding is the difference between the 16 familiar questions and the 24 new ones. Once the vocabulary had been adjusted, every familiar question worked. Seven fresh requests still failed. One was a perfectly ordinary question about the time of night. That failure made the next improvement specific and testable.

For the moment, the result is a better route into the catalogue on a bounded task. A listener’s decision to stay is still an open question. The four-week record is designed to keep it open until there is evidence.

**Suggested citation**  Albert Tan Sin Hon (2026). From a Question to a Second Song. Research white paper 1.0, Bert Chan Discovery Lab, 28 December. [Frozen research materials, commit b811a16](https://github.com/Albertito-AI/bert-chan-discovery-lab/tree/b811a165df40790e4b404eba4fad3671362e7dcd).

## References and replication

[1] Jin Ha Lee (2010). [Analysis of user needs and information features in natural language queries seeking music information](https://doi.org/10.1002/asi.21302). Journal of the American Society for Information Science and Technology, 61(5), 1025–1045. See p. 1025.

[2] Elena V. Epure, Gabriel Meseguer Brocal, Darius Afchar and Romain Hennequin (2024). [Harnessing High-Level Song Descriptors towards Natural Language-Based Music Recommendation](https://aclanthology.org/2024.nlp4musa-1.4/). Proceedings of the 3rd Workshop on NLP for Music and Audio, 17–24. See p. 17.

[3] Luis Aguiar and Joel Waldfogel (2021). [Platforms, Power, and Promotion: Evidence from Spotify Playlists](https://doi.org/10.1111/joie.12263). Journal of Industrial Economics, 69(3), 653–691. See p. 653.

[4] Matthew J. Salganik, Peter Sheridan Dodds and Duncan J. Watts (2006). [Experimental Study of Inequality and Unpredictability in an Artificial Cultural Market](https://pubmed.ncbi.nlm.nih.gov/16469928/). Science, 311(5762), 854–856. See p. 854.

[5] Allison J. B. Chaney, Brandon M. Stewart and Barbara E. Engelhardt (2018). [How Algorithmic Confounding in Recommendation Systems Increases Homogeneity and Decreases Utility](https://doi.org/10.1145/3240323.3240370). Proceedings of the 12th ACM Conference on Recommender Systems, 224–232. See sections 5.2–5.4.

[6] Cynthia Dwork, Vitaly Feldman, Moritz Hardt, Toniann Pitassi, Omer Reingold and Aaron Roth (2015). [The reusable holdout: Preserving validity in adaptive data analysis](https://pubmed.ncbi.nlm.nih.gov/26250683/). Science, 349(6248), 636–638. See p. 636.

[7] Iavor Bojinov, David Simchi-Levi and Jinglong Zhao (2023). [Design and Analysis of Switchback Experiments](https://doi.org/10.1287/mnsc.2022.4583). Management Science, 69(7), 3759–3777. See p. 3759.

### Platform documentation and project materials

[8] IndexNow. [Protocol documentation](https://www.indexnow.org/documentation). Submission of sets of URLs and the meaning of HTTP 200.

[9] Google Search Central. [Ask Google to recrawl your URLs](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl). URL Inspection and sitemap guidance.

[10] YouTube Analytics. [Dimensions](https://developers.google.com/youtube/analytics/dimensions). See the day dimension and Pacific reporting boundary.

[11] YouTube Help. [Playlist analytics](https://support.google.com/youtube/answer/3529123?hl=en). Distinguishing measures specific to the playlist from the performance of videos within it.

[12] YouTube Analytics. [Metrics](https://developers.google.com/youtube/analytics/metrics). See playlistStarts and viewsPerPlaylistStart for coverage limits.

Web documentation checked on 28 December 2026. Platform interfaces and reporting coverage may change.

### Reproduce the comparison

Download the [dated project](https://github.com/Albertito-AI/bert-chan-discovery-lab/tree/b811a165df40790e4b404eba4fad3671362e7dcd). With Node.js 20 or later, run npm test, npm run evaluate and npm run evaluate:diagnostic in the project directory. No external model, streaming access or account credentials are required.

The [diagnostic specification](https://github.com/Albertito-AI/bert-chan-discovery-lab/blob/main/protocol/diagnostic.md) describes the inputs. The [error analysis](https://github.com/Albertito-AI/bert-chan-discovery-lab/blob/main/results/robustness.md) explains the comparator, and the [listening protocol](https://github.com/Albertito-AI/bert-chan-discovery-lab/blob/main/protocol/listening.md) defines the planned observations. The two versions of the mixed search service are represented by archived outputs and source identifiers. The public software replays the narrower playlist search. It cannot reconstruct all competing records or simulate human listening.
