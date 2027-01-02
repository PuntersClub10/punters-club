# Arthur hourly race watch

The live Lounge posting workflow is the scheduled **Arthur Lounge Banter** task, not a browser-side job. The task's saved instructions implement this contract. Do not add background polling or require members to keep the Lounge open.

## Live multi tracker

- Include a live-only tracker in eligible hourly racing updates only when at least one verified multi still has an outstanding leg. If no verified multis remain, omit the tracker; independent singles/exotics and other existing club updates remain unchanged.
- Reconcile all current-day submissions, including previous posts and all OCR excerpts. Use attachment position and explicit continuation/overlap to associate several screenshots of one ticket; keep distinct tickets separate.
- Preserve the advertised leg count and the actual horse number, name, meeting, race number and selection condition (win, top 2, top 3, etc.). Member-supplied corrections take precedence over OCR. Treat OCR as unverified and never silently invent missing legs.
- Verify results and finishing positions against reliable racing sources, then apply each specific leg condition internally. Only publish complete identifiable tickets with at least one outstanding leg, no failed legs and all completed legs verified successful or documented void while the ticket remains active. Omit failed, fully settled/collected and unconfirmed tickets; do not list runners that appear only on these tickets.
- For **each outstanding leg**, look up the meeting date, track and race number in the official published race program regardless of whether a time appears on the ticket or OCR. If the primary source lacks the time, check an alternative reliable racecard or racing authority. Reuse the card across tickets within the run. Convert the latest published scheduled jump time to Australia/Melbourne local time (AEDT or AEST as applicable), accounting for the track's local timezone and published time changes. Show the original scheduled time plus any confirmed delay if a revised time is not yet available. Only report time unconfirmed exceptionally after checking alternate sources, with a brief reason; never guess. Before posting, check each outstanding leg has a sourced Melbourne race time or explicit reason why unavailable. Sort outstanding legs chronologically; a past scheduled jump time is not proof the race ran.
- Reconcile each ticket separately internally, but show only verified live tickets: member, brief progress count, then one line per remaining runner with scheduled time, track, race, horse and actual condition. Use ⏳ and blank lines for readability. Group shared runners/conditions on multiple live slips without conflating ticket identity. Do not repeat completed-leg details or display encoded ticket matrices, lengthy prose, speculative returns or pressure to wager.
- Avoid duplicates: check whether Arthur has already posted this hour's update and verify the saved post. Keep the update concise and within the Lounge's existing 2,000-character post limit.
- Use existing text-only queries and OCR. Do not re-download images, move attachments out of the Lounge, or add data-heavy polling. Preserve the current schedule, admin-close priority, ordinary banter and separate Saturday preview.

## Format (illustrative only)

```
🏇 2 pm Live Multi Update | AEDT

Member — 2/4 successful, 2 remaining
⏳ 2:35 pm Track R5 #7 Horse A — Top 3
⏳ 4:15 pm Track R8 #2 Horse B — Win

Another member — 2 verified live multis
⏳ 3:15 pm Track R6 #4 Horse C — Win / Top 3
```

Actual times, selections and outcomes must come from reconciled tickets and current race data. This tracker is informational; it does not recommend new wagers or change club financial records.
