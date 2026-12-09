# MUKHERJEE ROULETTE PREDICTOR

Portrait-first Android WebView project with a 37-pocket European roulette dashboard.

## Included
- Tap entry for all 37 results, 0 through 36
- FON groups transcribed from visible Chapter 1 Faces of Numbers whiteboard:
  - Base 1: 1, 6, 10, 15, 24, 29, 33
  - Base 2: 2, 7, 11, 16, 20, 25, 24, 29, 34
  - Base 3: 3, 8, 12, 18, 21, 26, 30, 35
  - Base 12: 12, 21, 26, 17
  - Real Face 11: 11, 16, 24, 29 (visible RF list)
- FON last-12-spins group hit tracking
- Inside bets: straight-up number and FON group coverage simulator
- Outside bets: red/black, odd/even, low/high, dozens, columns
- Profit/loss, win/loss, history, CSV export, local storage
- Gold M logo in app header

## Build APK
Import this folder into Android Studio as a Gradle project, allow Gradle sync, then select Build > Build Bundle(s) / APK(s) > Build APK(s). The APK output is under `app/build/outputs/apk/debug/`.

This workspace does not include Android SDK, Gradle, or an Android build daemon, so it cannot produce or validate the APK binary here. The ZIP is a complete Android Studio project source, not an APK.

## Important
FON number sets are a transcription of what is clearly legible in the uploaded Chapter 1 board. Any unclear writing has been omitted rather than guessed. Roulette outcomes are random; these groupings are not proven predictive edges. The simulator calculates standard European roulette settlement outcomes and does not place real wagers.


## Strategy analysis update
The strategy board ranks the visible FON sets by hits in the latest 12 entered outcomes and summarizes red/black/zero, odd/even, and low/high results. It is an observation and tracking tool, not a guaranteed prediction engine. FON group transcription is based on the visible Chapter 1 Faces of Numbers board; some handwriting remains partially obscured and should be confirmed against the lesson before treating any unclear mapping as definitive.


## Outside bet prediction board
Added a dedicated selectable board for even, odd, red, black, low (1-18), high (19-36), all three dozens, and all three columns. Each card reports hits in the last 12 entered spins and across the full session, and tapping a card selects that outside bet in the settlement simulator. Zero is treated as a losing result for these standard outside bets. Tutorial videos show roulette-table bet placement/categories; the board's frequency counts are app-side historical tracking, not a tutorial-verified predictive formula.


## Final UI adjustment and button audit
Centered the M logo and app name, centered the hero heading, tightened panel spacing, adjusted phone-width breakpoints, and increased tap targets. Audited all static buttons for event handlers; number-grid and outside-bet cards create working click handlers dynamically. Undo now also reverses the latest recorded bet settlement when settlement history exists. JavaScript syntax validation passed. This is a source-level check, not an on-device Android QA run.


## Combined prediction board upgrade
Added a combined historical ranking view showing the top five inside-number candidates and top three outside-bet categories. It uses FON group membership and frequency counts from 12/24/36-spin windows. All 37 pockets are eligible inside candidates, including zero. Outside category rankings use observed hits, with zero excluded as a winning outcome. Scores are heuristic ranking points, not probabilities or a demonstrated betting edge.


## Android phone-only dashboard redesign
Redesigned the UI for portrait Android phones with a 430px mobile canvas, centered stacked logo/title, compact 2x2 metrics, 7-column touch number pad, single-column content cards, phone-sized FON and combined ranking panels, two-column outside bet cards, and a fixed bottom navigation bar (Home/FON/Analysis/Bets). Android activity remains locked to portrait. Desktop/tablet two-column breakpoints are overridden by the mobile-only layout.


## Approved reference dashboard replacement
Replaced the previous dashboard markup and styling with a portrait Android layout modeled on the user-approved reference image. The header uses a crop from the exact approved image, preserving the logo/title/banner artwork; interactive app elements are rebuilt as native HTML controls rather than flattening the entire dashboard into a nonfunctional screenshot. Retained 0-36 input, undo, clear, export, FON selector and mappings, 12/24/36 analysis window, zero tracking, top-5 inside and top-3 outside historical ranking, outside bet category counts, bet placement/settlement, bankroll, history, and five-tab bottom navigation. Added menu/settings hotspots and action shortcuts. JavaScript syntax and DOM ID reference checks passed. The percentages shown in the reference are not fabricated: live candidates show the app's historical ranking points and hit counts instead. APK compilation and real-device QA are not included.

## Tutorial outside-bet pattern engine (Android phone UI)

Reviewed the available uploaded tutorial clips and sampled the readable whiteboard/gameplay sections. Visible source concepts include:
- Chapter 1: number faces / FON and real-face combinations.
- Chapter 2: inside/outside pattern framing, repeating patterns, one-cut repeating, and false-break examples.
- Chapter 5 gameplay: outside layout categories visible on the roulette interface: 1–18, 19–36, even, odd, red, black, three dozens, and three columns.

The new **Tutorial Pattern Engine – All Outside Bets** applies a transparent HIT/MISS sequence tracker independently to all 12 outside categories:
red, black, even, odd, low 1–18, high 19–36, dozens 1–3, and columns 1–3.
It tags observed recent sequences as:
- Repeating run (last three outcomes equal)
- One-cut repeat (two equal outcomes, one interruption, then the pair repeats)
- False break / re-close (three equal outcomes, one interruption, then return)
- Alternating combo (four alternating outcomes)
- No clear pattern

These are explicit software operationalizations of the tutorial terms, not a claim that the video proves predictive power. The engine reports WAIT/WATCH and historical sequences only; roulette spins are independent and the tags do not establish an advantage or guarantee a next result.

Analysis window selector (12/24/36) also controls the outside pattern sample. All pattern cards refresh when a result is entered or the window changes.

Some uploaded MP4s were not readable by the media parser (missing MP4 index metadata); their contents were not used to infer additional rules. The app therefore does not invent rules for those clips.

## Simplified Android dashboard (prediction above number pad)

The visible home screen has been redesigned as a compact portrait-only phone dashboard:
- Centered app branding and a compact three-metric strip.
- **Next Spin Prediction** appears above the roulette keypad.
- Inside predictions show up to five historical number candidates.
- Outside predictions show up to three historical category candidates.
- The 0–36 number pad is below the prediction cards, in a seven-column touch layout.
- Undo and Clear controls remain beside the number-entry heading.
- Removed visible FON tables, strategy explanations, hit-count boards, pattern labels, and secondary analysis panels from the home screen. The existing calculation code and secondary nodes remain hidden so the prior app logic is preserved.
- No desktop layout; portrait Android activity remains locked.

The home screen uses recent recorded outcomes to rank historical candidates. It does not show probabilities or claim that past spins predict future independent roulette outcomes. The preview uses illustrative sample labels only.

## Android dashboard alignment correction
- Centered the app logo and title as a vertically stacked brand block.
- Fixed inside/outside prediction card headings with separate centered labels, constrained widths, and overflow protection.
- Moved Undo and Clear controls beneath the 0–36 number keypad, as marked in the user's screenshot.
- Kept the prediction cards above the number entry and preserved the compact portrait phone layout.
- No strategy panels were added to the visible home dashboard.

## Latest UI correction: Clear keypad placement and inside alignment
- Moved the Clear action into the bottom-right empty cell of the 7-column, 6-row European 0–36 keypad (row 6, column 7), matching the user's arrow.
- Kept Undo as a separate control centered below the keypad.
- Rebuilt the five inside-number candidates as equal-width centered cards, with each number centered in its own box.
- Centered and constrained the Inside Numbers / Outside Bets headings within their respective prediction cards.
- Kept the compact portrait Android home screen and prediction-above-keypad layout.

## Number-entry display and Clear button enhancement
- Added a dedicated **Last Entered Number** box on the home dashboard between the stats and prediction cards.
- The box updates on every entered roulette result, undo, and clear.
- The Clear Session keypad control uses a contrasting orange-red treatment and spans the remaining five keypad columns in the final row, making it wide and easy to tap.
- Preserved the centered brand, prediction cards above the keypad, and portrait Android layout.

## Undo control and normal-sized last-result indicator
- Restored the Undo button in the final keypad row, next to the Clear Session control, so it remains visible on compact Android screens.
- Final keypad row now places 35, 36, Undo, and Clear Session across seven columns.
- Last-entered number indicator is now a normal compact 38px roulette-colour tile, using green for zero, red for red numbers, and dark charcoal for black numbers.
- The indicator updates with every spin, undo, and session clear.

## Advanced tutorial-pattern engine upgrade

The existing Android-first home screen has been preserved. Strategy calculations remain behind the prediction cards; the visible home screen still shows only the Top 5 inside candidates, Top 3 outside categories, entered-number display, and 0–36 keypad.

New historical analysis components:
- **Number 5 / Zero tracking:** individual 5 and 0 counts/gaps over 12, 24 and 36 spins, plus the tutorial whiteboard example cluster `{5, 0, 10, 14}`.
- **Bracket tracking:** tracks the tutorial whiteboard example set `{5, 12, 22, 10}` over 12, 24 and 36 spins.
- **Bracket Variation:** identifies one-cut, alternating, or false-break/re-close hit-miss sequences for the bracket example set.
- **Breakout:** detects a selected group/category sequence of three misses followed by a hit (`MMMH`). Applied across all 12 outside-bet categories, and to the Number 5/Zero and bracket example groups.
- Existing repeating-run, one-cut-repeat, alternating-combo, and false-break/re-close detection is retained.

Important source-fidelity note:
- The visible tutorial material discussed Number 5/Zero and showed the example sets used above, but did not establish a separately defined **FON Base 5** formula. This upgrade does not invent one.
- The bracket variation and breakout rules are explicit operational hit/miss interpretations so they can be tested in the app. They should not be represented as the instructor's exact formula unless a clear tutorial frame establishes that formula.
- Pattern scores are historical ranking aids only; roulette spins remain independent and the app does not calculate a genuine predictive edge or guaranteed probability.

Validation:
- JavaScript syntax checked with Node.
- Six sequence-detector unit cases passed (breakout, false-break/re-close, one-cut repeat, alternating combo, repeating run, and no-pattern wait).

## Compact pattern-signal dashboard upgrade
Added a small, live-updating Pattern Signals section below the inside/outside prediction cards:
- Bracket Group: tracks the tutorial example set {5, 12, 22, 10} and recent hit counts.
- Bracket Close / Variation: shows WATCH only when the existing bracket-sequence detector matches the defined repeat, one-cut, false-break/re-close, or variation patterns.
- False Break / Re-close: checks the existing five-observation sequence rule across the 12 outside categories.
- Outside Breakout: checks the existing breakout sequence rule across all 12 outside categories.
The four signal tiles refresh on every spin entry, undo, clear, and dashboard render. WATCH means a historical sequence matched a programmed rule; it is not a forecast or a verified edge. The home screen still shows only top-five inside numbers, top-three outside categories, compact signals, and the 0–36 keypad.

## All 12 outside prediction display
- The home dashboard now renders all 12 outside categories at once: Red, Black, Even, Odd, Low, High, 1st/2nd/3rd Dozen, and Columns 1/2/3.
- Categories are ranked by the existing historical score using 12/24/36-spin observations and the current outside-pattern bonus.
- The top three ranked categories are highlighted in gold; all other categories remain visible.
- Each row shows its rank and historical hit counts for the 12/24/36-spin windows. These are historical counts, not next-spin odds.
- The five inside predictions and four pattern signal indicators remain on the home screen.
- Layout is stacked and phone-first: inside numbers, all outside categories in two columns, pattern signals, then the 0–36 keypad.

## Offline Admin PIN and User Access PIN
- First launch shows an owner setup screen to create separate 6–12 digit Admin and User Access PINs.
- PINs are stored locally as salted PBKDF2-HMAC-SHA-256 hashes (120,000 iterations), not as plain text.
- The User Access PIN is required after each fresh app launch.
- The ADMIN button in the header opens Admin authentication; the Admin PIN is required before changing either PIN.
- Admin Controls can export a JSON owner profile containing the salted hashes. On a fresh installation, use Import Owner Profile before login, then give the user the User Access PIN separately.
- Admin can lock the app and update either PIN on the current installation.
- This is an offline, device-local app lock. It is not tamper-proof DRM: clearing app data resets the local profile, and PIN changes do not automatically sync to other phones. To distribute a changed PIN offline, export the updated owner profile and provision the other installation again.
- The Android WebView wrapper already enables JavaScript and DOM storage. No network permission or online service is required for this PIN feature.

## Premium gold border theme
Applied champagne-gold borders and subtle gold edge highlights to the Android header, stats cards, last-number card, prediction container and cards, pattern signal tiles, and roulette entry panel. Kept the existing red/black/green number buttons and all prediction/security functionality unchanged.

## Reference-matched Android dashboard replacement
Replaced the prior compact dashboard layout with a phone-first, vertically scrollable design based on the user's supplied gold/navy screenshot:
- Uses a cropped decorative title banner from the supplied reference, with the Admin PIN entry point retained.
- Three summary cards (spins, wins/losses, session P/L) and a last-entered-number panel.
- Full-width prediction section with five inside-number tiles and all twelve outside categories in a two-column list; top three ranked categories receive gold highlighting.
- Separate four-tile Pattern Signals panel: Bracket Group, Bracket Close / Variation, False Break / Re-close, and Outside Breakout.
- Full European 0–36 keypad followed by full-width Undo and Clear Session controls.
- Retains the existing prediction engine, settlement/history state, offline Admin/User PIN overlay, owner-profile export/import, and existing button handlers.
- Android portrait orientation remains configured. The page is intentionally vertically scrollable on mobile so all rows and controls remain usable rather than shrinking the text to an unreadable size.
