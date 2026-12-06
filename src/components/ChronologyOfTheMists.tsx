import { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, Check, ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import type { VeilId } from '../data/evaLore';

type ChronologyCategory = 'all' | 'birth' | 'death-paradox' | 'encounter';
type ChronologyOrder = 'barovian' | 'fluid';
type EditionKey = '2e' | '3e' | '3.5e' | '5e';

interface SourceTooltipInfo {
  shortName: string;
  fullTitle: string;
  editionYear: string;
  roleInCanon: string;
}

interface ChronologyRecord {
  id: string;
  yearLabel: string;
  barovianOrder: number;
  fluidOrder: number;
  category: Exclude<ChronologyCategory, 'all'>;
  categoryLabel: string;
  markerTag?: string;
  title: string;
  edition: string;
  editions: EditionKey[];
  veilLink: VeilId;
  summary: string;
  conflictDetail: string;
  citation: string;
  sourceTooltip: SourceTooltipInfo;
}

const CHRONOLOGY_RECORDS: ChronologyRecord[] = [
  {
    id: 'epoch-zarovan-origin',
    yearLabel: 'Pre-History',
    barovianOrder: 1,
    fluidOrder: 1,
    category: 'birth',
    categoryLabel: 'Birth Epoch I · Mythic Origin',
    title: 'The War for All Time & Manusa Awakening',
    edition: '2e Van Richten’s Guide to the Vistani',
    editions: ['2e'],
    veilLink: 'zarovan',
    summary:
      'Before the Demiplane of Dread coalesces, the Manusa tasque—forebears of the Zarovan tribe—pry the secret of non-linear temporal navigation directly from the gods.',
    conflictDetail:
      'Places Madam Eva’s lineage in primordial myth outside ordinary Barovian genealogy, conflicting with 5e’s mortal birth to King Barov in the fourth century BC.',
    citation: 'Van Richten’s Guide to the Vistani (1995)',
    sourceTooltip: {
      shortName: 'Van Richten’s Guide to the Vistani',
      fullTitle: 'Van Richten’s Guide to the Vistani (TSR)',
      editionYear: 'AD&D 2nd Edition · 1995',
      roleInCanon:
        'Foundational 2e lore treatise that defines the three Vistani tasques and hints that the Manusa—specifically the Zarovan tribe—stole temporal sight during the mythic War for All Time.',
    },
  },
  {
    id: 'epoch-fane-hag',
    yearLabel: 'c. 300 BC',
    barovianOrder: 2,
    fluidOrder: 2,
    category: 'birth',
    categoryLabel: 'Birth Epoch II · Pre-Strahd Antiquity',
    title: 'Annis Hag Sovereign of the Forest Fane',
    edition: '3.5e Expedition to Castle Ravenloft',
    editions: ['3.5e'],
    veilLink: 'fane',
    summary:
      'Decades before Strahd von Zarovich conquers the valley, Madam Eva already exists as an ancient Annis Hag guarding the sacred Forest Fane alongside the Drowned Lady (Swamp Fane) and Baba Zelenna (Mountain Fane).',
    conflictDetail:
      'Requires Eva to predate King Barov’s conquest as a monstrous fey entity—directly contradicting both her 5e birth as Strahd’s younger half-sister and her 2e/3e Zarovan bloodline.',
    citation: 'Expedition to Castle Ravenloft (2006), Ch. 3',
    sourceTooltip: {
      shortName: 'Expedition to Castle Ravenloft',
      fullTitle: 'Expedition to Castle Ravenloft (Wizards of the Coast)',
      editionYear: 'D&D 3.5 Edition · 2006',
      roleInCanon:
        'Standalone 3.5e campaign remake of the original I6 module that introduces Barovia’s three ancient Wilderness Fanes and recasts Madam Eva as a disguised Annis Hag predating Strahd.',
    },
  },
  {
    id: 'epoch-katarina-birth',
    yearLabel: 'c. 325 BC',
    barovianOrder: 3,
    fluidOrder: 3,
    category: 'birth',
    categoryLabel: 'Birth Epoch III · Royal Lineage',
    title: 'Secret Birth of Katarina von Zarovich',
    edition: '5e Curse of Strahd',
    editions: ['5e'],
    veilLink: 'katarina',
    summary:
      'King Barov von Zarovich sires a secret daughter upon a Vistani woman. Raised outside the royal succession as Katarina, she later enters Castle Ravenloft disguised as a humble castle maid.',
    conflictDetail:
      'Makes Eva younger than Strahd and born of mortal royal blood—irreconcilable with the pre-Strahd Forest Fane Annis Hag unless Fluid Time folded her backward across history.',
    citation: 'Curse of Strahd (2016), Appendix D',
    sourceTooltip: {
      shortName: 'Curse of Strahd',
      fullTitle: 'Curse of Strahd (Wizards of the Coast)',
      editionYear: 'D&D 5th Edition · 2016',
      roleInCanon:
        'Fifth Edition’s flagship gothic horror hardcover; Appendix D reinvents Madam Eva as Katarina, Strahd’s illegitimate half-sister born of King Barov and a Vistani woman.',
    },
  },
  {
    id: 'pact-mother-night',
    yearLabel: '351 BC',
    barovianOrder: 4,
    fluidOrder: 4,
    category: 'encounter',
    categoryLabel: 'Ageless Pact · Sundering of Barovia',
    title: 'Massacre at Ravenloft & Mother Night’s Bargain',
    edition: '5e Curse of Strahd',
    editions: ['5e'],
    veilLink: 'katarina',
    summary:
      'Following the bloodshed of Sergei and Tatyana’s wedding that drags Barovia into the Mists, Katarina flees the castle and trades her youth to Mother Night for ageless foresight—later declining the Dark Powers’ offer to become Darklord.',
    conflictDetail:
      'Attributes Eva’s aged visage and centuries-long survival to a divine pact rather than Zarovan Fluid Time or hag shapeshifting.',
    citation: 'Curse of Strahd (2016), p. 233',
    sourceTooltip: {
      shortName: 'Curse of Strahd',
      fullTitle: 'Curse of Strahd — Appendix D (p. 233)',
      editionYear: 'D&D 5th Edition · 2016',
      roleInCanon:
        'Details Katarina’s flight from Castle Ravenloft, her pact exchanging youth for foresight with Mother Night, and the Dark Powers’ verdict that she is worthy to replace Strahd as Darklord.',
    },
  },
  {
    id: 'murder-495-bc',
    yearLabel: '495 BC',
    barovianOrder: 5,
    fluidOrder: 7,
    category: 'death-paradox',
    categoryLabel: 'Recorded Death · Temporal Paradox',
    markerTag: '495 BC Murder Event',
    title: 'Assassination by Jacqueline Montarri',
    edition: '3e Ravenloft Gazetteer I',
    editions: ['3e'],
    veilLink: 'zarovan',
    summary:
      'Barovian historical records confirm that the cursed thief Jacqueline Montarri murders Madam Eva in 495 BC. Yet Eva does not vanish from history—because under Zarovan Fluid Time, she has not yet lived forward to the distant day when she will loop back to die here.',
    conflictDetail:
      'Creates the famous 260-year temporal inversion: on the mortal calendar Eva is already dead in 495 BC, yet she remains demonstrably alive and active during the 755 BC encounter.',
    citation: 'Ravenloft Gazetteer I (2002), Barovia Chronology',
    sourceTooltip: {
      shortName: 'Gazetteer I',
      fullTitle: 'Ravenloft Gazetteer Volume I (Arthaus / Sword & Sorcery)',
      editionYear: 'D&D 3rd Edition · 2002',
      roleInCanon:
        'First volume of the acclaimed 3e regional guides written in-character by “S.” Establishes Zarovan Fluid Time (“as old as she feels”) and records Jacqueline Montarri’s 495 BC murder as Eva’s future fate.',
    },
  },
  {
    id: 'malocchio-invidia',
    yearLabel: 'c. 740 BC',
    barovianOrder: 6,
    fluidOrder: 5,
    category: 'encounter',
    categoryLabel: 'Core Intervention · Dukkar Bloodline',
    title: 'Trapping Malocchio Aderre Inside Invidia',
    edition: '3e Ravenloft Gazetteer IV',
    editions: ['3e'],
    veilLink: 'dukkar',
    summary:
      'Nearly two and a half centuries after her recorded 495 BC murder, Madam Eva personally intervenes to halt the Gentleman Caller’s half-fiend son—implied to be her own descendant—sealing Malocchio behind Invidia’s borders before he can teleport more Darklords out of Ravenloft.',
    conflictDetail:
      'Proves Eva’s active, living agency across the wider Core 245 years after Jacqueline Montarri supposedly ended her life.',
    citation: 'Ravenloft Gazetteer IV (2003), Invidia Dossier',
    sourceTooltip: {
      shortName: 'Gazetteer IV',
      fullTitle: 'Ravenloft Gazetteer Volume IV (Arthaus / Sword & Sorcery)',
      editionYear: 'D&D 3rd Edition · 2003',
      roleInCanon:
        'Covers the domain of Invidia and unravels the Dukkar bloodline—revealing how Malocchio Aderre could eject Darklords from Ravenloft until Madam Eva intervened to confine him.',
    },
  },
  {
    id: 'encounter-755-bc',
    yearLabel: '755 BC',
    barovianOrder: 7,
    fluidOrder: 6,
    category: 'death-paradox',
    categoryLabel: 'Living Encounter · Present Day',
    markerTag: '755 BC Encounter',
    title: 'The Tser Pool Reading & Azalin’s Secret Dossier',
    edition: '3e Gazetteer I–V · 5e Curse of Strahd Present',
    editions: ['3e', '5e'],
    veilLink: 'dukkar',
    summary:
      'Fully alive 260 years past her recorded grave, Madam Eva presides over her candlelit Tarokka table at Tser Pool—guiding outlanders against Strahd while the Gentleman Caller schemes to make her feel young again and Azalin Rex’s unwitting investigator (“S”) secretly maps her bloodline.',
    conflictDetail:
      'Stands directly opposite the 495 BC Murder Event: in linear time it is an impossible posthumous sighting; in Fluid Time it is the penultimate chapter before Eva eventually travels backward to 495 BC.',
    citation: 'Ravenloft Gazetteer I (755 BC) · Curse of Strahd',
    sourceTooltip: {
      shortName: 'Gazetteer I–V & Curse of Strahd',
      fullTitle: 'Ravenloft Gazetteers I–V (2002–2004) & Curse of Strahd (2016)',
      editionYear: '3e & 5e Present-Day Convergence',
      roleInCanon:
        'Anchors the living Tser Pool encounter across editions: in the Gazetteers Azalin Rex uses “S” to map the Caller’s plot to rejuvenate Eva, while 5e places her reading the Tarokka for adventurers.',
    },
  },
];

const FILTER_TABS: Array<{ id: ChronologyCategory; label: string }> = [
  { id: 'all', label: 'All Epochs (7)' },
  { id: 'birth', label: 'Birth Epochs (3)' },
  { id: 'death-paradox', label: '495 BC vs. 755 BC' },
  { id: 'encounter', label: 'Pacts & Actions' },
];

const EDITION_OPTIONS: Array<{ key: EditionKey; label: string; subtitle: string }> = [
  { key: '2e', label: '2e', subtitle: 'Vistani Myth' },
  { key: '3e', label: '3e', subtitle: 'Gazetteers' },
  { key: '3.5e', label: '3.5e', subtitle: 'Forest Fane' },
  { key: '5e', label: '5e', subtitle: 'Katarina' },
];

const ALL_EDITIONS_ON: Record<EditionKey, boolean> = {
  '2e': true,
  '3e': true,
  '3.5e': true,
  '5e': true,
};

interface ChronologyOfTheMistsProps {
  onJumpToVeil: (veil: VeilId) => void;
}

export function ChronologyOfTheMists({ onJumpToVeil }: ChronologyOfTheMistsProps) {
  const [filter, setFilter] = useState<ChronologyCategory>('all');
  const [orderMode, setOrderMode] = useState<ChronologyOrder>('barovian');
  const [expandedId, setExpandedId] = useState<string>('murder-495-bc');
  const [activeTooltipId, setActiveTooltipId] = useState<string | null>(null);
  const [activeEditions, setActiveEditions] = useState<Record<EditionKey, boolean>>(
    ALL_EDITIONS_ON
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  const allEditionsEnabled = EDITION_OPTIONS.every((opt) => activeEditions[opt.key]);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const toggleEdition = (key: EditionKey) => {
    setActiveEditions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const resetAllFilters = () => {
    setFilter('all');
    setActiveEditions(ALL_EDITIONS_ON);
    setSearchQuery('');
  };

  const visibleRecords = useMemo(() => {
    const filtered = CHRONOLOGY_RECORDS.filter((record) => {
      const matchesCategory = filter === 'all' || record.category === filter;
      const matchesEdition = record.editions.some((ed) => activeEditions[ed]);
      if (!matchesCategory || !matchesEdition) return false;
      if (!normalizedQuery) return true;

      const searchableText = [
        record.yearLabel,
        record.categoryLabel,
        record.markerTag ?? '',
        record.title,
        record.edition,
        record.summary,
        record.conflictDetail,
        record.citation,
        record.sourceTooltip.shortName,
        record.sourceTooltip.fullTitle,
        record.sourceTooltip.editionYear,
        record.sourceTooltip.roleInCanon,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });

    return [...filtered].sort((a, b) =>
      orderMode === 'barovian'
        ? a.barovianOrder - b.barovianOrder
        : a.fluidOrder - b.fluidOrder
    );
  }, [filter, orderMode, activeEditions, normalizedQuery]);

  const jumpToRecord = (recordId: string) => {
    const target = CHRONOLOGY_RECORDS.find((r) => r.id === recordId);
    setFilter('all');
    setSearchQuery('');
    if (target) {
      setActiveEditions((prev) => {
        const next = { ...prev };
        target.editions.forEach((ed) => {
          next[ed] = true;
        });
        return next;
      });
    }
    setExpandedId(recordId);
    setTimeout(() => {
      document
        .getElementById(`chronology-item-${recordId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 30);
  };

  return (
    <section
      id="chronology-of-the-mists"
      className="border-t border-[#D6CEBE] dark:border-[#2A2522] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Heading & Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
              Section 02B · Vertical Archival Ledger · Birth Epochs &amp; Death Paradox
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F2ECE1] sm:text-4xl">
              Chronology of the Mists
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
              A vertical record of Madam Eva’s three conflicting birth epochs alongside the
              impossible 260-year span separating her confirmed 495 BC murder from her living
              755 BC encounter at Tser Pool. Hover any timeline node or source label to inspect
              its publication provenance.
            </p>
          </div>

          <div
            role="group"
            aria-label="Vertical timeline sequence order"
            className="flex items-center gap-1 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#EFECE5] dark:bg-[#1B1816] p-1 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setOrderMode('barovian')}
              className={`min-h-[40px] px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                orderMode === 'barovian'
                  ? 'bg-[#1C1917] text-[#F8F5EE] dark:bg-[#EBE5DA] dark:text-[#141210]'
                  : 'text-[#4B453F] hover:text-[#1C1917] dark:text-[#ACA397] dark:hover:text-[#F2ECE1]'
              }`}
            >
              Barovian Calendar
            </button>
            <button
              type="button"
              onClick={() => setOrderMode('fluid')}
              className={`min-h-[40px] px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                orderMode === 'fluid'
                  ? 'bg-[#8C1D24] text-[#FBF9F5] dark:bg-[#B83B3B] dark:text-[#FBF9F5]'
                  : 'text-[#4B453F] hover:text-[#1C1917] dark:text-[#ACA397] dark:hover:text-[#F2ECE1]'
              }`}
            >
              Eva’s Personal Order
            </button>
          </div>
        </div>

        {/* Archival Keyword Search Bar */}
        <div className="mt-8">
          <label
            htmlFor="chronology-search"
            className="sr-only"
          >
            Search Chronology of the Mists by event, lore note, or source title
          </label>
          <div className="relative flex items-center border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F2EEE6]/70 dark:bg-[#181513] focus-within:border-[#8C1D24] dark:focus-within:border-[#D98A7A] transition-colors">
            <Search
              className="pointer-events-none ml-4 h-4 w-4 text-[#6B6258] dark:text-[#9E9589] shrink-0"
              aria-hidden="true"
            />
            <input
              id="chronology-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events, lore notes, or source titles (e.g., Montarri, Forest Fane, Gazetteer I, Mother Night)..."
              className="min-h-[46px] w-full bg-transparent px-3.5 py-2.5 text-sm text-[#1C1917] dark:text-[#F2ECE1] placeholder:text-[#786E63] dark:placeholder:text-[#8E8579] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear timeline search"
                className="mr-2 inline-flex min-h-[36px] items-center gap-1 px-2.5 py-1 font-mono-tabular text-xs text-[#6B6258] hover:text-[#1C1917] dark:text-[#9E9589] dark:hover:text-[#F2ECE1] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Direct Comparison Anchor: 495 BC Murder Event vs. 755 BC Encounter */}
        <div className="mt-8 grid grid-cols-1 gap-px border border-[#D6CEBE] dark:border-[#2E2926] bg-[#D6CEBE] dark:bg-[#2E2926] md:grid-cols-2">
          <button
            type="button"
            onClick={() => jumpToRecord('murder-495-bc')}
            className="group text-left bg-[#F5ECEA] dark:bg-[#1E1615] p-6 transition-colors hover:bg-[#EFE2DF] dark:hover:bg-[#261B19] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8C1D24]"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono-tabular text-xs font-medium text-[#8C1D24] dark:text-[#E08A7B]">
                495 BC Murder Event
              </span>
              <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                Recorded Death · Gazetteer I
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F5EFE6]">
              Killed by Jacqueline Montarri
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3D3732] dark:text-[#D2C9BC]">
              Confirmed in Barovian annals as Madam Eva’s death—yet on her Zarovan timeline this
              murder has not yet occurred.
            </p>
          </button>

          <button
            type="button"
            onClick={() => jumpToRecord('encounter-755-bc')}
            className="group text-left bg-[#F2EEE6] dark:bg-[#181614] p-6 transition-colors hover:bg-[#EAE4D8] dark:hover:bg-[#201D1A] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8C1D24]"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono-tabular text-xs font-medium text-[#1B4332] dark:text-[#86B89C]">
                755 BC Encounter
              </span>
              <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                +260 Years Later · Living Sighting
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F5EFE6]">
              Alive at Tser Pool Reading the Tarokka
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3D3732] dark:text-[#D2C9BC]">
              Encountered alive by travelers, pursued by the Gentleman Caller, and charted by
              Azalin Rex’s spy two and a half centuries after her recorded grave.
            </p>
          </button>
        </div>

        {/* Filter Bar + Edition Reality Toggles */}
        <div className="mt-8 space-y-4 border-b border-[#D6CEBE] dark:border-[#2E2926] pb-5">
          {/* Edition Show/Hide Toggles */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589] mr-1">
                Filter by Edition:
              </span>
              {EDITION_OPTIONS.map((ed) => {
                const isOn = activeEditions[ed.key];
                return (
                  <button
                    key={ed.key}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => toggleEdition(ed.key)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D24] ${
                      isOn
                        ? 'border-[#8C1D24] bg-[#8C1D24] text-[#FBF9F5] dark:border-[#B83B3B] dark:bg-[#B83B3B] dark:text-[#FBF9F5]'
                        : 'border-[#D6CEBE] bg-transparent text-[#6B6258] line-through decoration-[#6B6258]/60 hover:border-[#9E9589] hover:text-[#1C1917] dark:border-[#2E2926] dark:text-[#8E8579] dark:hover:text-[#EBE5DA]'
                    }`}
                  >
                    {isOn && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                    <span className="font-mono-tabular">{ed.label}</span>
                    <span className={isOn ? 'opacity-85' : 'opacity-70'}>
                      · {ed.subtitle}
                    </span>
                  </button>
                );
              })}

              {!allEditionsEnabled && (
                <button
                  type="button"
                  onClick={() => setActiveEditions(ALL_EDITIONS_ON)}
                  className="min-h-[38px] px-2.5 py-1.5 text-xs font-medium text-[#8C1D24] underline underline-offset-4 hover:text-[#631217] dark:text-[#D98A7A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Show All Editions
                </button>
              )}
            </div>

            <span className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589] whitespace-nowrap shrink-0">
              Showing {visibleRecords.length} of {CHRONOLOGY_RECORDS.length} events
              {normalizedQuery ? ` for “${searchQuery.trim()}”` : ''}
            </span>
          </div>

          {/* Category Filter Tabs + Sequence Note */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter Chronology of the Mists entries"
              className="flex flex-wrap items-center gap-1"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border ${
                      isSelected
                        ? 'border-[#1C1917] bg-[#1C1917] text-[#F8F5EE] dark:border-[#EBE5DA] dark:bg-[#EBE5DA] dark:text-[#141210]'
                        : 'border-[#D6CEBE] bg-transparent text-[#4B453F] hover:border-[#9E9589] hover:text-[#1C1917] dark:border-[#2E2926] dark:text-[#ACA397] dark:hover:text-[#F2ECE1]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
              {orderMode === 'barovian'
                ? 'Order: Mortal Calendar (495 BC appears before 755 BC)'
                : 'Order: Fluid Time (495 BC Murder moves below 755 BC Encounter)'}
            </p>
          </div>
        </div>

        {/* Vertical Timeline Spine or Clean Empty State */}
        {visibleRecords.length === 0 ? (
          <div className="mt-10 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F2EEE6]/60 dark:bg-[#171413] p-10 text-center">
            <p className="font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
              No Chronology Entries Match These Filters
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#575049] dark:text-[#A89F93]">
              {normalizedQuery
                ? `No events, lore notes, or source titles matched “${searchQuery.trim()}” under your current edition and category filters.`
                : 'Enable one or more sourcebook editions (2e, 3e, 3.5e, or 5e) or broaden your category filter to restore Madam Eva’s timeline.'}
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 min-h-[40px] bg-[#1C1917] px-5 py-2 text-xs font-medium text-[#F8F5EE] transition-colors hover:bg-[#36312C] dark:bg-[#EBE5DA] dark:text-[#141210] dark:hover:bg-[#D5CEC2] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        ) : (
        <div className="relative mt-10">
          {/* Continuous vertical hairline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[19px] sm:left-[136px] w-px bg-[#CFC6B4] dark:bg-[#322C28]"
          />

          <ol className="space-y-8">
            {visibleRecords.map((record, index) => {
              const isExpanded = expandedId === record.id;
              const isMurder = record.id === 'murder-495-bc';
              const isEncounter = record.id === 'encounter-755-bc';
              const isParadoxPair = isMurder || isEncounter;
              const isTooltipOpen = activeTooltipId === record.id;
              const tooltipDomId = `source-tooltip-${record.id}`;

              return (
                <li
                  key={record.id}
                  id={`chronology-item-${record.id}`}
                  className="relative grid grid-cols-[40px_1fr] sm:grid-cols-[120px_34px_1fr] gap-x-3 sm:gap-x-4 items-start"
                >
                  {/* Column 1 (Desktop): Tabular Year */}
                  <div className="hidden sm:block pt-3 text-right">
                    <span
                      className={`block font-mono-tabular text-sm font-medium ${
                        isMurder
                          ? 'text-[#8C1D24] dark:text-[#E08A7B]'
                          : isEncounter
                          ? 'text-[#1B4332] dark:text-[#86B89C]'
                          : 'text-[#1C1917] dark:text-[#EBE5DA]'
                      }`}
                    >
                      {record.yearLabel}
                    </span>
                    <span className="mt-0.5 block font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                      {orderMode === 'fluid'
                        ? `Eva Step 0${record.fluidOrder}`
                        : `Entry 0${index + 1}`}
                    </span>
                  </div>

                  {/* Column 2: Timeline Spine Node (also triggers source tooltip on hover/focus) */}
                  <div className="relative z-10 flex justify-center pt-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? '' : record.id)
                      }
                      onMouseEnter={() => setActiveTooltipId(record.id)}
                      onMouseLeave={() =>
                        setActiveTooltipId((curr) =>
                          curr === record.id ? null : curr
                        )
                      }
                      onFocus={() => setActiveTooltipId(record.id)}
                      onBlur={() =>
                        setActiveTooltipId((curr) =>
                          curr === record.id ? null : curr
                        )
                      }
                      aria-describedby={isTooltipOpen ? tooltipDomId : undefined}
                      aria-label={`Toggle details for ${record.yearLabel} ${record.title} (${record.sourceTooltip.shortName})`}
                      className={`flex h-4 w-4 items-center justify-center transition-transform duration-150 hover:scale-125 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D24] ${
                        isMurder
                          ? 'rotate-45 bg-[#8C1D24] dark:bg-[#D97A6B]'
                          : isEncounter
                          ? 'rotate-45 bg-[#1B4332] dark:bg-[#7BB092]'
                          : record.category === 'birth'
                          ? 'rounded-full border-2 border-[#1C1917] bg-[#F8F5EE] dark:border-[#EBE5DA] dark:bg-[#131110]'
                          : 'rounded-full bg-[#6B6258] dark:bg-[#9E9589]'
                      }`}
                    />
                  </div>

                  {/* Column 3: Archival Event Panel */}
                  <div
                    className={`relative border transition-colors duration-150 ${
                      isMurder
                        ? 'border-[#8C1D24]/50 bg-[#F5ECEA]/85 dark:border-[#D98A7A]/45 dark:bg-[#211716]'
                        : isEncounter
                        ? 'border-[#1B4332]/45 bg-[#EDF2EE]/70 dark:border-[#7BB092]/40 dark:bg-[#151D19]'
                        : 'border-[#D6CEBE] bg-[#F8F5EE] dark:border-[#2E2926] dark:bg-[#161312]'
                    }`}
                  >
                    <div className="p-5 sm:p-6">
                      {/* Header Metadata Row with Interactive Source Material Tooltip */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                          <span className="sm:hidden font-medium text-[#1C1917] dark:text-[#F2ECE1]">
                            {record.yearLabel}
                          </span>
                          <span className="sm:hidden" aria-hidden="true">
                            ·
                          </span>
                          {record.markerTag && (
                            <>
                              <span
                                className={`font-medium ${
                                  isMurder
                                    ? 'text-[#8C1D24] dark:text-[#E08A7B]'
                                    : 'text-[#1B4332] dark:text-[#86B89C]'
                                }`}
                              >
                                {record.markerTag}
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span>{record.categoryLabel}</span>
                          <span aria-hidden="true">·</span>

                          {/* Interactive Source Material Tooltip Trigger */}
                          <span
                            className="relative inline-flex items-center"
                            onMouseEnter={() => setActiveTooltipId(record.id)}
                            onMouseLeave={() =>
                              setActiveTooltipId((curr) =>
                                curr === record.id ? null : curr
                              )
                            }
                          >
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveTooltipId((curr) =>
                                  curr === record.id ? null : record.id
                                );
                              }}
                              onFocus={() => setActiveTooltipId(record.id)}
                              onBlur={() =>
                                setActiveTooltipId((curr) =>
                                  curr === record.id ? null : curr
                                )
                              }
                              aria-describedby={isTooltipOpen ? tooltipDomId : undefined}
                              className="inline-flex items-center gap-1.5 text-[#1C1917] dark:text-[#EBE5DA] underline decoration-dotted decoration-[#8C1D24]/70 dark:decoration-[#D98A7A]/70 underline-offset-4 hover:text-[#8C1D24] dark:hover:text-[#D98A7A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D24]"
                            >
                              <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Source: {record.sourceTooltip.shortName}</span>
                            </button>

                            {/* Interactive Archival Source Tooltip */}
                            <div
                              id={tooltipDomId}
                              role="tooltip"
                              className={`pointer-events-none absolute left-0 bottom-full z-30 mb-2.5 w-[min(340px,82vw)] border border-[#36302C] bg-[#1C1917] p-4 text-left text-[#F5EFE6] shadow-lg transition-all duration-150 dark:border-[#D6CEBE]/40 dark:bg-[#231F1D] dark:text-[#F5EFE6] ${
                                isTooltipOpen
                                  ? 'opacity-100 translate-y-0'
                                  : 'opacity-0 translate-y-1'
                              }`}
                            >
                              <p className="font-mono-tabular text-[11px] text-[#E08A7B]">
                                {record.sourceTooltip.editionYear}
                              </p>
                              <p className="mt-1 font-display text-lg font-semibold leading-snug text-[#FBF9F5]">
                                {record.sourceTooltip.fullTitle}
                              </p>
                              <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#DDD6CA]">
                                {record.sourceTooltip.roleInCanon}
                              </p>
                            </div>
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? '' : record.id)
                          }
                          aria-expanded={isExpanded}
                          aria-label={
                            isExpanded
                              ? `Collapse notes for ${record.title}`
                              : `Expand notes for ${record.title}`
                          }
                          className="inline-flex h-8 w-8 items-center justify-center text-[#6B6258] hover:text-[#1C1917] dark:text-[#9E9589] dark:hover:text-[#F2ECE1] shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C1D24]"
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? '' : record.id)}
                        className="mt-2 block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D24]"
                      >
                        <h3 className="font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F5EFE6]">
                          {record.title}
                        </h3>

                        <p className="mt-2 max-w-[68ch] text-sm sm:text-base leading-relaxed text-[#292524] dark:text-[#DDD6CA]">
                          {record.summary}
                        </p>
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-[#DDD5C7] dark:border-[#2B2623] px-5 sm:px-6 py-4 bg-[#F2EEE6]/70 dark:bg-[#131110]/70">
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
                          <div className="lg:col-span-8">
                            <p className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#D98A7A]">
                              {isParadoxPair
                                ? '495 BC / 755 BC Paradox Analysis'
                                : 'Continuity Contradiction Note'}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-[#3D3732] dark:text-[#CFC7BB]">
                              {record.conflictDetail}
                            </p>
                          </div>

                          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-2">
                            <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                              {record.citation}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                onJumpToVeil(record.veilLink);
                                document
                                  .getElementById('four-veils')
                                  ?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#8C1D24] hover:underline underline-offset-4 dark:text-[#D98A7A] whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Inspect Full Veil Monograph
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        )}
      </div>
    </section>
  );
}
