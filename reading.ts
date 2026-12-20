import { SEAL_ACTIONS, TONE_LINES, DAY_QUALITIES } from './constants.ts';
import { getOracleBoard } from './calendarUtils.ts';
import type { GalacticSignature, MoonDate, OracleReading } from './types.ts';

/**
 * Deterministic oracle reading.
 *
 * This replaces the original GoogleGenAI call (client-side API key +
 * 'gemini-3-flash-preview'). The reading is now computed from the same
 * coordinates the prompt used — who (personal kin), when (today's kin,
 * moon, plasma), and the oracle relationships between them — so it works
 * offline, costs nothing, leaks no key, and says the same true thing
 * every time it is asked on the same day. Sovereign, precise, seal-
 * specific. Not a life coach.
 */
export function generateReading(args: {
  todayKin: GalacticSignature;
  personalKin: GalacticSignature | null;
  moonDate: MoonDate;
  isGapDay: boolean;
}): OracleReading {
  const { todayKin, personalKin, moonDate, isGapDay } = args;

  if (moonDate.isDayOutOfTime) {
    return {
      biomass: "No moon claims this day. Make art, forgive one debt of the heart, and do not schedule the sacred.",
      noosphere: "Zero point: the count rests. What you release today does not enter the new year with you.",
      telepathicIndex: "The Green Day Transmission"
    };
  }
  if (moonDate.isLeapDay || todayKin.isLeapDay) {
    return {
      biomass: "0.0 Hunab Ku — the pause between breaths. Rest is the instruction; the count itself is resting.",
      noosphere: "Galactic pure potential: no kin, no tone, no demand. Hold the silence without filling it.",
      telepathicIndex: "Pause Between Breaths"
    };
  }

  const board = getOracleBoard(todayKin.kinNumber);
  const plasmaQuality = moonDate.dayOfWeekIndex >= 0
    ? DAY_QUALITIES[moonDate.dayOfWeekIndex]
    : "Rest";

  // Biomass: the personal seal's work if known, else today's seal.
  const actor = personalKin && !personalKin.isLeapDay ? personalKin : todayKin;
  let biomass = SEAL_ACTIONS[actor.sealIndex];
  if (personalKin && !personalKin.isLeapDay && personalKin.kinNumber !== todayKin.kinNumber) {
    biomass += ` Today the field is ${todayKin.fullTitle} — let ${todayKin.solarSeal} set the weather while ${actor.solarSeal} does the work.`;
  }

  // Noosphere: tone line + oracle relationship, if the personal kin
  // sits anywhere on today's board.
  let noosphere = TONE_LINES[todayKin.toneIndex];
  if (personalKin && !personalKin.isLeapDay) {
    const relations: Array<[GalacticSignature, string]> = [
      [board.guide, `Your kin stands as today's Guide — direction is yours to give, not to seek.`],
      [board.analog, `Your kin is today's Analog — support flows both ways; accept help without negotiating it.`],
      [board.antipode, `Your kin is today's Antipode — expect friction that strengthens; do not mistake it for opposition.`],
      [board.occult, `Your kin is today's Occult — your hidden power is the day's hidden power. Work unseen.`],
      [board.destiny, `Your kin IS today's kin — a galactic return. Mark it; this exact frequency will not repeat for 260 days.`]
    ];
    const hit = relations.find(([sig]) => sig.kinNumber === personalKin.kinNumber);
    if (hit) noosphere += ` ${hit[1]}`;
  }
  noosphere += ` Plasma ${moonDate.dayName} — ${plasmaQuality}.`;
  if (isGapDay) {
    noosphere += " GAP portal open: transmission intensity is high; small acts carry further today.";
  }

  const telepathicIndex = isGapDay
    ? `${todayKin.solarSeal} Portal ${plasmaQuality}`
    : `${moonDate.dayName} ${todayKin.solarSeal} ${plasmaQuality}`;

  return { biomass, noosphere, telepathicIndex };
}

/**
 * Deterministic telepathic sync: weaves the intention into today's
 * plasma, tone and kin in one sentence. Replaces the second GenAI call.
 */
export function generateSync(args: {
  intention: string;
  todayKin: GalacticSignature;
  personalKin: GalacticSignature | null;
  moonDate: MoonDate;
  isGapDay: boolean;
}): string {
  const { intention, todayKin, personalKin, moonDate, isGapDay } = args;
  const clean = intention.trim().replace(/\s+/g, ' ').replace(/[.\s]+$/, '');
  const plasmaQuality = moonDate.dayOfWeekIndex >= 0
    ? DAY_QUALITIES[moonDate.dayOfWeekIndex].toLowerCase()
    : 'rest';
  const carrier = personalKin && !personalKin.isLeapDay
    ? `${personalKin.fullTitle} carrying it`
    : 'the uninitiated traveler carrying it';
  const portal = isGapDay ? ' The portal is open — the signal does not travel alone.' : '';
  return `Signal received: "${clean}" enters the ${moonDate.moonName} Moon on ${moonDate.dayName} plasma — ${plasmaQuality} is the carrier wave, ${todayKin.fullTitle} (Kin ${todayKin.kinNumber}) is today's pulsar, and ${carrier} is how it lands.${portal}`;
}
