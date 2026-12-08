import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  EDITION_MATRIX,
  RECONCILIATION_THEORIES,
  type VeilId,
} from '../data/evaLore';
import type { DeepChamberKey } from './VardoParlorChamber';

interface EditionMatrixSectionProps {
  onJumpToVeil: (veil: VeilId) => void;
  onDiveToChamber?: (chamber: DeepChamberKey) => void;
}

export function EditionMatrixSection({
  onJumpToVeil,
  onDiveToChamber,
}: EditionMatrixSectionProps) {
  const [selectedTheoryId, setSelectedTheoryId] = useState<string>(
    RECONCILIATION_THEORIES[0].id
  );
  const [focusedColumn, setFocusedColumn] = useState<VeilId | null>(null);

  const activeTheory =
    RECONCILIATION_THEORIES.find((t) => t.id === selectedTheoryId) ??
    RECONCILIATION_THEORIES[0];

  const columns: Array<{ id: VeilId; header: string; year: string }> = [
    { id: 'zarovan', header: '2e / 3e Zarovan', year: '1995–2002' },
    { id: 'dukkar', header: '3e Gazetteers', year: '2002–2004' },
    { id: 'fane', header: '3.5e Expedition', year: '2006' },
    { id: 'katarina', header: '5e Curse of Strahd', year: '2016' },
  ];

  return (
    <section id="edition-matrix" className="py-8 lg:py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
            Depth 03 · Comparative Canon · Four Editions Side by Side
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F2ECE1] sm:text-4xl">
            The Continuity Contradiction Matrix
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
            Click any edition column header to isolate its canonical record—or open its full
            monograph layer directly.
          </p>
        </div>

        {/* Clean Archival Comparison Table */}
        <div className="mt-8 overflow-x-auto border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F8F5EE] dark:bg-[#131110]">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#D6CEBE] dark:border-[#2E2926] bg-[#EFECE5] dark:bg-[#1B1816]">
                <th
                  scope="col"
                  className="w-[18%] px-5 py-4 font-mono-tabular text-xs font-medium text-[#575049] dark:text-[#A39A8E]"
                >
                  Archival Aspect
                </th>
                {columns.map((col) => {
                  const isFocused = focusedColumn === col.id;
                  return (
                    <th key={col.id} scope="col" className="w-[20.5%] px-5 py-4 align-top">
                      <button
                        type="button"
                        onClick={() =>
                          setFocusedColumn(isFocused ? null : col.id)
                        }
                        className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C1D24]"
                      >
                        <span
                          className={`block font-display text-lg font-semibold transition-colors ${
                            isFocused
                              ? 'text-[#8C1D24] dark:text-[#D98A7A]'
                              : 'text-[#1C1917] group-hover:text-[#8C1D24] dark:text-[#F2ECE1] dark:group-hover:text-[#D98A7A]'
                          }`}
                        >
                          {col.header}
                        </span>
                        <span className="mt-0.5 block font-mono-tabular text-[11px] font-normal text-[#6B6258] dark:text-[#9E9589]">
                          {col.year}
                        </span>
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2DACB] dark:divide-[#272320]">
              {EDITION_MATRIX.map((row) => (
                <tr key={row.dimension}>
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-medium text-[#1C1917] dark:text-[#F2ECE1]"
                  >
                    {row.dimension}
                  </th>
                  <td
                    className={`px-5 py-4 align-top leading-relaxed transition-opacity ${
                      focusedColumn && focusedColumn !== 'zarovan'
                        ? 'opacity-40'
                        : 'text-[#36312C] dark:text-[#D6CFC3]'
                    }`}
                  >
                    {row.zarovan2e3e}
                  </td>
                  <td
                    className={`px-5 py-4 align-top leading-relaxed transition-opacity ${
                      focusedColumn && focusedColumn !== 'dukkar'
                        ? 'opacity-40'
                        : 'text-[#36312C] dark:text-[#D6CFC3]'
                    }`}
                  >
                    {row.gazetteerDukkar}
                  </td>
                  <td
                    className={`px-5 py-4 align-top leading-relaxed transition-opacity ${
                      focusedColumn && focusedColumn !== 'fane'
                        ? 'opacity-40'
                        : 'text-[#36312C] dark:text-[#D6CFC3]'
                    }`}
                  >
                    {row.expedition35e}
                  </td>
                  <td
                    className={`px-5 py-4 align-top leading-relaxed transition-opacity ${
                      focusedColumn && focusedColumn !== 'katarina'
                        ? 'opacity-40'
                        : 'text-[#36312C] dark:text-[#D6CFC3]'
                    }`}
                  >
                    {row.curseOfStrahd5e}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {focusedColumn && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F8F5EE] dark:bg-[#131110] px-5 py-3 text-sm">
            <span className="text-[#4B453F] dark:text-[#B8AFA3]">
              Highlighting{' '}
              <strong className="text-[#1C1917] dark:text-[#F2ECE1]">
                {columns.find((c) => c.id === focusedColumn)?.header}
              </strong>{' '}
              column across all canonical dimensions.
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onJumpToVeil(focusedColumn)}
                className="text-xs font-medium text-[#8C1D24] underline underline-offset-4 hover:text-[#631217] dark:text-[#D98A7A] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Step Into Veil Monograph
              </button>
              <button
                type="button"
                onClick={() => setFocusedColumn(null)}
                className="text-xs text-[#6B6258] hover:text-[#1C1917] dark:text-[#9E9589] dark:hover:text-[#EBE5DA] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Show All Columns
              </button>
            </div>
          </div>
        )}

        {/* Reconciliation Lens Selector */}
        <div className="mt-12 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F8F5EE] dark:bg-[#131110] p-6 lg:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-[#E2DACB] dark:border-[#272320] pb-6">
            <div>
              <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                Curatorial Synthesis · Resolving the Contradictions
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                Three Ways to Reconcile Madam Eva
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Choose a canon reconciliation theory"
              className="flex flex-wrap items-center gap-1 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#EFECE5] dark:bg-[#1B1816] p-1"
            >
              {RECONCILIATION_THEORIES.map((theory, idx) => {
                const active = theory.id === activeTheory.id;
                return (
                  <button
                    key={theory.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTheoryId(theory.id)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-[#F8F5EE] dark:bg-[#EBE5DA] dark:text-[#141210]'
                        : 'text-[#4B453F] hover:text-[#1C1917] dark:text-[#ACA397] dark:hover:text-[#F2ECE1]'
                    }`}
                  >
                    Theory 0{idx + 1}: {theory.id === 'one-being' ? 'Unification' : theory.id === 'fractured-mists' ? 'Domain Echoes' : 'Mirage'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h4 className="font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                {activeTheory.title}
              </h4>
              <p className="mt-1 text-sm italic text-[#8C1D24] dark:text-[#D98A7A]">
                {activeTheory.tagline}
              </p>
              <p className="mt-4 max-w-[66ch] text-base leading-[1.75] text-[#292524] dark:text-[#DDD6CA]">
                {activeTheory.explanation}
              </p>
            </div>

            <dl className="lg:col-span-5 space-y-5 border-t lg:border-t-0 lg:border-l border-[#E2DACB] dark:border-[#272320] pt-5 lg:pt-0 lg:pl-7 text-sm">
              <div>
                <dt className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                  Campaign & Lore Utility
                </dt>
                <dd className="mt-1.5 leading-relaxed text-[#292524] dark:text-[#DDD6CA]">
                  {activeTheory.tableImpact}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#D98A7A]">
                  Remaining Paradox Knot
                </dt>
                <dd className="mt-1.5 leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
                  {activeTheory.unresolvedKnot}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {onDiveToChamber && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6CEBE] dark:border-[#2E2926] pt-6">
            <span className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
              Continue Deeper Inside the Vardo
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onDiveToChamber('tarokka')}
                className="inline-flex min-h-[40px] items-center gap-2 border border-[#CFC6B4] dark:border-[#36302C] px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#EFECE5] dark:text-[#EBE5DA] dark:hover:bg-[#1E1A18] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sit for a Tarokka Draw
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onDiveToChamber('verdict')}
                className="inline-flex min-h-[40px] items-center gap-2 bg-[#8C1D24] px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Enter the Inner Sanctum
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
