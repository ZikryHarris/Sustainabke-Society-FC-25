# Conserve Energy Today: handover notes (FC25)

**Open the site:** double-click `index.html`. Nothing to install.

| File | Owner | What it is |
|---|---|---|
| `index.html`, `style.css`, `images/` | A · UI | How it looks |
| `main.js` | B · Interaction | How it moves (**done**) |
| `content.js` | C · Content and data | All text, numbers and links (**your turn**) |

C edits `content.js` only. `main.js` reads everything from it, so changing text never touches the logic.
Keep the quotes and commas around each line. If the page goes blank after an edit, a missing one is the usual cause.

## C: what is left to do

- [ ] **Facts and watts:** Research Team checks `myths`, `watts`, `hours` and the CO₂ and TNB figures.
- [ ] **Quiz answers:** each card in `myths` now has `opts` (the guesses) and `ok` (the right one, counting from 0). Check them with the facts. The Q7 answer was reworded because "Almost the same!" did not match its own numbers (1 kWh against 5.5 kWh).
- [ ] **Broadcast video:** `index.html` has a placeholder in the `#broadcast` section. Swap it for the embedded video.
- [ ] **Google Form:** fill in `feedbackForm` (the form's `formResponse` link and the `entry.…` IDs). Until then, ratings and pledges are saved only on each visitor's own device and the team does not receive them.
- [ ] **Sample leaves:** replace the made-up names in `sampleLeaves` with real pledges, then change the "Sample leaves shown" line in `index.html`.
- [ ] **Missing source:** the "34% shut down with a sign, 12% without" study has no reference in the Preliminary Report. Find `TODO Research Team` in `content.js`, then add the source or remove the claim.
- [ ] **Phone testing and launch.**

The survey results are already real: 126 replies, totals only. Leave `surveyCsvUrl` empty unless the team agrees to make every single reply public.

## Names we agreed on (please do not rename)

| Name | Meaning |
|---|---|
| `.off` | home bulb switched off (on `#home` and the whole page) |
| `.on` | card flipped, appliance on, rating bulb lit, map stop selected |
| `#gscore` `#gtime` `#glives` | game score, time left, lives |
| `.good` `.bad` | falling habit to catch / to dodge |
| `#mcount` `#mfill` | myth cards progress text and bar |
| `.right` `.wrong` `.picked` | myth card guessed right / wrong, the guess that was chosen |
| `#gbest` | best game score on this device |
| `#party` `#cheer` | falling leaves and message when the whole room is off |
| `#wnow` `#wfill` `#rtot` | room watts, meter, monthly kWh |
| `#rtabs` `#rbody` | tabs of the full survey results, and the part being shown |

`.lit` and `.p` from the first plan belonged to Lights Out Rush. The site now has Catch the Good Habits instead, so they are not used.

## A: two things

1. The end of `style.css` has small blocks for the full survey results, the myth quiz buttons and the room celebration, using your colours. Restyle them freely.
2. **"Where power comes from" is not on the page.** The click, zoom, info text and progress code is ready in `main.js` and starts by itself once these exist:
   - `#map` (the frame, `overflow:hidden`) with `#mapview` inside it (the part that zooms) and six `<button class="stop">` in order
   - `#mstop` (title), `#minfo` (text), `#mapcount` ("2 / 6 stops"), `#mapfill` (progress bar)
   - in `content.js`: `powerStops: [{ title: '…', text: '…', x: 20, y: 60 }, …]`, one per stop, where x and y are its position on the map in %

   If the team dropped this section, ignore this.
