import { useState } from 'react';
import { ArrowRight, BookOpen, Clock, GitBranch, Layers, Shuffle, Table2 } from 'lucide-react';
import { FOUR_VEILS, HERO_PORTRAIT_PATH, type VeilId } from '../data/evaLore';

export type DeepChamberKey =
  | 'fluid-time'
  | 'chronology'
  | 'bloodline'
  | 'matrix'
  | 'tarokka'
  | 'verdict';

interface VardoParlorChamberProps {
  onDiveToVeil: (veilId: VeilId) => void;
  onDiveToChamber: (chamber: DeepChamberKey) => void;
}

const PARLOR_GREETINGS: Array<{ id: VeilId; label: string; quote: string }> = [
  {
    id: 'zarovan',
    label: 'Zarovan Voice',
    quote:
      '“Sit across from me, traveler. Pull a single thread and watch two and a half centuries fold back upon themselves.”',
  },
  {
    id: 'dukkar',
    label: 'Gazetteer Voice',
    quote:
      '“Keep your voice low. Azalin Rex’s archivist and the Gentleman Caller both think they know whose blood runs in my veins.”',
  },
  {
    id: 'fane',
    label: 'Forest Fane Voice',
    quote:
      '“Look past the shawl and silver bangles if you dare—before Strahd raised a single tower, these woods answered to me.”',
  },
  {
    id: 'katarina',
    label: 'Katarina’s Voice',
    quote:
      '“Mother Night took my youth so I might wait for you. Choose which truth upon my table you wish to step inside.”',
  },
];

const RELIC_INSTRUMENTS: Array<{
  chamber: DeepChamberKey;
  title: string;
  sublabel: string;
  icon: 'clock' | 'book' | 'branch' | 'table' | 'shuffle';
}> = [
  {
    chamber: 'fluid-time',
    title: 'The Reversed Hourglass',
    sublabel: 'Fluid Time & Perceived Age',
    icon: 'clock',
  },
  {
    chamber: 'chronology',
    title: 'Chronology of the Mists',
    sublabel: '495 BC Murder vs. 755 BC Encounter',
    icon: 'book',
  },
  {
    chamber: 'bloodline',
    title: 'Azalin’s Crimson Map',
    sublabel: 'Dukkar & Fane Conspiracy Web',
    icon: 'branch',
  },
  {
    chamber: 'matrix',
    title: 'Four-Edition Ledger',
    sublabel: 'Contradiction Matrix & Theories',
    icon: 'table',
  },
  {
    chamber: 'tarokka',
    title: 'The Tarokka High Deck',
    sublabel: 'Animated 3-Card Continuity Draw',
    icon: 'shuffle',
  },
];

function RelicIcon({ type }: { type: 'clock' | 'book' | 'branch' | 'table' | 'shuffle' }) {
  switch (type) {
    case 'clock':
      return <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'book':
      return <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'branch':
      return <GitBranch className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'table':
      return <Table2 className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'shuffle':
      return <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

export function VardoParlorChamber({
  onDiveToVeil,
  onDiveToChamber,
}: VardoParlorChamberProps) {
  const [voiceIndex, setVoiceIndex] = useState<number>(0);
  const [imgError, setImgError] = useState<boolean>(false);
  const [isCardHovered, setIsCardHovered] = useState<boolean>(false);

  const activeVoice = PARLOR_GREETINGS[voiceIndex] ?? PARLOR_GREETINGS[0];

  return (
    <section
      aria-label="Depth 1: Inside Madam Eva's Vardo Parlor"
      className="mx-auto max-w-[1200px] px-6 py-8 lg:py-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left 5 Cols: Madam Eva Seated Across Her Table */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-[#D6CEBE] dark:border-[#2E2926] bg-[#1C1512]">
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            {!imgError ? (
              <img
                src={HERO_PORTRAIT_PATH}
                alt="Madam Eva leaning forward across her sunlit, candlelit embroidered table inside her vardo, extending a gilded Tarokka card"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top brightness-[1.04]"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-b from-[#3A2820] to-[#1A1412]" />
            )}

            {/* Warm subtle golden ambient light along upper stained-glass edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FFE6B8]/18 to-transparent"
            />

            {/* Measured bottom-only scrim staying below Madam Eva's outstretched card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#16100D]/95 via-[#16100D]/72 to-transparent"
            />

            {/* Interactive Gateway Hotspot Directly on the Gilded Card in Madam Eva's Hand */}
            <button
              type="button"
              onClick={() => onDiveToChamber('tarokka')}
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={() => setIsCardHovered(false)}
              onFocus={() => setIsCardHovered(true)}
              onBlur={() => setIsCardHovered(false)}
              aria-label="Click the gilded card in Madam Eva's hand to begin a Tarot spread"
              className={`absolute left-[52.5%] top-[60.5%] z-20 h-[11.5%] w-[14.5%] -translate-x-1/2 -translate-y-1/2 rotate-[9deg] cursor-pointer rounded-[2px] border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFE29A] ${
                isCardHovered
                  ? 'scale-105 border-[#FFE7AD] bg-[#FFD770]/16 shadow-[0_0_26px_rgba(255,204,96,0.85)]'
                  : 'border-[#F7D78E]/55 bg-[#FFD770]/6 shadow-[0_0_14px_rgba(255,198,92,0.42)] hover:border-[#FFE7AD]'
              }`}
            />

            {/* Contextual Cue Appearing Above Madam Eva's Outstretched Card */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-[52.5%] top-[49.5%] z-20 -translate-x-1/2 border border-[#D8B472]/90 bg-[#1B1310]/92 px-3 py-1 font-mono-tabular text-[10px] text-[#F9DFAB] shadow-lg transition-all duration-200 whitespace-nowrap ${
                isCardHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
              }`}
            >
              Take the Card · Begin Tarot Spread
            </div>

            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 text-[#F8F3EA]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tabular text-[11px] text-[#F1C688]">
                  {isCardHovered
                    ? 'Click Her Card · Enter the Tarokka Spread'
                    : `Depth 01 · Inside the Vardo · ${activeVoice.label}`}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setVoiceIndex((prev) => (prev + 1) % PARLOR_GREETINGS.length)
                  }
                  className="font-mono-tabular text-[11px] text-[#EFE6D8] underline decoration-dotted underline-offset-4 hover:text-[#FFFFFF] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Shift Voice
                </button>
              </div>
              <p className="mt-2 font-display text-xl sm:text-2xl italic leading-snug text-[#FBF9F5]">
                {activeVoice.quote}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[#2E2926] bg-[#1A1614] px-6 py-4 text-xs text-[#CFC6B8]">
            <span className="font-mono-tabular">Innermost Chamber</span>
            <button
              type="button"
              onClick={() => onDiveToChamber('verdict')}
              className="inline-flex items-center gap-1.5 font-medium text-[#E6B87A] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
            >
              Seal Your Continuity Verdict
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right 7 Cols: Click Deeper into Four Veils or Five Table Relics */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          {/* Layer A: Pull One of the Four Veils */}
          <div>
            <div className="flex items-baseline justify-between gap-3 border-b border-[#D6CEBE] dark:border-[#2E2926] pb-3">
              <div>
                <p className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#E08A7B]">
                  Step Into Depth 02 · Choose a Veil to Peel Back
                </p>
                <h1 className="mt-1 font-display text-3xl font-semibold text-[#1C1917] dark:text-[#F5EFE6]">
                  Four Realities Laid Upon Her Cloth
                </h1>
              </div>
              <Layers className="h-5 w-5 text-[#6B6258] dark:text-[#9E9589] shrink-0" aria-hidden="true" />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FOUR_VEILS.map((veil) => (
                <button
                  key={veil.id}
                  type="button"
                  onClick={() => onDiveToVeil(veil.id)}
                  className="group flex flex-col justify-between border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F2EEE6]/70 dark:bg-[#171413] p-5 text-left transition-all duration-150 hover:border-[#8C1D24] hover:bg-[#F5ECEA]/70 dark:hover:border-[#D98A7A] dark:hover:bg-[#211716] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C1D24]"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 font-mono-tabular text-[11px]">
                      <span className="font-medium text-[#8C1D24] dark:text-[#E08A7B]">
                        {veil.roman}
                      </span>
                      <span className="text-[#6B6258] dark:text-[#9E9589]">
                        {veil.id === 'zarovan'
                          ? '2e / 3e'
                          : veil.id === 'dukkar'
                          ? '3e Gazetteers'
                          : veil.id === 'fane'
                          ? '3.5e Expedition'
                          : '5e Curse of Strahd'}
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-display text-xl font-semibold text-[#1C1917] group-hover:text-[#8C1D24] dark:text-[#F2ECE1] dark:group-hover:text-[#E08A7B] transition-colors">
                      {veil.indexLabel.replace(/^\d+\.\s/, '')}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B453F] dark:text-[#B5ACA0]">
                      {veil.brainMeltSummary}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono-tabular text-[11px] font-medium text-[#1C1917] dark:text-[#EBE5DA] group-hover:text-[#8C1D24] dark:group-hover:text-[#E08A7B]">
                    Pull This Thread Deeper
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Layer B: Five Relics Resting on Madam Eva's Table (Direct Dive to Depth 03) */}
          <div>
            <div className="border-b border-[#D6CEBE] dark:border-[#2E2926] pb-2.5">
              <p className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                Step Into Depth 03 · Relics on the Tarokka Table
              </p>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {RELIC_INSTRUMENTS.map((relic) => (
                <button
                  key={relic.chamber}
                  type="button"
                  onClick={() => onDiveToChamber(relic.chamber)}
                  className="group flex items-start gap-3 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F8F5EE] dark:bg-[#141210] p-3.5 text-left transition-colors duration-150 hover:border-[#8C1D24] dark:hover:border-[#D98A7A] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C1D24]"
                >
                  <span className="mt-0.5 text-[#8C1D24] dark:text-[#E08A7B]">
                    <RelicIcon type={relic.icon} />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-base font-semibold leading-tight text-[#1C1917] group-hover:text-[#8C1D24] dark:text-[#F2ECE1] dark:group-hover:text-[#E08A7B]">
                      {relic.title}
                    </span>
                    <span className="mt-0.5 block font-mono-tabular text-[10px] text-[#6B6258] dark:text-[#9E9589] truncate">
                      {relic.sublabel}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
