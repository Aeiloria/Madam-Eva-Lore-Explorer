import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ArchivalPlate } from './components/ArchivalPlate';
import { ChronologyOfTheMists } from './components/ChronologyOfTheMists';
import { ConspiracyBoardSection } from './components/ConspiracyBoardSection';
import { EditionMatrixSection } from './components/EditionMatrixSection';
import { FluidTimeSection } from './components/FluidTimeSection';
import { FourVeilsSection } from './components/FourVeilsSection';
import { InteractiveTarokkaDraw } from './components/InteractiveTarokkaDraw';
import { TarokkaVerdictSection } from './components/TarokkaVerdictSection';
import {
  VardoFrontPage,
  type DossierSectionId,
} from './components/VardoFrontPage';
import { FOUR_VEILS, HERO_PORTRAIT_PATH, type VeilId } from './data/evaLore';

type ActiveView = 'vardo' | 'dossier';

export default function App() {
  const [view, setView] = useState<ActiveView>('vardo');
  const [activeVeil, setActiveVeil] = useState<VeilId>('zarovan');
  const [candlelightMode, setCandlelightMode] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (candlelightMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [candlelightMode]);

  const navigateToDossier = (sectionId: DossierSectionId = 'top', veilId?: VeilId) => {
    if (veilId) {
      setActiveVeil(veilId);
    }
    const alreadyInDossier = view === 'dossier';
    setView('dossier');

    const scrollNow = () => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (alreadyInDossier) {
      scrollNow();
    } else {
      window.setTimeout(scrollNow, 60);
    }
  };

  const openVardoFrontPage = () => {
    setView('vardo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#1C1917] dark:bg-[#131110] dark:text-[#EBE5DA] transition-colors duration-200">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#D6CEBE] bg-[#F8F5EE]/95 backdrop-blur-sm dark:border-[#2A2522] dark:bg-[#131110]/95">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-element display wordmark */}
          <button
            type="button"
            onClick={openVardoFrontPage}
            className="font-display text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5EFE6] whitespace-nowrap shrink-0 cursor-pointer"
          >
            The Eva Dossier
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-6 text-sm text-[#4B453F] dark:text-[#B5ACA0]"
          >
            <button
              type="button"
              onClick={openVardoFrontPage}
              className={`hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'vardo'
                  ? 'font-medium text-[#8C1D24] dark:text-[#E08A7B] underline'
                  : ''
              }`}
            >
              Vardo
            </button>
            <button
              type="button"
              onClick={() => navigateToDossier('four-veils')}
              className="hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Four Veils
            </button>
            <button
              type="button"
              onClick={() => navigateToDossier('chronology-of-the-mists')}
              className="hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Chronology
            </button>
            <button
              type="button"
              onClick={() => navigateToDossier('bloodline-web')}
              className="hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Bloodline Web
            </button>
            <button
              type="button"
              onClick={() => navigateToDossier('tarokka-draw')}
              className="hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tarokka Draw
            </button>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() =>
                view === 'vardo'
                  ? navigateToDossier('top')
                  : navigateToDossier('tarokka-draw')
              }
              className="min-h-[40px] bg-[#8C1D24] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {view === 'vardo' ? 'Enter Dossier' : 'Draw a Card'}
            </button>
          </div>
        </div>
      </header>

      {view === 'vardo' ? (
        <VardoFrontPage
          onEnterDossier={navigateToDossier}
          candlelightMode={candlelightMode}
          onToggleCandlelight={() => setCandlelightMode((prev) => !prev)}
        />
      ) : (
        <main id="top">
          {/* Exhibition Marquee Hero */}
          <section className="mx-auto max-w-[1200px] px-6 pt-12 pb-10 lg:pt-16 lg:pb-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              {/* Left Curatorial Editorial Column */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                    Monograph Vol. IV · Ravenloft Continuity Archive · Barovian File 755 BC
                  </p>

                  <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#1C1917] dark:text-[#F5EFE6] sm:text-5xl lg:text-[3.6rem]">
                    The Four Veils of Madam Eva
                  </h1>

                  <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-[#3D3732] dark:text-[#D2C9BC]">
                    At first glance, she is merely an elderly fortune-teller in a misty Barovian
                    caravan. Pull a single thread, and you fall through four incompatible—or
                    terrifyingly layered—identities across thirty years of Ravenloft canon.
                  </p>

                  {/* Primary & Secondary Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigateToDossier('four-veils')}
                      className="min-h-[44px] bg-[#1C1917] px-6 py-2.5 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#36312C] dark:bg-[#EBE5DA] dark:text-[#141210] dark:hover:bg-[#D5CEC2] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Explore the Four Veils
                    </button>
                    <button
                      type="button"
                      onClick={openVardoFrontPage}
                      className="min-h-[44px] border border-[#CFC6B4] dark:border-[#36302C] px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#EFECE5] dark:text-[#EBE5DA] dark:hover:bg-[#1E1A18] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Return to Vardo
                    </button>
                  </div>
                </div>

                {/* Concise 4-Veil Quick Index inside Hero Bottom */}
                <div className="mt-10 border-t border-[#D6CEBE] dark:border-[#2A2522] pt-6">
                  <p className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                    Jump Directly to a Continuity Layer
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                    {FOUR_VEILS.map((veil) => (
                      <button
                        key={veil.id}
                        type="button"
                        onClick={() => navigateToDossier('four-veils', veil.id)}
                        className="group text-left py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C1D24]"
                      >
                        <span className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#D98A7A]">
                          {veil.roman}
                        </span>
                        <span className="block font-display text-lg font-semibold text-[#1C1917] group-hover:text-[#8C1D24] dark:text-[#F2ECE1] dark:group-hover:text-[#D98A7A] transition-colors">
                          {veil.indexLabel.replace(/^\d+\.\s/, '')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Museum Exhibition Portrait */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <ArchivalPlate
                  src={HERO_PORTRAIT_PATH}
                  alt="19th-century gothic oil portrait of Madam Eva seated at a candlelit Tarokka table with a tarnished mirror reflecting a younger silhouette"
                  caption="Fig. 1 — Madam Eva at Tser Pool; note the mirror’s younger reflection behind the candle flame. Unattributed study, c. 755 BC."
                  aspectClass="aspect-[3/4]"
                  fallbackTitle="Madam Eva at Tser Pool"
                />
              </div>
            </div>

            {/* Full-Width Archival Utility Strip (Pattern A) */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-[#D6CEBE] dark:border-[#2A2522] py-4 text-xs text-[#575049] dark:text-[#A89F93]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tabular">
                <span>Catalog: RVL-755-EVA</span>
                <span aria-hidden="true">·</span>
                <span>Sources: 2e Vistani · 3e Gazetteers I–V · 3.5e Expedition · 5e Curse of Strahd</span>
                <span aria-hidden="true">·</span>
                <span>Recorded Death: 495 BC (Pending)</span>
              </div>

              <button
                type="button"
                onClick={() => setCandlelightMode((prev) => !prev)}
                aria-pressed={candlelightMode}
                className="inline-flex min-h-[36px] items-center gap-2 border border-[#CFC6B4] dark:border-[#36302C] bg-[#F2EEE6] dark:bg-[#1B1816] px-3 py-1.5 font-mono-tabular text-xs text-[#1C1917] dark:text-[#EBE5DA] transition-colors hover:border-[#8C1D24] dark:hover:border-[#D98A7A] whitespace-nowrap shrink-0 cursor-pointer"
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
          </section>

          {/* Section 01: Layered Four Veils Monograph */}
          <FourVeilsSection activeVeil={activeVeil} onSelectVeil={setActiveVeil} />

          {/* Section 02: Zarovan Fluid Time Paradox Explorer */}
          <FluidTimeSection />

          {/* Section 02B: Vertical Chronology of the Mists */}
          <ChronologyOfTheMists onJumpToVeil={setActiveVeil} />

          {/* Section 03: Azalin Rex's Bloodline & Fane Conspiracy Board */}
          <ConspiracyBoardSection />

          {/* Section 04: Cross-Edition Contradiction Matrix & Reconciliation Theories */}
          <EditionMatrixSection onJumpToVeil={setActiveVeil} />

          {/* Section 05: Interactive Tarokka Draw */}
          <InteractiveTarokkaDraw onJumpToVeil={setActiveVeil} />

          {/* Reader's Margin Ledger */}
          <TarokkaVerdictSection />
        </main>
      )}

      {/* Quiet Archival Footer */}
      <footer className="border-t border-[#D6CEBE] dark:border-[#2A2522] bg-[#F2EEE6] dark:bg-[#171413] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 text-xs text-[#6B6258] dark:text-[#9E9589] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
              The Eva Dossier
            </p>
            <p className="mt-1">
              An unofficial fan monograph cataloging Ravenloft’s four continuities of Madam Eva.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-tabular">
            <button
              type="button"
              onClick={openVardoFrontPage}
              className="hover:text-[#1C1917] dark:hover:text-[#EBE5DA] cursor-pointer"
            >
              Madam Eva’s Vardo
            </button>
            <button
              type="button"
              onClick={() => navigateToDossier('four-veils')}
              className="hover:text-[#1C1917] dark:hover:text-[#EBE5DA] cursor-pointer"
            >
              Veils I–IV
            </button>
            <button
              type="button"
              onClick={() => navigateToDossier('chronology-of-the-mists')}
              className="hover:text-[#1C1917] dark:hover:text-[#EBE5DA] cursor-pointer"
            >
              Chronology of the Mists
            </button>
            <button
              type="button"
              onClick={() => navigateToDossier('bloodline-web')}
              className="hover:text-[#1C1917] dark:hover:text-[#EBE5DA] cursor-pointer"
            >
              Conspiracy Web
            </button>
            <button
              type="button"
              onClick={() => navigateToDossier('tarokka-draw')}
              className="hover:text-[#1C1917] dark:hover:text-[#EBE5DA] cursor-pointer"
            >
              Tarokka Draw
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
