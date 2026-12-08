import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PERCEIVED_AGE_STATES,
  TIMELINE_EVENTS,
  type TimelineEvent,
} from '../data/evaLore';
import type { DeepChamberKey } from './VardoParlorChamber';

type TimeMode = 'linear' | 'fluid';

interface FluidTimeSectionProps {
  onDiveToChamber?: (chamber: DeepChamberKey) => void;
}

export function FluidTimeSection({ onDiveToChamber }: FluidTimeSectionProps) {
  const [timeMode, setTimeMode] = useState<TimeMode>('fluid');
  const [selectedEventId, setSelectedEventId] = useState<string>('murder-495');
  const [perceivedAge, setPerceivedAge] = useState<number>(28);

  const orderedEvents: TimelineEvent[] = useMemo(() => {
    const copy = [...TIMELINE_EVENTS];
    if (timeMode === 'linear') {
      return copy.sort((a, b) => a.numericYear - b.numericYear);
    }
    return copy.sort((a, b) => a.subjectiveOrder - b.subjectiveOrder);
  }, [timeMode]);

  const selectedEvent =
    orderedEvents.find((e) => e.id === selectedEventId) ?? orderedEvents[0];

  const ageProfile = useMemo(() => {
    return (
      PERCEIVED_AGE_STATES.find(
        (state) => perceivedAge >= state.min && perceivedAge <= state.max
      ) ?? PERCEIVED_AGE_STATES[2]
    );
  }, [perceivedAge]);

  return (
    <section id="fluid-time" className="py-8 lg:py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
              Depth 03 · Interactive Chronology · Zarovan Non-Linear Time
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F2ECE1] sm:text-4xl">
              The Fluid Time Paradox
            </h1>
            <p className="mt-2 text-base leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
              Toggle between the mortal Barovian calendar and Madam Eva’s subjective Zarovan path to
              watch her confirmed assassination in 495 BC fold forward into her distant future.
            </p>
          </div>

          <div
            role="group"
            aria-label="Timeline viewing perspective"
            className="flex items-center gap-1 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F8F5EE] dark:bg-[#1E1A18] p-1 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setTimeMode('linear')}
              className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                timeMode === 'linear'
                  ? 'bg-[#1C1917] text-[#F8F5EE] dark:bg-[#EBE5DA] dark:text-[#141210]'
                  : 'text-[#4B453F] hover:text-[#1C1917] dark:text-[#ACA397] dark:hover:text-[#F2ECE1]'
              }`}
            >
              Linear Calendar
            </button>
            <button
              type="button"
              onClick={() => setTimeMode('fluid')}
              className={`min-h-[40px] px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                timeMode === 'fluid'
                  ? 'bg-[#8C1D24] text-[#FBF9F5] dark:bg-[#B83B3B] dark:text-[#FBF9F5]'
                  : 'text-[#4B453F] hover:text-[#1C1917] dark:text-[#ACA397] dark:hover:text-[#F2ECE1]'
              }`}
            >
              Zarovan Fluid Time
            </button>
          </div>
        </div>

        {/* Interactive SVG + Step Track */}
        <div className="mt-10 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F8F5EE] dark:bg-[#131110] p-6 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DACB] dark:border-[#272320] pb-4 text-xs text-[#6B6258] dark:text-[#9E9589]">
            <span className="font-mono-tabular">
              {timeMode === 'linear'
                ? 'Axis: Standard Barovian Reckoning (Pre-History → 755 BC)'
                : 'Axis: Eva’s Subjective Life Path (755 BC loops backward into 495 BC)'}
            </span>
            <span className="font-mono-tabular">
              Select any marker to inspect record
            </span>
          </div>

          {/* Vector Trajectory Diagram */}
          <div className="mt-6 overflow-x-auto">
            <svg
              viewBox="0 0 960 190"
              className="w-full min-w-[680px] h-auto"
              role="img"
              aria-label="Chronological diagram comparing linear Barovian years with Madam Eva's Fluid Time loop"
            >
              {/* Base horizontal rail */}
              <line
                x1="70"
                y1="96"
                x2="890"
                y2="96"
                stroke="currentColor"
                strokeWidth="1.25"
                className="text-[#C8BFA9] dark:text-[#3A342F]"
              />

              {/* Fluid Time Reverse Paradox Arc when in fluid mode */}
              {timeMode === 'fluid' && (
                <g>
                  <path
                    d="M 726 96 C 726 24, 890 24, 890 96"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeDasharray="5 4"
                    className="text-[#8C1D24] dark:text-[#D98A7A]"
                  />
                  <text
                    x="808"
                    y="30"
                    textAnchor="middle"
                    className="fill-[#8C1D24] dark:fill-[#D98A7A] text-[10px] font-mono"
                  >
                    Loops -260 yrs to 495 BC
                  </text>
                </g>
              )}

              {/* Linear Paradox Arc showing 495 BC to 755 BC survival gap */}
              {timeMode === 'linear' && (
                <g>
                  <path
                    d="M 562 96 C 562 28, 890 28, 890 96"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    className="text-[#8C1D24] dark:text-[#D98A7A]"
                  />
                  <text
                    x="726"
                    y="34"
                    textAnchor="middle"
                    className="fill-[#8C1D24] dark:fill-[#D98A7A] text-[10px] font-mono"
                  >
                    +260 yrs alive after recorded murder
                  </text>
                </g>
              )}

              {orderedEvents.map((event, index) => {
                const cx = 70 + index * 164;
                const isSelected = event.id === selectedEvent.id;
                const isMurder = event.id === 'murder-495';

                return (
                  <g
                    key={event.id}
                    onClick={() => setSelectedEventId(event.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedEventId(event.id);
                      }
                    }}
                    aria-label={`${event.barovianYear}: ${event.title}`}
                  >
                    {/* Outer selection ring */}
                    {isSelected && (
                      <circle
                        cx={cx}
                        cy={96}
                        r={15}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="text-[#8C1D24] dark:text-[#D98A7A]"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={96}
                      r={isSelected ? 8 : 6}
                      className={
                        isSelected
                          ? 'fill-[#8C1D24] dark:fill-[#D98A7A]'
                          : isMurder
                          ? 'fill-[#8C1D24]/70 dark:fill-[#D98A7A]/70'
                          : 'fill-[#1C1917] dark:fill-[#EBE5DA]'
                      }
                    />

                    {/* Year label above */}
                    <text
                      x={cx}
                      y={72}
                      textAnchor="middle"
                      className={`text-[11px] font-mono ${
                        isSelected || isMurder
                          ? 'fill-[#8C1D24] dark:fill-[#D98A7A] font-medium'
                          : 'fill-[#575049] dark:fill-[#A39A8E]'
                      }`}
                    >
                      {event.barovianYear}
                    </text>

                    {/* Sequence step below */}
                    <text
                      x={cx}
                      y={128}
                      textAnchor="middle"
                      className="fill-[#1C1917] dark:fill-[#EBE5DA] text-[12px] font-serif"
                    >
                      {event.title.length > 22
                        ? `${event.title.slice(0, 21)}…`
                        : event.title}
                    </text>
                    <text
                      x={cx}
                      y={147}
                      textAnchor="middle"
                      className="fill-[#6B6258] dark:fill-[#9E9589] text-[10px] font-mono"
                    >
                      {timeMode === 'fluid' ? `Step 0${index + 1}` : event.eraTag}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Chronology Detail Card */}
          <div className="mt-6 grid grid-cols-1 gap-8 border-t border-[#E2DACB] dark:border-[#272320] pt-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                <span className="text-[#8C1D24] dark:text-[#D98A7A] font-medium">
                  {selectedEvent.barovianYear}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedEvent.eraTag}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedEvent.keyFigures}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                {selectedEvent.title}
              </h3>
              <p className="mt-3 max-w-[66ch] text-base leading-relaxed text-[#292524] dark:text-[#DDD6CA]">
                {timeMode === 'linear'
                  ? selectedEvent.linearSummary
                  : selectedEvent.fluidSummary}
              </p>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E2DACB] dark:border-[#272320] pt-4 lg:pt-0 lg:pl-6">
              <p className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                Temporal Reading Note
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
                {selectedEvent.id === 'murder-495'
                  ? 'In Linear Calendar mode, 495 BC sits in the middle of Barovian history. Switch to Zarovan Fluid Time and it shifts to the final node—Eva’s death is still ahead of her.'
                  : 'Compare both perspectives above: mortal chroniclers see scattered centuries, whereas a Manusa seer experiences memory and prophecy as adjacent rooms.'}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Perceived Age Simulator ("She is as old as she feels") */}
        <div className="mt-8 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F8F5EE] dark:bg-[#131110] p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                Zarovan Mechanism · Fluid Time Resonance
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                “She Is As Old As She Feels”
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
                Slide Madam Eva’s subjective emotional age to observe how Fluid Time alters her
                physical bearing—and which Ravenloft power attempts to exploit it.
              </p>

              <div className="mt-6">
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="eva-age-slider"
                    className="text-sm font-medium text-[#1C1917] dark:text-[#EBE5DA]"
                  >
                    Subjective Age
                  </label>
                  <span className="font-mono-tabular text-lg font-medium text-[#8C1D24] dark:text-[#D98A7A]">
                    {perceivedAge >= 89 ? 'Ageless' : `${perceivedAge} yrs`}
                  </span>
                </div>
                <input
                  id="eva-age-slider"
                  type="range"
                  min={18}
                  max={100}
                  value={perceivedAge}
                  onChange={(e) => setPerceivedAge(Number(e.target.value))}
                  className="mt-3 w-full accent-[#8C1D24] dark:accent-[#D98A7A] cursor-pointer"
                />
                <div className="mt-1.5 flex justify-between font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                  <span>18 · Youth</span>
                  <span>50 · Matriarch</span>
                  <span>80 · Seer</span>
                  <span>Unbound</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[#E2DACB] dark:border-[#272320] pt-6 lg:pt-0 lg:pl-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                  {ageProfile.label}
                </h4>
                <span className="font-mono-tabular text-xs text-[#8C1D24] dark:text-[#D98A7A]">
                  Faction Trigger: {ageProfile.activeFaction}
                </span>
              </div>

              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                    Witness Observation
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#292524] dark:text-[#DDD6CA]">
                    {ageProfile.witnessImpression}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                    Canonical Consequence
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
                    {ageProfile.loreNote}
                  </dd>
                </div>
              </dl>
            </div>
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
                onClick={() => onDiveToChamber('chronology')}
                className="inline-flex min-h-[40px] items-center gap-2 border border-[#CFC6B4] dark:border-[#36302C] px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#EFECE5] dark:text-[#EBE5DA] dark:hover:bg-[#1E1A18] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Inspect 495 BC vs. 755 BC Chronology
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onDiveToChamber('bloodline')}
                className="inline-flex min-h-[40px] items-center gap-2 bg-[#8C1D24] px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Enter Azalin’s Bloodline Web
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
