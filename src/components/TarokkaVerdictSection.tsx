import { useState, type FormEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import { FOUR_VEILS, type VeilId } from '../data/evaLore';

interface ArchivalEntry {
  id: string;
  veilId: VeilId;
  note: string;
}

interface TarokkaVerdictSectionProps {
  onReturnParlor?: () => void;
  onReturnVardo?: () => void;
}

export function TarokkaVerdictSection({
  onReturnParlor,
  onReturnVardo,
}: TarokkaVerdictSectionProps) {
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
    <section id="reader-verdict" className="py-8 lg:py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F8F5EE] dark:bg-[#131110] p-6 lg:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono-tabular text-xs text-[#8C1D24] dark:text-[#E08A7B]">
                Depth 04 · The Inner Sanctum · Reader’s Continuity Verdict
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold text-[#1C1917] dark:text-[#F2ECE1] sm:text-4xl">
                Which Rabbit Hole Broke Your Brain First?
              </h1>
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
                          ? 'border-[#8C1D24] bg-[#F5ECEA] dark:border-[#D98A7A] dark:bg-[#231917]'
                          : 'border-[#D6CEBE] bg-[#F2EEE6]/50 hover:border-[#ABA08E] dark:border-[#2C2724] dark:bg-[#181513] dark:hover:border-[#49423C]'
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
                  className="w-full border border-[#CFC6B4] dark:border-[#36302C] bg-[#F8F5EE] dark:bg-[#181513] px-4 py-3 text-sm text-[#1C1917] dark:text-[#EBE5DA] placeholder:text-[#8C8378] focus:border-[#8C1D24] focus:outline-none dark:focus:border-[#D98A7A]"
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

            <div className="lg:col-span-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#D6CEBE] dark:border-[#2E2926] pt-8 lg:pt-0 lg:pl-10">
              <div>
                <p className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#D98A7A]">
                  Selected Rabbit Hole · {verdictVeil.era}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                  {verdictVeil.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#292524] dark:text-[#DDD6CA]">
                  {verdictVeil.brainMeltSummary}
                </p>

                <div className="mt-6 border-t border-[#D6CEBE] dark:border-[#2E2926] pt-5">
                  <div className="flex items-baseline justify-between">
                    <h4 className="font-display text-lg font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                      Archival Ledger Notes
                    </h4>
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
                          className="border border-[#DDD5C7] dark:border-[#2A2522] bg-[#F2EEE6]/70 dark:bg-[#181513] p-4"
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

              {(onReturnParlor || onReturnVardo) && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6CEBE] dark:border-[#2E2926] pt-5">
                  {onReturnParlor && (
                    <button
                      type="button"
                      onClick={onReturnParlor}
                      className="inline-flex min-h-[40px] items-center gap-2 border border-[#CFC6B4] dark:border-[#36302C] px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#EFECE5] dark:text-[#EBE5DA] dark:hover:bg-[#1E1A18] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Back to Eva’s Table
                    </button>
                  )}
                  {onReturnVardo && (
                    <button
                      type="button"
                      onClick={onReturnVardo}
                      className="min-h-[40px] text-xs font-mono-tabular text-[#8C1D24] hover:underline underline-offset-4 dark:text-[#E08A7B] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Step Outside Into the Mist
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
