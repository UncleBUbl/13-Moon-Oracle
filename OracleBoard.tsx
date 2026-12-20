import React from 'react';
import { getOracleBoard } from './calendarUtils';
import type { GalacticSignature } from './types';

/**
 * Fifth Force oracle board: five kin in cross formation.
 * Guide above, Antipode left, Destiny centre, Analog right, Occult below.
 * This was the missing piece in the original build — an oracle without
 * its oracle board.
 */
function KinCell({ label, sig, centre }: { label: string; sig: GalacticSignature; centre?: boolean }) {
  return (
    <div
      className={`rounded-lg border p-2 text-center backdrop-blur-sm ${
        centre
          ? 'border-amber-400/50 bg-amber-400/10 shadow-[0_0_18px_rgba(251,191,36,0.15)]'
          : 'border-white/10 bg-black/30'
      }`}
    >
      <div className="text-[8px] uppercase tracking-[0.2em] text-indigo-400">{label}</div>
      <div className={`text-[11px] font-heading leading-tight mt-1 ${sig.colorClass}`}>
        {sig.galacticTone} {sig.solarSeal}
      </div>
      <div className="text-[9px] text-white/40 mt-0.5">
        {sig.colorName} · Kin {sig.kinNumber}
      </div>
    </div>
  );
}

export default function OracleBoardView({
  title,
  destinyKin
}: {
  title: string;
  destinyKin: number;
}) {
  if (!destinyKin || destinyKin < 1 || destinyKin > 260) return null;
  const board = getOracleBoard(destinyKin);
  return (
    <div className="bg-black/20 border border-white/5 rounded-2xl p-4 backdrop-blur-sm">
      <div className="text-xs text-indigo-400 uppercase tracking-widest mb-3">{title}</div>
      <div className="grid grid-cols-3 gap-2 items-stretch">
        <div />
        <KinCell label="Guide" sig={board.guide} />
        <div />
        <KinCell label="Antipode" sig={board.antipode} />
        <KinCell label="Destiny" sig={board.destiny} centre />
        <KinCell label="Analog" sig={board.analog} />
        <div />
        <KinCell label="Occult" sig={board.occult} />
        <div />
      </div>
      <p className="text-[10px] text-white/30 mt-3 leading-relaxed">
        Guide directs, Analog supports, Antipode strengthens through friction,
        Occult works unseen.
      </p>
    </div>
  );
}
