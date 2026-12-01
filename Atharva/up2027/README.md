# UP 2027 — Endless Realpolitik

A political strategy game set in Uttar Pradesh. You lead a party through the
2027 Vidhan Sabha election across 403 real constituencies, then govern or
oppose for five years. The game then cycles into the next election, with no end.

**Play:** open `dist/UP-2027.html` (a single file) or `index.html` in any modern browser.

---

## What's inside

| Area | Highlights |
|---|---|
| **Electorate** | 403 real seats (2008 delimitation), 75 districts, 5 regions, 22 communities (jatis) and 7 occupation groups. Every vote lives in exactly one seat × community × group cell, so vote share is identical whether you add it up by community, by region or by group. The model is fitted to the real 2022 result and reproduces 391 of the 403 winners. |
| **History** | Real 2012, 2017 and 2022 winners and runners-up (with votes) for every seat, plus every in-game election and by-election. |
| **Leaders** | 123 real leaders across 12 parties (14 fictional fillers for small parties), plus all 806 real 2022 winners and runners-up. Each has caste, home, clout, oratory, organisation, loyalty, ambition and ideology, plus competence by region, community and group. |
| **War Room** | 10 seats: CM face, state president, campaign chief, treasurer, media chief and 5 regional in-charges. The castes at your table send a signal to every community. You can view rival war rooms. |
| **Top leadership** | Always visible in the dock. Pay stipends (expectations depend on clout, posts, outside offers and loyalty), chat with leaders, assign tours, promote, expel and choose their constituencies (auto safe seat, or a star fight that lifts neighbouring seats). |
| **Poaching** | A Talent board shows the top 5 leaders per community, region and group across all parties. Negotiate with money, Deputy CM/minister promises, war-room roles, Council seats and tickets. Communities follow their leaders, and rivals counter-attack. Leaders denied tickets approach you. |
| **Alliances** | Bargaining power comes from vote share, seats, captive caste vote banks, strongholds and momentum. It sets seat-sharing, so small partners concede and equals split. AI parties form and break alliances too. |
| **Elections** | Campaign actions, manifesto promises, ticket distribution with caste balance, rebels, opinion polls, four polling phases and an animated counting day. |
| **Government** | Majority or hung assembly, with multi-round bargaining (kingmakers, independents), a Common Minimum Programme, a 10-member Coalition Council, cabinet portfolios, Speaker, Leader of Opposition, floor tests, no-confidence motions and President's Rule. |
| **Bills** | 130 bills (66 highly controversial) with 3–4 clauses each and 2–4 options per clause. Consultations (Law, Finance, stakeholders, Coalition Council, Cabinet). Opposition tactics: disruption, select-committee motions, amendments, walkouts, street protests, lobbying, court challenges and Governor petitions. Divisions include whips and personal cross-votes. The Vidhan Parishad can only delay (Art. 197); the Governor can assent, return or reserve (Art. 200); courts can stay or strike down; ordinances are available. |
| **Finance** | The party treasury is kept separate from the state exchequer. The state budget (about ₹8 lakh crore) has revenue heads, tax levers, spending heads and committed schemes. It is tracked against the FRBM deficit ceiling, with debt, interest and credit rating. Outcome indices drive public mood, and losing the Appropriation Bill brings the government down. |
| **AI parties** | Every party, big or small, campaigns, poaches, allies, legislates and budgets every turn through the same rules as you. |

## How the game improves as more people play (free, no database)

1. **Learning in every browser (always on).** The game records which AI strategies beat players, which bills pass and in what form, and what players choose in each dilemma. Rival parties choose their campaign strategy with **Thompson sampling** (a bandit algorithm), so strategies that work get used more. "Adaptive" difficulty nudges the AI toward a fair win rate.
2. **Community learning (optional, free).** Deploy `community/apps-script.gs` as a Google Apps Script web app (instructions are at the top of that file; it takes about 5 minutes and costs nothing). Then paste its URL into `js/config.js`:
   ```js
   const COMMUNITY_URL = "https://script.google.com/macros/s/XXXX/exec";
   ```
   Every game then sends anonymous counts (no names, emails or IPs) and downloads the pooled statistics, so all players train the same AI.
3. **Free AI voices.** Leaders reply to free-text chat, and headlines can be rewritten, using Chrome's built-in on-device AI where available, otherwise the free Pollinations.ai text API (no key needed). If neither responds, written lines are used instantly. This can be switched off in Settings.
4. **Real photos.** Leader portraits load from Wikipedia's free API, with illustrated portraits as fallback.

## Deploying as a website (free)

Any static host works: GitHub Pages, Netlify, Cloudflare Pages or Vercel. Upload either:
- the whole folder (`index.html`, `css/`, `js/`), or
- just `dist/UP-2027.html` (rename it to `index.html`).

Saves live in each player's browser (compressed), and players can download or upload save files in Settings.

## Developer notes

```
index.html          page shell + script order
css/game.css        the whole visual system
js/config.js        COMMUNITY_URL, version
js/core/            util (RNG, formatting, storage), state (G, calendar, saves)
js/data/            seats & history, map, vocab (parties/jatis/groups/planks),
                    demography, calibration, names, budget, leaders, bills/, events
js/engine/          electorate (voter model), geo, politicians, parties, fronts,
                    campaign, election, government, legislature, house, finance,
                    poach, ai, learning, narrator, dilemmas, turn
js/ui/              core (render/modals), art (symbols, portraits, photos), shell,
                    one file per group of screens, app (boot)
community/          free Google Apps Script backend
tools/              build.py (single file), calibrate.js (refit the voter model),
                    simulate.js (headless full-game test), build_seats.py, devserver.py
```

- Add a bill: append an object to `js/data/bills/part4.js` (the schema is documented at the top of the part files; ids come from `js/data/vocab.js`).
- Add an event: append to `EVENTS` in `js/data/events.js`.
- After editing `demography.js`, re-run `node tools/calibrate.js`.
- Test without a browser: `node tools/simulate.js SP 24` (party, months of government). Add `FULLAI=1` to let the AI play your party.
- Rebuild the single file: `python3 tools/build.py`.
- Local server without caching: `python3 tools/devserver.py 8128`.

Data notes: constituency results come from Election Commission of India data as tabulated on Wikipedia. Caste shares, budget figures and voter leanings are game estimates. Leader posts reflect public information as of late 2026 and should be re-checked before release.
