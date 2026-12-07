import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, DoorClosed, DoorOpen, Moon, Sun } from 'lucide-react';
import {
  HERO_PORTRAIT_PATH,
  VARDO_EXTERIOR_PATH,
  type VeilId,
} from '../data/evaLore';

export type DossierSectionId =
  | 'top'
  | 'four-veils'
  | 'fluid-time'
  | 'chronology-of-the-mists'
  | 'bloodline-web'
  | 'edition-matrix'
  | 'tarokka-draw';

interface VardoFrontPageProps {
  onEnterDossier: (sectionId?: DossierSectionId, veilId?: VeilId) => void;
  candlelightMode: boolean;
  onToggleCandlelight: () => void;
}

interface InvitationWhisper {
  id: VeilId;
  label: string;
  greeting: string;
  subline: string;
}

const INVITATION_WHISPERS: InvitationWhisper[] = [
  {
    id: 'zarovan',
    label: 'Veil I · Zarovan',
    greeting:
      '“Step out of the mist, traveler. Come sit by my fire—you are both two hundred and sixty years late and right on time.”',
    subline: 'Madam Eva gestures toward a candlelit oak table where silver sand flows upward.',
  },
  {
    id: 'dukkar',
    label: 'Veil II · Gazetteer',
    greeting:
      '“Close the door behind you quickly. Darkon’s spies and a certain charming fiend both listen along the Tser Pool road.”',
    subline: 'Crimson threads and wax-sealed dossiers lie folded beneath her Tarokka cloth.',
  },
  {
    id: 'fane',
    label: 'Veil III · Forest Fane',
    greeting:
      '“Welcome inside, little mortal. These walls are older than the castle on the cliff—and so is the woman who keeps them.”',
    subline: 'For a heartbeat, the lantern light casts a towering, iron-clawed shadow behind her shawl.',
  },
  {
    id: 'katarina',
    label: 'Veil IV · Katarina',
    greeting:
      '“Enter, friend. Mother Night gave me eyes enough to wait for you—and a brother in Castle Ravenloft who still needs freeing.”',
    subline: 'A worn silver signet rests quietly beside the high deck on her table.',
  },
];

interface DashboardRoomItem {
  index: string;
  title: string;
  meta: string;
  description: string;
  sectionId: DossierSectionId;
  veilId?: VeilId;
}

const DASHBOARD_ROOMS: DashboardRoomItem[] = [
  {
    index: '01',
    title: 'The Four Veils Monograph',
    meta: '2e · 3e · 3.5e · 5e',
    description:
      'Peel back all four contradicting identities of Madam Eva with archival artwork plates, accession records, and clickable margin notes.',
    sectionId: 'four-veils',
  },
  {
    index: '02',
    title: 'Fluid Time Paradox Explorer',
    meta: 'Non-Linear Chronology',
    description:
      'Switch between linear Barovian history and Zarovan Fluid Time, and slide Eva’s subjective emotional age to see which faction responds.',
    sectionId: 'fluid-time',
  },
  {
    index: '03',
    title: 'Chronology of the Mists',
    meta: '495 BC Murder vs. 755 BC Encounter',
    description:
      'Search and filter Madam Eva’s three conflicting birth epochs and recorded death by edition with interactive sourcebook tooltips.',
    sectionId: 'chronology-of-the-mists',
  },
  {
    index: '04',
    title: 'Azalin’s Bloodline & Fane Web',
    meta: '11 Canonical Figures',
    description:
      'Trace how the Gentleman Caller, Malocchio Aderre, Isolde, Baba Zelenna, King Barov, and Mother Night knot around Tser Pool.',
    sectionId: 'bloodline-web',
  },
  {
    index: '05',
    title: 'Edition Contradiction Matrix',
    meta: 'Comparative Canon & 3 Theories',
    description:
      'Compare true species, origin, and Darklord eligibility across editions, plus three ways Dungeon Masters reconcile the paradox.',
    sectionId: 'edition-matrix',
  },
  {
    index: '06',
    title: 'Interactive Tarokka Draw',
    meta: '24 Continuity Cards · 3D Flip',
    description:
      'Draw a random three-card spread from a chosen or mystery Eva continuity and turn each card to reveal its prophecy.',
    sectionId: 'tarokka-draw',
  },
];

export function VardoFrontPage({
  onEnterDossier,
  candlelightMode,
  onToggleCandlelight,
}: VardoFrontPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isDoorOpen, setIsDoorOpen] = useState<boolean>(false);
  const [whisperIndex, setWhisperIndex] = useState<number>(0);
  const [vardoImgError, setVardoImgError] = useState<boolean>(false);
  const [portraitImgError, setPortraitImgError] = useState<boolean>(false);

  const activeWhisper = INVITATION_WHISPERS[whisperIndex] ?? INVITATION_WHISPERS[0];

  const handleOpenDoor = () => {
    setIsDoorOpen(true);
  };

  return (
    <main id="vardo-dashboard" className="mx-auto max-w-[1200px] px-6 pt-10 pb-16 lg:pt-14 lg:pb-24">
      {/* Exhibition Masthead */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
            Tser Pool Encampment · Barovia · 755 BC (or 495 BC Pending)
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#1C1917] dark:text-[#F5EFE6] sm:text-5xl lg:text-[3.5rem]">
            Madam Eva’s Vardo
          </h1>
          <p className="mt-3 max-w-[62ch] text-base sm:text-lg leading-relaxed text-[#3D3732] dark:text-[#D2C9BC]">
            A painted Zarovan wagon waits beside the mist-shrouded waters of Tser Pool. Click the
            carved wooden door to knock—Madam Eva is expecting you inside.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <button
            type="button"
            onClick={onToggleCandlelight}
            aria-pressed={candlelightMode}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#CFC6B4] dark:border-[#36302C] bg-[#F2EEE6] dark:bg-[#1B1816] px-3.5 py-2 font-mono-tabular text-xs text-[#1C1917] dark:text-[#EBE5DA] transition-colors hover:border-[#8C1D24] dark:hover:border-[#D98A7A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {candlelightMode ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                Archival Paper
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                Candlelight View
              </>
            )}
          </button>
        </div>
      </div>

      {/* Primary Focal Stage: Vardo Painting + Interactive 3D Carved Door Portal */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left 7 Columns: Wide Gothic Vardo Scene with Clickable Doorway Hotspot */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="relative flex-1 min-h-[320px] sm:min-h-[420px] overflow-hidden border border-[#D6CEBE] dark:border-[#2E2926] bg-[#161312]">
            {!vardoImgError ? (
              <img
                src={VARDO_EXTERIOR_PATH}
                alt="19th-century gothic oil painting of Madam Eva's ornate crimson-and-gold Vistani vardo parked beside misty Tser Pool beneath the Balinok Mountains"
                referrerPolicy="no-referrer"
                onError={() => setVardoImgError(true)}
                className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
                  isDoorOpen ? 'scale-[1.03]' : 'scale-100'
                }`}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#231D1B] via-[#171413] to-[#2B191A] p-8 text-center text-[#E8DFD1]">
                <p className="font-display text-2xl italic">Madam Eva’s Vardo at Tser Pool</p>
                <p className="mt-2 font-mono-tabular text-xs text-[#BFB5A5]">
                  Archival Plate Unavailable
                </p>
              </div>
            )}

            {/* Measured bottom contrast scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#120F0E]/90 via-[#120F0E]/45 to-transparent"
            />

            {/* Clickable Archway Hotspot aligned over the painted Vardo entrance */}
            <button
              type="button"
              onClick={() => setIsDoorOpen((prev) => !prev)}
              aria-label={isDoorOpen ? 'Close the vardo door' : 'Click the vardo door to open'}
              className="group absolute left-[62%] top-[33%] h-[35%] w-[16%] -translate-x-1/2 cursor-pointer rounded-t-full border border-[#E7B673]/0 transition-all duration-200 hover:border-[#E7B673]/80 hover:bg-[#E7B673]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7B673]"
            >
              <span className="sr-only">
                {isDoorOpen ? 'Close vardo door' : 'Open vardo door'}
              </span>
            </button>

            {/* Bottom Scene Caption & Door Toggle Cue */}
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="font-mono-tabular text-[11px] text-[#E0B074]">
                  {isDoorOpen
                    ? 'Threshold Open · Lanterns Lit Inside'
                    : 'Tser Pool Encampment · Archway Closed'}
                </p>
                <p className="mt-1 font-display text-xl italic text-[#F8F5EE] sm:text-2xl">
                  {isDoorOpen
                    ? '“The fire is warm. Step inside.”'
                    : 'Click the vardo doorway to knock and enter.'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsDoorOpen((prev) => !prev)}
                className="inline-flex min-h-[40px] items-center gap-2 border border-[#E7C99E]/50 bg-[#181412]/85 px-4 py-2 text-xs font-medium text-[#F8F5EE] backdrop-blur-xs transition-colors hover:border-[#E7C99E] hover:bg-[#8C1D24] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isDoorOpen ? (
                  <>
                    <DoorClosed className="h-3.5 w-3.5" aria-hidden="true" />
                    Close Door
                  </>
                ) : (
                  <>
                    <DoorOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Open Vardo Door
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="mt-2.5 text-xs italic text-[#575049] dark:text-[#A39A8E]">
            Fig. 0 — Madam Eva’s Zarovan vardo along Tser Pool beneath the Balinok crags, rendered
            after field sketches attributed to “S.”
          </p>
        </div>

        {/* Right 5 Columns: Interactive 3D Swinging Vardo Door & Madam Eva's Welcome */}
        <div className="lg:col-span-5 flex flex-col">
          <div
            style={{ perspective: 1400 }}
            className="relative flex-1 min-h-[460px] sm:min-h-[500px] overflow-hidden border border-[#C8BFA9] dark:border-[#36302C] bg-[#141110]"
          >
            {/* INTERIOR REVEAL (Behind the Door): Madam Eva Inviting You Inside */}
            <div className="absolute inset-0 flex flex-col justify-between">
              <div className="relative h-full w-full">
                {!portraitImgError ? (
                  <img
                    src={HERO_PORTRAIT_PATH}
                    alt="Madam Eva seated inside her candlelit vardo inviting the visitor to her Tarokka table"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitImgError(true)}
                    className={`h-full w-full object-cover object-top transition-transform duration-700 ease-out ${
                      isDoorOpen ? 'scale-100 opacity-100' : 'scale-105 opacity-70'
                    }`}
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-b from-[#2A1D19] to-[#120F0E]" />
                )}

                {/* Warm tallow scrim for crystal-clear dialogue legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120E0D] via-[#120E0D]/70 to-[#120E0D]/15"
                />

                {/* Invitation Dialogue & Actions */}
                <motion.div
                  initial={false}
                  animate={
                    isDoorOpen
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 12 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.4,
                    delay: isDoorOpen && !prefersReducedMotion ? 0.25 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  aria-hidden={!isDoorOpen}
                  className={`absolute inset-x-0 bottom-0 p-6 text-[#F5EFE6] ${
                    isDoorOpen ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tabular text-[11px] text-[#E6B87A]">
                      Madam Eva · {activeWhisper.label}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setWhisperIndex((prev) => (prev + 1) % INVITATION_WHISPERS.length)
                      }
                      className="font-mono-tabular text-[11px] text-[#D8CEC0] underline decoration-dotted underline-offset-4 hover:text-[#FBF9F5] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Hear Another Veil
                    </button>
                  </div>

                  <p className="mt-2.5 font-display text-2xl italic leading-snug text-[#FBF9F5]">
                    {activeWhisper.greeting}
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-[#CFC6B8]">
                    {activeWhisper.subline}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onEnterDossier('four-veils', activeWhisper.id)}
                      className="inline-flex min-h-[42px] items-center gap-2 bg-[#8C1D24] px-5 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#A6242C] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Step Inside the Vardo
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onEnterDossier('tarokka-draw')}
                      className="min-h-[42px] border border-[#E7C99E]/45 bg-[#1A1513]/75 px-4 py-2 text-xs font-medium text-[#F5EFE6] transition-colors hover:border-[#E7C99E] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Sit for a Tarokka Reading
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* INTERACTIVE 3D CARVED VARDO DOOR (Swings Open on Click) */}
            <motion.button
              type="button"
              onClick={handleOpenDoor}
              aria-expanded={isDoorOpen}
              aria-label="Open Madam Eva's Vardo door"
              initial={false}
              animate={{
                rotateY: isDoorOpen ? -104 : 0,
                opacity: isDoorOpen && prefersReducedMotion ? 0 : 1,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.15 }
                  : { duration: 0.78, ease: [0.16, 1, 0.3, 1] }
              }
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
              }}
              className={`group absolute inset-0 z-20 flex h-full w-full flex-col items-center justify-between border-r-2 border-[#7A572E] bg-gradient-to-b from-[#2A1B17] via-[#211512] to-[#170F0D] p-6 text-center text-[#EFE5D5] shadow-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E7B673] ${
                isDoorOpen ? 'pointer-events-none' : 'pointer-events-auto'
              }`}
            >
              {/* Subtle warm candlelight peeking along right edge seam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-[#E8A951]/25 to-transparent transition-opacity duration-200 group-hover:from-[#E8A951]/45"
              />

              {/* Carved Arch Header */}
              <div className="w-full border-b border-[#5B432B]/70 pb-3">
                <span className="font-mono-tabular text-[11px] text-[#CFA974]">
                  Zarovan Caravan Threshold
                </span>
              </div>

              {/* Carved Timber Paneling + Sun/Moon Tarokka Etching + Brass Ring Handle */}
              <div className="relative my-4 flex w-full max-w-[260px] flex-1 flex-col items-center justify-center border border-[#6E5133]/80 bg-[#1B1210]/70 p-5 transition-colors duration-200 group-hover:border-[#C99C5E]">
                {/* Decorative corner rivets / inner frame */}
                <div className="flex h-full w-full flex-col items-center justify-center border border-[#4D3824]/80 p-4">
                  <svg
                    viewBox="0 0 120 150"
                    className="h-36 w-28 text-[#CFA974] transition-transform duration-200 group-hover:scale-[1.03]"
                    fill="none"
                    aria-hidden="true"
                  >
                    {/* Gothic pointed arch */}
                    <path
                      d="M20 140V58C20 30 60 12 60 12C60 12 100 30 100 58V140H20Z"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M30 132V62C30 40 60 25 60 25C60 25 90 40 90 62V132"
                      stroke="currentColor"
                      strokeWidth="0.9"
                      strokeDasharray="2 3"
                    />
                    {/* Crescent moon & Tarokka eye */}
                    <path
                      d="M66 48C59 49 55 55 56 62C58 68 64 72 70 70C65 75 56 73 52 67C48 61 50 52 56 48C60 46 63 46 66 48Z"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                    <path
                      d="M60 82L74 104L60 126L46 104L60 82Z"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                    <circle cx="60" cy="104" r="4" fill="currentColor" />
                  </svg>

                  {/* Brass Ring Knocker on Right */}
                  <div
                    aria-hidden="true"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col items-center"
                  >
                    <div className="h-3.5 w-3.5 rounded-full border border-[#E0B776] bg-[#5C4124]" />
                    <div className="-mt-1 h-7 w-7 rounded-full border-2 border-[#CFA974] transition-transform duration-200 group-hover:rotate-6 group-hover:border-[#F0CD8E]" />
                  </div>
                </div>
              </div>

              {/* Door Call to Action */}
              <div className="w-full border-t border-[#5B432B]/70 pt-4">
                <span className="block font-display text-2xl font-semibold text-[#F8F5EE]">
                  Knock &amp; Open Door
                </span>
                <span className="mt-1 block font-mono-tabular text-[11px] text-[#CFA974]">
                  Click to step out of the Barovian mist
                </span>
              </div>
            </motion.button>
          </div>

          <div className="mt-2.5 flex items-center justify-between text-xs text-[#575049] dark:text-[#A39A8E]">
            <span className="italic">
              {isDoorOpen
                ? 'Door open — Madam Eva awaits at the Tarokka table.'
                : 'Interactive threshold — click the carved door to open.'}
            </span>
            {isDoorOpen && (
              <button
                type="button"
                onClick={() => setIsDoorOpen(false)}
                className="font-mono-tabular text-[11px] text-[#8C1D24] hover:underline underline-offset-4 dark:text-[#D98A7A] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Shut Door
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Archival Front Page Dashboard Index: Inside the Vardo */}
      <section className="mt-14 border-t border-[#D6CEBE] dark:border-[#2A2522] pt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
              Inside the Vardo · Front Page Archive Dashboard
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
              Choose a Table to Inspect
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onEnterDossier('top')}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#8C1D24] hover:underline underline-offset-4 dark:text-[#D98A7A] whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            Open Complete Monograph
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-px border border-[#D6CEBE] dark:border-[#2E2926] bg-[#D6CEBE] dark:bg-[#2E2926] md:grid-cols-2 lg:grid-cols-3">
          {DASHBOARD_ROOMS.map((room) => (
            <button
              key={room.index}
              type="button"
              onClick={() => onEnterDossier(room.sectionId, room.veilId)}
              className="group flex flex-col justify-between bg-[#F8F5EE] dark:bg-[#141210] p-6 text-left transition-colors duration-150 hover:bg-[#F2EEE6] dark:hover:bg-[#1B1816] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8C1D24]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                  <span className="text-[#8C1D24] dark:text-[#D98A7A] font-medium">
                    Table {room.index}
                  </span>
                  <span>{room.meta}</span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#1C1917] group-hover:text-[#8C1D24] dark:text-[#F2ECE1] dark:group-hover:text-[#D98A7A] transition-colors">
                  {room.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
                  {room.description}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 font-mono-tabular text-xs text-[#1C1917] dark:text-[#EBE5DA] group-hover:text-[#8C1D24] dark:group-hover:text-[#D98A7A] transition-colors">
                Enter Section
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
