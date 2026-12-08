import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FOUR_VEILS, type VeilId } from '../data/evaLore';
import { ArchivalPlate } from './ArchivalPlate';
import type { DeepChamberKey } from './VardoParlorChamber';

interface FourVeilsSectionProps {
  activeVeil: VeilId;
  onSelectVeil: (id: VeilId) => void;
  onDiveToChamber?: (chamber: DeepChamberKey) => void;
}

const VEIL_DEEPER_PORTALS: Record<
  VeilId,
  Array<{ chamber: DeepChamberKey; label: string; detail: string }>
> = {
  zarovan: [
    {
      chamber: 'fluid-time',
      label: 'Enter Fluid Time Paradox',
      detail: 'Fold 495 BC into 755 BC & slide Eva’s perceived age',
    },
    {
      chamber: 'chronology',
      label: 'Open Chronology of the Mists',
      detail: 'Search & filter the 495 BC Murder vs. 755 BC Encounter',
    },
  ],
  dukkar: [
    {
      chamber: 'bloodline',
      label: 'Enter Azalin’s Bloodline Web',
      detail: 'Trace the Gentleman Caller, Malocchio Aderre & Isolde',
    },
    {
      chamber: 'chronology',
      label: 'Open Chronology of the Mists',
      detail: 'Inspect Gazetteer I & IV events across editions',
    },
  ],
  fane: [
    {
      chamber: 'matrix',
      label: 'Compare All Four Editions',
      detail: 'Side-by-side canon contradictions & 3 DM theories',
    },
    {
      chamber: 'bloodline',
      label: 'Inspect the Three Fanes Web',
      detail: 'See Eva’s bond with the Drowned Lady & Baba Zelenna',
    },
  ],
  katarina: [
    {
      chamber: 'tarokka',
      label: 'Sit for a Tarokka Draw',
      detail: 'Draw an animated 3-card spread from Katarina’s deck',
    },
    {
      chamber: 'verdict',
      label: 'Enter the Inner Sanctum',
      detail: 'Record which Madam Eva continuity broke your brain first',
    },
  ],
};

export function FourVeilsSection({
  activeVeil,
  onSelectVeil,
  onDiveToChamber,
}: FourVeilsSectionProps) {
  const [highlightedNote, setHighlightedNote] = useState<number | null>(null);

  const currentIndex = FOUR_VEILS.findIndex((v) => v.id === activeVeil);
  const veil = FOUR_VEILS[currentIndex] ?? FOUR_VEILS[0];
  const deeperPortals = VEIL_DEEPER_PORTALS[veil.id];

  const handleStep = (delta: number) => {
    const nextIdx = (currentIndex + delta + FOUR_VEILS.length) % FOUR_VEILS.length;
    setHighlightedNote(null);
    onSelectVeil(FOUR_VEILS[nextIdx].id);
  };

  return (
    <section id="four-veils" className="py-8 lg:py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
              Depth 02 · Layered Monograph · Four Contradicting Continuities
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F2ECE1] sm:text-4xl">
              Pull the Thread: Four Veils of Madam Eva
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Select Madam Eva continuity veil"
            className="flex flex-wrap items-center gap-1 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#EFECE5] dark:bg-[#1B1816] p-1"
          >
            {FOUR_VEILS.map((item) => {
              const isSelected = item.id === veil.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setHighlightedNote(null);
                    onSelectVeil(item.id);
                  }}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D24] ${
                    isSelected
                      ? 'bg-[#1C1917] text-[#F8F5EE] dark:bg-[#EBE5DA] dark:text-[#141210]'
                      : 'text-[#4B453F] hover:text-[#1C1917] dark:text-[#ACA397] dark:hover:text-[#F2ECE1]'
                  }`}
                >
                  {item.roman}:{' '}
                  {item.id === 'zarovan'
                    ? 'Fluid Time'
                    : item.id === 'dukkar'
                    ? 'Dukkar Plot'
                    : item.id === 'fane'
                    ? 'Forest Fane'
                    : 'Katarina'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reading Depth Progress Hairline */}
        <div className="mt-6 grid grid-cols-4 gap-2" aria-hidden="true">
          {FOUR_VEILS.map((item, idx) => (
            <div
              key={item.id}
              className={`h-[2px] transition-colors duration-200 ${
                idx <= currentIndex
                  ? 'bg-[#8C1D24] dark:bg-[#D98A7A]'
                  : 'bg-[#DDD5C7] dark:bg-[#2C2724]'
              }`}
            />
          ))}
        </div>

        {/* Asymmetric Reading Canvas (70% Main Monograph / 30% Margin Notes & Accession) */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main Essay Column */}
          <article className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B6258] dark:text-[#9E9589]">
              <span className="font-mono-tabular">{veil.accessionNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{veil.era}</span>
              <span aria-hidden="true">·</span>
              <span>{veil.sourcebooks}</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#1C1917] dark:text-[#F5EFE6] sm:text-4xl">
              {veil.indexLabel} — {veil.title}
            </h2>
            <p className="mt-1.5 text-sm italic text-[#5B544C] dark:text-[#ABA296]">
              {veil.subtitle}
            </p>

            <div className="mt-6">
              <ArchivalPlate
                src={veil.imagePath}
                alt={veil.imageAlt}
                caption={veil.figureCaption}
                aspectClass="aspect-[4/3]"
                fallbackTitle={veil.title}
              />
            </div>

            {/* Editorial Prose with optimal measure */}
            <div className="mt-8 max-w-[68ch] space-y-6 text-base leading-[1.78] text-[#292524] dark:text-[#DDD6CA]">
              <p className="drop-cap">{veil.leadParagraph}</p>

              {veil.bodyParagraphs.map((para, idx) => (
                <p key={idx}>
                  {para.text}
                  {para.noteId && (
                    <button
                      type="button"
                      onClick={() =>
                        setHighlightedNote(highlightedNote === para.noteId ? null : para.noteId!)
                      }
                      aria-label={`Inspect margin note ${para.noteId}`}
                      className={`ml-1 inline-flex min-h-[24px] min-w-[24px] items-center justify-center align-super font-mono-tabular text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C1D24] ${
                        highlightedNote === para.noteId
                          ? 'bg-[#8C1D24] text-[#F8F5EE] dark:bg-[#D98A7A] dark:text-[#141210]'
                          : 'text-[#8C1D24] underline decoration-[#8C1D24]/40 underline-offset-2 hover:text-[#5E1116] dark:text-[#D98A7A]'
                      }`}
                    >
                      [{para.noteId}]
                    </button>
                  )}
                </p>
              ))}
            </div>

            {/* Centered Editorial Pull Quote */}
            <blockquote className="my-8 border-y border-[#D6CEBE] dark:border-[#2E2926] py-6">
              <p className="font-display text-2xl italic leading-snug text-[#1C1917] dark:text-[#F2ECE1] sm:text-3xl">
                “{veil.pullQuote}”
              </p>
              <footer className="mt-3 font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                — {veil.pullQuoteSource}
              </footer>
            </blockquote>

            {/* Contextual Depth 03 Portals (Pull Deeper From This Veil) */}
            {onDiveToChamber && (
              <div className="mb-8">
                <p className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#E08A7B]">
                  Step Into Depth 03 · Follow This Thread Deeper
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {deeperPortals.map((portal) => (
                    <button
                      key={portal.chamber}
                      type="button"
                      onClick={() => onDiveToChamber(portal.chamber)}
                      className="group flex flex-col justify-between border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F2EEE6]/80 dark:bg-[#171413] p-4 text-left transition-colors hover:border-[#8C1D24] dark:hover:border-[#D98A7A] cursor-pointer"
                    >
                      <div>
                        <span className="font-display text-xl font-semibold text-[#1C1917] group-hover:text-[#8C1D24] dark:text-[#F2ECE1] dark:group-hover:text-[#E08A7B]">
                          {portal.label}
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-[#575049] dark:text-[#A89F93]">
                          {portal.detail}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#E08A7B]">
                        Pull Deeper
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Veil Progression Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D6CEBE] dark:border-[#2E2926] pt-6">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#CFC6B4] dark:border-[#36302C] px-4 py-2 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#EFECE5] dark:text-[#EBE5DA] dark:hover:bg-[#1E1A18] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous Veil
              </button>

              <span className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                Layer {currentIndex + 1} of {FOUR_VEILS.length}
              </span>

              <button
                type="button"
                onClick={() => handleStep(1)}
                className="inline-flex min-h-[42px] items-center gap-2 bg-[#8C1D24] px-5 py-2 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Next Veil
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Right Margin Column (30%): Accession Metadata + Scholar's Margin Notes */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F2EEE6] dark:bg-[#191614] p-6">
              <h3 className="font-display text-lg font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                Archival Accession Record
              </h3>
              <dl className="mt-4 divide-y divide-[#DDD5C7] dark:divide-[#2A2522] text-sm">
                {veil.accessionMeta.map((row) => (
                  <div key={row.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                      {row.label}
                    </dt>
                    <dd className="mt-1 font-medium text-[#1C1917] dark:text-[#EBE5DA]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <div className="flex items-baseline justify-between border-b border-[#D6CEBE] dark:border-[#2E2926] pb-2">
                <h3 className="font-display text-lg font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                  Margin Annotations
                </h3>
                <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                  Click [1]–[3] in text
                </span>
              </div>

              <ol className="mt-4 space-y-4">
                {veil.marginNotes.map((note) => {
                  const isActive = highlightedNote === note.id;
                  return (
                    <li
                      key={note.id}
                      onClick={() => setHighlightedNote(isActive ? null : note.id)}
                      className={`cursor-pointer border p-4 transition-colors duration-150 ${
                        isActive
                          ? 'border-[#8C1D24] bg-[#F5ECEA] dark:border-[#D98A7A] dark:bg-[#241917]'
                          : 'border-[#E2DACB] bg-transparent hover:border-[#C5BBA8] dark:border-[#272320] dark:hover:border-[#3D3732]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono-tabular text-xs font-medium text-[#8C1D24] dark:text-[#D98A7A]">
                          [{note.id}] {note.title}
                        </span>
                      </div>
                      <p className="mt-1 font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                        {note.citation}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#36312C] dark:text-[#CEC6BA]">
                        {note.body}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
