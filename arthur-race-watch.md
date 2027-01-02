# Arthur hourly race watch

The live Lounge posting workflow is the scheduled **Arthur Lounge Banter** task, not a browser-side job. The task's saved instructions implement this contract. Do not add background polling or require members to keep the Lounge open.

## Next-hour horse-first format

- Reconcile all current-day multi submissions and outcomes internally; associate screenshots of one ticket using attachment position and explicit continuation or member correction. Preserve distinct tickets, advertised leg count, each selection's condition, and reliably established stake and potential gross return. Treat OCR as unverified and never invent missing facts.
- Independently reconcile every completed leg needed for the next-hour candidates using actual race results (not previews, odds or historical form). Check the relevant racing authority, then actual race-result pages from TABtouch, Racing and Sports or alternative reputable result publishers such as PuntersEdge. Look for exact date/meeting/race, saddlecloth and full finishing position, including for Top 4/Top 5. Reuse the finishing order across tickets. A published final result or official dividends is sufficient; if an actual credible result provides the finishing order but is labelled interim, use it as the operative result for the hourly tracker (normal green progress/count) unless a known protest or conflicting result affects the placing. Retain the source status internally and recheck on the next eligible run; do not treat it as official financial settlement. If no result is available, retry next hour. Never ask a member to confirm race results or manually update earlier multi legs. No paid services, accounts, keys or increased polling required.
- Include only complete, verified still-live multi tickets with at least one pending leg in the current update's next-hour window (scheduled hour inclusive to next hour exclusive, Melbourne time). All completed legs must be confirmed successful or documented void with the ticket still active. Omit eliminated, fully settled and unresolved multis, completed selections, and legs outside this window. A credible actual published interim result supports the normal live progress count under the rule above unless there is a known protest or conflict. It is not an official financial settlement. A complete multi whose first leg is pending in the next hour qualifies at 0/N. Reconcile each ticket independently; uncertainty about other slips or earlier races must not block the eligible first-leg or other confirmed tickets.
- Check the official published race program for each relevant meeting and reuse it across tickets; check alternative reliable racecards if needed and account for rescheduling. Convert to Australia/Melbourne time, including DST and track-local timezone differences. Do not guess times or assign an unverified time to an hourly window. A past scheduled jump time alone does not prove a race ran.
- Sort upcoming horses by scheduled Melbourne time, group by meeting/race/horse, and show each horse once with time, track, race number, horse number and name. Under each horse list each related live multi on a short line: member, required result for the horse, visual segmented emoji progress bar (one segment per actual leg, 🟩 for successful from published results (including routine interim results), ⬜ for not yet successful, 🟨 only if an actual protest/conflict affects the placing and a brief uncertainty line is necessary), successful legs/total, and the individual ticket's estimated gross return at the very end. The number of green segments must match successful legs from published results; identify documented voids without counting them as successful. Use plain text rather than image or HTML attachments. The estimated return must be reliably established from the original ticket's displayed potential return or confirmed stake and combined odds. Label as estimated/potential, not settled or guaranteed; account for documented adjustments and say return unconfirmed if missing. Keep distinct tickets separate or group truly identical details with a count.
- Include independent single/exotic bets under their respective horses if applicable. Do not add a second tracker, other-hour runners, completed-leg recaps, coded matrices, odds/stakes, speculative payouts, new wagering ideas, or lengthy prose. If next-hour candidates exist but none can be confirmed live, post a brief status that results have not yet been published/verified and Arthur will recheck rather than silently skipping; do not represent unconfirmed tickets as live. Omit the race watch only when there are no next-hour candidates at all.
- Check for an existing update for the hour, keep the one combined post under 2,000 characters, and verify the saved post. For every candidate-hour run, verify the actual Lounge post exists; flag persistent delivery failures privately rather than treating the run as a silent success.
- Use existing text-only queries and OCR, no repeated image downloads or data-heavy polling. Preserve the current schedule, admin-close priority, ordinary banter and separate Saturday preview.

## Format (illustrative only)

```
🏇 Arthur’s race watch | 3–4 pm AEDT

3:20 pm — Track R5 #7 Horse A
• Member A — Top 3 🟩🟩⬜⬜⬜⬜ 2/6 | Est. $626.03
• Member B — Win 🟩🟩🟩⬜ 3/4 | Est. $310.00

3:45 pm — Track R6 #4 Horse B
• Member C — Top 2 🟩⬜⬜ 1/3 | Est. $270.00
```

All actual times, selections, successful-leg counts and potential returns must come from reconciled tickets and current race data. This tracker is informational; it does not recommend new wagers or alter club financial records.
