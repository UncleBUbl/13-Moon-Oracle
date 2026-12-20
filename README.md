# The 13-Moon Oracle

A digital artifact for practising 13:20 time: thirteen moons of twenty-eight
days, a daily radial plasma, your galactic signature, and the full Fifth
Force oracle board — guide, analog, antipode, occult — around today's kin
and your own.

**Time is art.** This is the Dreamspell system of José and Lloydine
Argüelles, built as a daily ritual instrument. Honest framing, up front:

- It is **distinct from the traditional Maya day count** kept by Maya
  daykeepers. The two share the 13 × 20 = 260 architecture and differ in
  count, because Dreamspell pauses on 29 February.
- Its 28-day "moons" are a **harmonic matrix, not the synodic lunar
  month** (29.5 days). The value claimed here is rhythmic practice, not
  astronomy.
- The plasma frequencies (144 / 174 / 528 / 256 / 432 / 639 / 396 Hz)
  are **Bryan's chosen mapping** — solfeggio-adjacent and reference tones
  matched to each plasma's quality, with the rationale recorded in
  `constants.ts`. They are not traditional Dreamspell frequencies; the
  Dreamspell assigns no Hz values to the plasmas.

## Features

- **Today's frequency** — 13-Moon date, moon totem, daily plasma with a
  plasma-specific affirmation, GAP (Galactic Activation Portal) detection.
- **Radial calendar** — the 28-day moon as a dial, today lit in its
  plasma colour; Day Out of Time (25 July) and 0.0 Hunab Ku (29 Feb)
  get their own states.
- **Fifth Force oracle boards** — for today's kin and for your personal
  kin (from your birthday, saved locally). Guide above, Antipode left,
  Destiny centre, Analog right, Occult below.
- **Deterministic oracle reading** — computed from your kin, today's kin,
  moon and plasma, including how your kin relates to today's oracle
  board. No API key, no external model, works offline, and says the same
  true thing every time it is asked on the same day.
- **Telepathic Sync** — weave an intention into today's plasma and kin,
  deterministically.
- **Plasma tone player** — binaural drone at the day's frequency
  (Bryan's mapping, labelled as such in the UI).
- **Anti-clock** — kin integration dial: depth of the solar rotation,
  not hours and minutes.
- **Share transmission** — copy today's reading as a message.

## The maths

- Anchor: **26 July 1987 = Kin 34** (White Galactic Wizard), the
  Dreamspell ground zero. Kin advances one per day, **pausing on
  29 February** (0.0 Hunab Ku).
- Year begins **26 July**; 13 × 28 = 364 days; **25 July** is the Day
  Out of Time, belonging to no moon and no week.
- Seal = (kin − 1) mod 20; tone = (kin − 1) mod 13.
- Oracle: antipode = kin + 130; occult = 261 − kin; analog shares the
  tone with seal numbers summing to 19 (Sun = 0); guide shares tone and
  colour, seal offset by tone.
- Sanity anchors, enforced by tests: 20 Dec 2026 = Rhythmic Moon Day 8,
  Dali, Kin 116 Yellow Crystal Warrior; Kin 17's oracle is guide 173,
  analog 82, antipode 147, occult 244.

## Run locally

Prerequisites: Node.js 22.6+ (the test script imports TypeScript
directly via Node type stripping).

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # calendar + oracle verification
npm run typecheck  # tsc --noEmit
npm run build
```

No environment variables, no API keys.

## Provenance

Originally built by Bryan (Uncle B Laced It, Lusaka) in Google AI Studio
in December 2025 — which is why it lived only on GitHub and in no AI's
memory. Revived December 2026: oracle board added, client-side API key
and stale preview model removed in favour of deterministic readings,
frequency and framing honesty documented, fragile colour parsing
replaced with explicit data, generic affirmations replaced with
seal/plasma-specific lines, and calendar tests added.

*In Lak'ech Ala K'in.*
