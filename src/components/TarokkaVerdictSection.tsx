import { useState, type FormEvent } from 'react';
import { RefreshCw, ArrowUpRight } from 'lucide-react';
import {
  FOUR_VEILS,
  TAROKKA_DECK,
  type TarokkaCard,
  type VeilId,
} from '../data/evaLore';

interface TarokkaVerdictSectionProps {
  onJumpToVeil: (veil: VeilId) => void;
}

interface ArchivalEntry {
  id: string;
  veilId: VeilId;
  note: string;
}

function CardMotifSvg({ motif }: { motif: TarokkaCard['motif'] }) {
  switch (motif) {
    case 'hourglass':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <path d="M18 10H46M18 54H46M22 10C22 24 32 28 32 32C32 36 22 40 22 54M42 10C42 24 32 28 32 32C32 36 42 40 42 54" stroke="currentColor" strokeWidth="1.5" />
          <path d="M28 48L32 38L36 48H28Z" fill="currentColor" opacity="0.35" />
          <path d="M32 26V18" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2 2" />
        </svg>
      );
    case 'rose':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <circle cx="32" cy="24" r="11" stroke="currentColor" strokeWidth="1.5" />
          <path d="M27 24C27 21 30 19 33 20C36 21 37 25 34 28C31 30 26 28 25 24" stroke="currentColor" strokeWidth="1.4" />
          <path d="M32 35V54M32 43L23 39M32 47L41 42" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'oak':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <path d="M20 52V24L25 14L30 24V52M34 52V18L40 10L46 18V52" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 52H50M24 38C28 34 36 34 40 38" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <path d="M14 44L18 22L27 32L32 18L37 32L46 22L50 44H14Z" stroke="currentColor" strokeWidth="1.5" />
          <line x1="14" y1="49" x2="50" y2="49" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'blade':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <path d="M32 10L36 40H28L32 10Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M22 40H42M32 40V54" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="54" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'mist':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <path d="M12 24C20 18 28 30 36 24C44 18 48 24 52 22" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 34C20 28 28 40 36 34C44 28 48 34 52 32" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 44C24 38 32 48 40 44C46 41 49 44 52 43" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <path d="M38 14C28 16 22 25 24 35C26 44 35 50 45 48C37 54 24 52 18 43C12 34 15 21 24 15C29 12 34 12 38 14Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="44" cy="24" r="2" fill="currentColor" />
        </svg>
      );
    case 'raven':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <path d="M12 30C20 20 28 22 32 32C36 22 44 20 52 30C44 30 38 35 32 44C26 35 20 30 12 30Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="22" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'mirror':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <ellipse cx="32" cy="30" rx="14" ry="20" stroke="currentColor" strokeWidth="1.5" />
          <path d="M26 22L36 32M25 32L35 42" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
          <path d="M24 54H40M32 50V54" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

function pickThreeCards(excludeIds: string[] = []): TarokkaCard[] {
  const pool = [...TAROKKA_DECK].sort(() => Math.random() - 0.5);
  const preferred = pool.filter((c) => !excludeIds.includes(c.id));
  const chosen = preferred.length >= 3 ? preferred.slice(0, 3) : pool.slice(0, 3);
  return chosen;
}

const SPREAD_POSITIONS = ['The Mask Seen', 'The Hidden Thread', 'The Unresolved Fate'];

export function TarokkaVerdictSection({ onJumpToVeil }: TarokkaVerdictSectionProps) {
  const [spread, setSpread] = useState<TarokkaCard[]>(() => [
    TAROKKA_DECK[0],
    TAROKKA_DECK[1],
    TAROKKA_DECK[2],
  ]);
  const [revealed, setRevealed] = useState<boolean[]>([true, false, false]);

  // Reader's Verdict ("Which rabbit hole broke your brain first?")
  const [selectedVerdict, setSelectedVerdict] = useState<VeilId>('zarovan');
  const [ledgerInput, setLedgerInput] = useState<string>('');
  const [entries, setEntries] = useState<ArchivalEntry[]>([
    {
      id: 'initial-1',
      veilId: 'zarovan',
      note: 'Learning she is alive in 755 BC because her 495 BC murder hasn’t happened to her yet completely snapped my sense of chronology.',
    },
    {
      id: 'initial-2',
      veilId: 'fane',
      note: 'Flipping open Expedition to Castle Ravenloft and seeing an Annis Hag stat block under Madam Eva’s name felt like a jump scare.',
    },
  ]);

  const handleShuffle = () => {
    const next = pickThreeCards(spread.map((c) => c.id));
    setSpread(next);
    setRevealed([false, false, false]);
  };

  const handleRevealAll = () => {
    setRevealed([true, true, true]);
  };

  const toggleCard = (index: number) => {
    setRevealed((prev) => prev.map((val, idx) => (idx === index ? !val : val)));
  };

  const handleRecordEntry = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = ledgerInput.trim();
    if (!trimmed) return;
    setEntries((prev) => [
      {
        id: `note-${Date.now()}`,
        veilId: selectedVerdict,
        note: trimmed,
      },
      ...prev,
    ]);
    setLedgerInput('');
  };

  const verdictVeil =
    FOUR_VEILS.find((v) => v.id === selectedVerdict) ?? FOUR_VEILS[0];

  return (
    <section
      id="tarokka-draw"
      className="border-t border-[#D6CEBE] dark:border-[#2A2522] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Part A: Interactive Tarokka Veil Spread */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
              Section 05 · Interactive Tarokka Reading · Three-Card Continuity Spread
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F2ECE1] sm:text-4xl">
              Draw Three Cards from Tser Pool
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
              Turn each Tarokka card to uncover which contradicting strands of Madam Eva’s lore
              surface at your table.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={handleRevealAll}
              className="min-h-[42px] border border-[#CFC6B4] dark:border-[#36302C] px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#EFECE5] dark:text-[#EBE5DA] dark:hover:bg-[#1E1A18] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Turn All Cards
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#8C1D24] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Shuffle &amp; Deal
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {spread.map((card, index) => {
            const isFaceUp = revealed[index];
            const linkedVeil = FOUR_VEILS.find((v) => v.id === card.veilLink);

            return (
              <div
                key={`${card.id}-${index}`}
                className="flex flex-col border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F8F5EE] dark:bg-[#131110]"
              >
                <div className="flex items-center justify-between border-b border-[#E2DACB] dark:border-[#272320] px-5 py-3 text-xs font-mono-tabular text-[#6B6258] dark:text-[#9E9589]">
                  <span>0{index + 1} · {SPREAD_POSITIONS[index]}</span>
                  <span>{isFaceUp ? card.roman : 'Face Down'}</span>
                </div>

                {!isFaceUp ? (
                  <button
                    type="button"
                    onClick={() => toggleCard(index)}
                    className="group flex flex-1 min-h-[310px] flex-col items-center justify-center bg-[#EFECE5] dark:bg-[#1B1816] p-8 text-center transition-colors duration-150 hover:bg-[#E7E1D6] dark:hover:bg-[#231F1C] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8C1D24]"
                  >
                    <div className="flex h-44 w-32 flex-col items-center justify-center border border-[#BFB5A3] dark:border-[#3D3631] p-4 transition-transform duration-150 group-hover:-translate-y-1">
                      <svg
                        viewBox="0 0 64 96"
                        className="h-24 w-16 text-[#8C1D24] dark:text-[#D98A7A]"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect x="4" y="4" width="56" height="88" stroke="currentColor" strokeWidth="1" />
                        <path d="M32 16L48 48L32 80L16 48L32 16Z" stroke="currentColor" strokeWidth="1.25" />
                        <circle cx="32" cy="48" r="8" stroke="currentColor" strokeWidth="1.25" />
                        <circle cx="32" cy="48" r="2" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="mt-5 font-display text-lg font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                      Reveal Card
                    </span>
                    <span className="mt-1 font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                      Click to turn over
                    </span>
                  </button>
                ) : (
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#D98A7A]">
                            {card.archetype}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                            {card.name}
                          </h3>
                        </div>
                        <div className="text-[#8C1D24] dark:text-[#D98A7A] shrink-0">
                          <CardMotifSvg motif={card.motif} />
                        </div>
                      </div>

                      <p className="mt-4 border-y border-[#E2DACB] dark:border-[#272320] py-3 font-display text-lg italic text-[#36312C] dark:text-[#DDD6CA]">
                        {card.inscription}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#3D3732] dark:text-[#C8BFB3]">
                        {card.readingNote}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#E2DACB] dark:border-[#272320] pt-4 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToVeil(card.veilLink);
                          document
                            .getElementById('four-veils')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1 font-medium text-[#8C1D24] hover:underline underline-offset-4 dark:text-[#D98A7A] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Open {linkedVeil?.roman ?? 'Veil'}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCard(index)}
                        className="text-[#6B6258] hover:text-[#1C1917] dark:text-[#9E9589] dark:hover:text-[#EBE5DA] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Turn Face Down
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Part B: Answering the Core Question ("Which Rabbit Hole Broke Your Brain First?") */}
        <div className="mt-16 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F2EEE6] dark:bg-[#181513] p-6 lg:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                Reader’s Margin Ledger · Continuity Verdict
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                Which Rabbit Hole Broke Your Brain First?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
                Select the version of Madam Eva that first unraveled the “wise caravan fortune-teller”
                trope for you, and log an optional note in your session ledger.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FOUR_VEILS.map((veil) => {
                  const isSelected = selectedVerdict === veil.id;
                  return (
                    <button
                      key={veil.id}
                      type="button"
                      onClick={() => setSelectedVerdict(veil.id)}
                      className={`text-left border p-4 transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'border-[#8C1D24] bg-[#F8F5EE] dark:border-[#D98A7A] dark:bg-[#231917]'
                          : 'border-[#D6CEBE] bg-[#F8F5EE]/60 hover:border-[#ABA08E] dark:border-[#2C2724] dark:bg-[#131110]/70 dark:hover:border-[#49423C]'
                      }`}
                    >
                      <span className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#D98A7A]">
                        {veil.roman}
                      </span>
                      <span className="mt-1 block font-display text-lg font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                        {veil.id === 'zarovan'
                          ? 'Zarovan Fluid Time'
                          : veil.id === 'dukkar'
                          ? 'Dukkar & Gentleman Caller'
                          : veil.id === 'fane'
                          ? '3.5e Forest Fane Annis Hag'
                          : '5e Katarina & Dark Powers'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleRecordEntry} className="mt-6 space-y-3">
                <label
                  htmlFor="scholar-note"
                  className="block font-mono-tabular text-xs text-[#575049] dark:text-[#A39A8E]"
                >
                  Add a margin note for {verdictVeil.roman}
                </label>
                <textarea
                  id="scholar-note"
                  rows={3}
                  value={ledgerInput}
                  onChange={(e) => setLedgerInput(e.target.value)}
                  placeholder="Write your favorite contradiction, DM twist, or lore realization..."
                  className="w-full border border-[#CFC6B4] dark:border-[#36302C] bg-[#F8F5EE] dark:bg-[#131110] px-4 py-3 text-sm text-[#1C1917] dark:text-[#EBE5DA] placeholder:text-[#8C8378] focus:border-[#8C1D24] focus:outline-none dark:focus:border-[#D98A7A]"
                />
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                    Selected: {verdictVeil.indexLabel}
                  </span>
                  <button
                    type="submit"
                    className="min-h-[40px] bg-[#1C1917] px-5 py-2 text-xs font-medium text-[#F8F5EE] transition-colors hover:bg-[#36312C] dark:bg-[#EBE5DA] dark:text-[#141210] dark:hover:bg-[#D5CEC2] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Save Margin Note
                  </button>
                </div>
              </form>
            </div>

            {/* Right column: Selected Verdict Breakdown + Margin Ledger */}
            <div className="lg:col-span-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#D6CEBE] dark:border-[#2E2926] pt-8 lg:pt-0 lg:pl-10">
              <div>
                <p className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#D98A7A]">
                  Selected Rabbit Hole · {verdictVeil.era}
                </p>
                <h4 className="mt-1.5 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                  {verdictVeil.title}
                </h4>
                <p className="mt-3 text-base leading-relaxed text-[#292524] dark:text-[#DDD6CA]">
                  {verdictVeil.brainMeltSummary}
                </p>

                <div className="mt-6 border-t border-[#D6CEBE] dark:border-[#2E2926] pt-5">
                  <div className="flex items-baseline justify-between">
                    <h5 className="font-display text-lg font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                      Archival Ledger Notes
                    </h5>
                    <span className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                      {entries.length} recorded
                    </span>
                  </div>

                  <ul className="mt-4 space-y-3 max-h-[240px] overflow-y-auto pr-1">
                    {entries.map((entry) => {
                      const entryVeil = FOUR_VEILS.find((v) => v.id === entry.veilId);
                      return (
                        <li
                          key={entry.id}
                          className="border border-[#DDD5C7] dark:border-[#2A2522] bg-[#F8F5EE] dark:bg-[#131110] p-4"
                        >
                          <p className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#D98A7A]">
                            {entryVeil?.roman} · {entryVeil?.subtitle.split('(')[0].trim()}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#292524] dark:text-[#DDD6CA]">
                            {entry.note}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
