# Listening pilot | protocol 1.0

Dated 28 December 2026, before observation. No audience outcomes at release. This is an internal prospective protocol with public version history. No independent registration or ethics approval is claimed.

## Decision

Does each playlist receive more in-playlist watch time during weeks in which its opening song appears on the main button of the [listening guide](https://alberttansinhon.com/listen-and-learn/playlists/)? The comparison is across time for each list. The entire channel and the wider platform remain active.

| Week | Inclusive reporting dates, Pacific time | Main link on a fresh scripted page load |
| --- | --- | --- |
| 1 | 29 December 2026 to 4 January 2027 | A · [Mi Gato Tiene Ritmo](https://www.youtube.com/watch?v=btUqz4U7Wg0&list=PLdKh_vKg-VQE&index=1) |
| 2 | 5 to 11 January 2027 | B · [你敢閣會轉來](https://www.youtube.com/watch?v=kbr7oekAA7M&list=PLK2XRKBeqe6M&index=1) |
| 3 | 12 to 18 January 2027 | B |
| 4 | 19 to 25 January 2027 | A |

A is Shall We Dance? and B is Missing You. The guide uses Pacific midnight (08.00 UTC in these windows) from the browser clock. Existing open tabs do not change. Without scripts the prior A link remains. Independently verify each live destination on the boundary and log deviations. Do not use automated plays. Preserve both sequences and the rest of the layout. Continue curation of other collections, with review of exceptional removals. Record changes to traffic sources, holidays, releases, major publicity, outages and manual edits.

## Measurement

In the private copy of [weekly.csv](weekly.csv), one row is one playlist in one reporting week. Keep incomplete or suppressed metrics blank. Source columns must be an operator reference without tokens or personal details. Record the date extracted and a short context note. Enter views from playlist as a count and playlist watch time in minutes. Multiply hours by 60 exactly once. Set verified to yes only for a complete observation with the correct reporting period, exposure and source. Record missing exposure checks as deviations. Keep private analytics, workings and the completed CSV outside the public project.

Read each completed week after at least 72 hours, recheck all windows at least seven days after week four and retain revisions. A public view total cannot substitute. Do not attribute a website click to a specific YouTube listener. Search requests in the synthetic test never enter the traffic data. Do not join individual identifiers across services.

Run `node scripts/listening.mjs /path/to/private-copy.csv`. The pre-specified primary contrast is featured minutes minus unfeatured minutes per playlist, with equal 14-day exposure windows. Also report the two nearby contrasts, views and weighted minutes per view (sum of minutes divided by sum of views). Report an undefined rate if the denominator is zero. No imputations. Keep the same four calendar windows even if reporting fails. A re-run has a new identifier and dates.

A positive directional signal requires both nearby minutes contrasts to be positive, complete verified data, non-zero views in all four weeks for that list and no unresolved disruption. Otherwise report inconclusive or mixed. The script cannot evaluate the context note. A reviewer can downgrade the signal for confounding. Publish no personal or client metrics. Retain negative outcomes. Treat any improvement as a hypothesis for a second cycle, not proof of a causal effect. An unchanged share of traffic may simply move from one list to another. There is no neutral condition or individual second-song measure.
