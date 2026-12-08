import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ChevronRight, ExternalLink, Moon, Sun } from 'lucide-react';
import { AmbientSoundscapePlayer } from './components/AmbientSoundscapePlayer';
import { ChronologyOfTheMists } from './components/ChronologyOfTheMists';
import { ConspiracyBoardSection } from './components/ConspiracyBoardSection';
import { EditionMatrixSection } from './components/EditionMatrixSection';
import { FluidTimeSection } from './components/FluidTimeSection';
import { FourVeilsSection } from './components/FourVeilsSection';
import { InteractiveTarokkaDraw } from './components/InteractiveTarokkaDraw';
import { TarokkaVerdictSection } from './components/TarokkaVerdictSection';
import { VardoFrontPage } from './components/VardoFrontPage';
import {
  VardoParlorChamber,
  type DeepChamberKey,
} from './components/VardoParlorChamber';
import type { VeilId } from './data/evaLore';

type DepthNode =
  | { kind: 'vardo'; key: string; label: string; depthLevel: 0 }
  | { kind: 'parlor'; key: string; label: string; depthLevel: 1 }
  | { kind: 'veil'; key: string; label: string; depthLevel: 2; veilId: VeilId }
  | {
      kind: 'chamber';
      key: string;
      label: string;
      depthLevel: 3;
      chamber: Exclude<DeepChamberKey, 'verdict'>;
    }
  | { kind: 'verdict'; key: string; label: string; depthLevel: 4 };

const VEIL_LABELS: Record<VeilId, string> = {
  zarovan: 'Veil I · Zarovan',
  dukkar: 'Veil II · Dukkar',
  fane: 'Veil III · Forest Fane',
  katarina: 'Veil IV · Katarina',
};

const CHAMBER_LABELS: Record<Exclude<DeepChamberKey, 'verdict'>, string> = {
  'fluid-time': 'Fluid Time',
  chronology: 'Chronology of the Mists',
  bloodline: 'Bloodline Web',
  matrix: 'Edition Matrix',
  tarokka: 'Tarokka Draw',
};

const VARDO_NODE: DepthNode = {
  kind: 'vardo',
  key: 'vardo',
  label: 'Vardo Exterior',
  depthLevel: 0,
};

const PARLOR_NODE: DepthNode = {
  kind: 'parlor',
  key: 'parlor',
  label: 'Eva’s Parlor',
  depthLevel: 1,
};

function makeVeilNode(veilId: VeilId): DepthNode {
  return {
    kind: 'veil',
    key: `veil-${veilId}`,
    label: VEIL_LABELS[veilId],
    depthLevel: 2,
    veilId,
  };
}

function makeChamberNode(chamber: DeepChamberKey): DepthNode {
  if (chamber === 'verdict') {
    return {
      kind: 'verdict',
      key: 'verdict',
      label: 'Inner Sanctum',
      depthLevel: 4,
    };
  }
  return {
    kind: 'chamber',
    key: `chamber-${chamber}`,
    label: CHAMBER_LABELS[chamber],
    depthLevel: 3,
    chamber,
  };
}

function getInitialStack(): DepthNode[] {
  if (typeof window === 'undefined') return [VARDO_NODE];
  const params = new URLSearchParams(window.location.search);
  const depthParam = params.get('depth') || params.get('view');

  if (depthParam === 'parlor' || depthParam === 'inside') {
    return [VARDO_NODE, PARLOR_NODE];
  }
  if (
    depthParam === 'zarovan' ||
    depthParam === 'dukkar' ||
    depthParam === 'fane' ||
    depthParam === 'katarina'
  ) {
    return [VARDO_NODE, PARLOR_NODE, makeVeilNode(depthParam)];
  }
  if (
    depthParam === 'fluid-time' ||
    depthParam === 'chronology' ||
    depthParam === 'bloodline' ||
    depthParam === 'matrix' ||
    depthParam === 'tarokka'
  ) {
    return [VARDO_NODE, PARLOR_NODE, makeChamberNode(depthParam)];
  }
  if (depthParam === 'verdict') {
    return [VARDO_NODE, PARLOR_NODE, makeChamberNode('verdict')];
  }
  return [VARDO_NODE];
}

function getDepthQueryValue(node: DepthNode): string | null {
  switch (node.kind) {
    case 'vardo':
      return null;
    case 'parlor':
      return 'parlor';
    case 'veil':
      return node.veilId;
    case 'chamber':
      return node.chamber;
    case 'verdict':
      return 'verdict';
  }
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [stack, setStack] = useState<DepthNode[]>(getInitialStack);
  const [direction, setDirection] = useState<'in' | 'out'>('in');
  const [candlelightMode, setCandlelightMode] = useState<boolean>(false);

  const currentNode = stack[stack.length - 1] ?? VARDO_NODE;

  useEffect(() => {
    const root = document.documentElement;
    if (candlelightMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [candlelightMode]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.delete('view');
    const q = getDepthQueryValue(currentNode);
    if (q) {
      nextUrl.searchParams.set('depth', q);
    } else {
      nextUrl.searchParams.delete('depth');
    }
    window.history.replaceState({}, '', nextUrl.toString());
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentNode]);

  const pushDeeper = (nextNode: DepthNode) => {
    setDirection('in');
    setStack((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.key === nextNode.key) return prev;

      // Ensure parlor sits between vardo and deeper layers so stepping back feels spatial
      if (prev.length === 1 && nextNode.depthLevel >= 2) {
        return [VARDO_NODE, PARLOR_NODE, nextNode];
      }

      // If switching between sibling veils at Depth 2, replace top cleanly while still zooming in
      if (last && last.kind === 'veil' && nextNode.kind === 'veil') {
        return [...prev.slice(0, -1), nextNode];
      }

      // Avoid duplicate cycles in stack
      const existingIdx = prev.findIndex((n) => n.key === nextNode.key);
      if (existingIdx !== -1) {
        setDirection('out');
        return prev.slice(0, existingIdx + 1);
      }

      // Keep breadcrumb trail clean at max 5 nodes
      const trimmed = prev.length >= 5 ? [...prev.slice(0, 2), prev[prev.length - 1]] : prev;
      return [...trimmed, nextNode];
    });
  };

  const stepBackOut = () => {
    if (stack.length <= 1) return;
    setDirection('out');
    setStack((prev) => prev.slice(0, -1));
  };

  const jumpToBreadcrumb = (index: number) => {
    if (index >= stack.length - 1) return;
    setDirection('out');
    setStack((prev) => prev.slice(0, index + 1));
  };

  const returnToVardo = () => {
    if (currentNode.kind === 'vardo') return;
    setDirection('out');
    setStack([VARDO_NODE]);
  };

  const returnToParlor = () => {
    if (currentNode.kind === 'parlor') return;
    setDirection(currentNode.depthLevel > 1 ? 'out' : 'in');
    setStack([VARDO_NODE, PARLOR_NODE]);
  };

  const handleDiveToVeil = (veilId: VeilId) => {
    pushDeeper(makeVeilNode(veilId));
  };

  const handleDiveToChamber = (chamber: DeepChamberKey) => {
    pushDeeper(makeChamberNode(chamber));
  };

  const handleHeaderPrimaryAction = () => {
    if (currentNode.kind === 'vardo') {
      pushDeeper(PARLOR_NODE);
    } else if (currentNode.kind === 'parlor') {
      handleDiveToVeil('zarovan');
    } else if (currentNode.kind === 'veil') {
      const nextByVeil: Record<VeilId, DeepChamberKey> = {
        zarovan: 'fluid-time',
        dukkar: 'bloodline',
        fane: 'matrix',
        katarina: 'tarokka',
      };
      handleDiveToChamber(nextByVeil[currentNode.veilId]);
    } else if (currentNode.kind === 'chamber') {
      handleDiveToChamber('verdict');
    } else {
      returnToVardo();
    }
  };

  const primaryActionLabel =
    currentNode.kind === 'vardo'
      ? 'Step Inside'
      : currentNode.kind === 'verdict'
      ? 'Step Outside'
      : 'Pull Deeper';

  const currentQuery = getDepthQueryValue(currentNode);
  const currentTabHref = currentQuery ? `?depth=${currentQuery}` : '?';

  const motionInitial = prefersReducedMotion
    ? { opacity: 0 }
    : direction === 'in'
    ? { opacity: 0, scale: 0.94 }
    : { opacity: 0, scale: 1.05 };

  const motionExit = prefersReducedMotion
    ? { opacity: 0 }
    : direction === 'in'
    ? { opacity: 0, scale: 1.05 }
    : { opacity: 0, scale: 0.94 };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#1C1917] dark:bg-[#131110] dark:text-[#EBE5DA] transition-colors duration-200 overflow-x-clip">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#D6CEBE] bg-[#F8F5EE]/95 backdrop-blur-sm dark:border-[#2A2522] dark:bg-[#131110]/95">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-element display wordmark */}
          <button
            type="button"
            onClick={returnToVardo}
            className="font-display text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5EFE6] whitespace-nowrap shrink-0 cursor-pointer"
          >
            The Eva Dossier
          </button>

          {/* Zone 2: 5 concise single-line depth portals */}
          <nav
            aria-label="Depth chambers"
            className="hidden md:flex items-center gap-6 text-sm text-[#4B453F] dark:text-[#B5ACA0]"
          >
            <button
              type="button"
              onClick={returnToVardo}
              className={`hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentNode.kind === 'vardo'
                  ? 'font-medium text-[#8C1D24] dark:text-[#E08A7B] underline'
                  : ''
              }`}
            >
              Vardo
            </button>
            <button
              type="button"
              onClick={returnToParlor}
              className={`hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentNode.kind === 'parlor' || currentNode.kind === 'veil'
                  ? 'font-medium text-[#8C1D24] dark:text-[#E08A7B] underline'
                  : ''
              }`}
            >
              Parlor
            </button>
            <button
              type="button"
              onClick={() => handleDiveToChamber('chronology')}
              className={`hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentNode.kind === 'chamber' && currentNode.chamber === 'chronology'
                  ? 'font-medium text-[#8C1D24] dark:text-[#E08A7B] underline'
                  : ''
              }`}
            >
              Chronology
            </button>
            <button
              type="button"
              onClick={() => handleDiveToChamber('bloodline')}
              className={`hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentNode.kind === 'chamber' && currentNode.chamber === 'bloodline'
                  ? 'font-medium text-[#8C1D24] dark:text-[#E08A7B] underline'
                  : ''
              }`}
            >
              Bloodline
            </button>
            <button
              type="button"
              onClick={() => handleDiveToChamber('tarokka')}
              className={`hover:text-[#1C1917] hover:underline underline-offset-4 dark:hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentNode.kind === 'chamber' && currentNode.chamber === 'tarokka'
                  ? 'font-medium text-[#8C1D24] dark:text-[#E08A7B] underline'
                  : ''
              }`}
            >
              Tarokka
            </button>
          </nav>

          {/* Zone 3: Single contextual depth CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleHeaderPrimaryAction}
              className="min-h-[40px] bg-[#8C1D24] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {primaryActionLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Spatial Depth Trail & Reading Surface Ribbon */}
      <div className="border-b border-[#E2DACB] bg-[#F2EEE6]/80 dark:border-[#24201D] dark:bg-[#171413]/90">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            {stack.length > 1 && (
              <button
                type="button"
                onClick={stepBackOut}
                className="inline-flex min-h-[32px] items-center gap-1.5 border border-[#CFC6B4] dark:border-[#36302C] bg-[#F8F5EE] dark:bg-[#1C1816] px-2.5 py-1 font-mono-tabular text-[11px] font-medium text-[#1C1917] hover:border-[#8C1D24] dark:text-[#EBE5DA] dark:hover:border-[#D98A7A] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Step Back Out
              </button>
            )}

            <nav aria-label="Depth breadcrumb trail" className="flex flex-wrap items-center gap-1 font-mono-tabular text-[11px]">
              {stack.map((node, idx) => {
                const isLast = idx === stack.length - 1;
                return (
                  <span key={`${node.key}-${idx}`} className="inline-flex items-center gap-1">
                    {idx > 0 && (
                      <ChevronRight
                        className="h-3 w-3 text-[#9A9084] dark:text-[#6B6258]"
                        aria-hidden="true"
                      />
                    )}
                    {isLast ? (
                      <span className="font-medium text-[#8C1D24] dark:text-[#E08A7B]">
                        {node.label}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => jumpToBreadcrumb(idx)}
                        className="text-[#575049] hover:text-[#1C1917] hover:underline underline-offset-4 dark:text-[#A39A8E] dark:hover:text-[#F2ECE1] cursor-pointer"
                      >
                        {node.label}
                      </button>
                    )}
                  </span>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
              Depth 0{currentNode.depthLevel} / 04
            </span>

            {currentNode.kind !== 'vardo' && (
              <a
                href={currentTabHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tabular text-[11px] text-[#575049] hover:text-[#8C1D24] dark:text-[#A39A8E] dark:hover:text-[#E08A7B] whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                New Tab
              </a>
            )}

            <button
              type="button"
              onClick={() => setCandlelightMode((prev) => !prev)}
              aria-pressed={candlelightMode}
              className="inline-flex min-h-[32px] items-center gap-1.5 border border-[#CFC6B4] dark:border-[#36302C] bg-[#F8F5EE] dark:bg-[#1C1816] px-2.5 py-1 font-mono-tabular text-[11px] text-[#1C1917] dark:text-[#EBE5DA] transition-colors hover:border-[#8C1D24] dark:hover:border-[#D98A7A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {candlelightMode ? (
                <>
                  <Sun className="h-3 w-3" aria-hidden="true" />
                  Archival Paper
                </>
              ) : (
                <>
                  <Moon className="h-3 w-3" aria-hidden="true" />
                  Candlelight
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Z-Depth Chamber Viewport Stage */}
      <main className="flex-1 pb-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentNode.key}
            initial={motionInitial}
            animate={{ opacity: 1, scale: 1 }}
            exit={motionExit}
            transition={{
              duration: prefersReducedMotion ? 0.12 : 0.34,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ transformOrigin: 'center top' }}
          >
            {currentNode.kind === 'vardo' && (
              <VardoFrontPage
                onEnterParlor={() => pushDeeper(PARLOR_NODE)}
                onEnterTarokka={() => handleDiveToChamber('tarokka')}
              />
            )}

            {currentNode.kind === 'parlor' && (
              <VardoParlorChamber
                onDiveToVeil={handleDiveToVeil}
                onDiveToChamber={handleDiveToChamber}
              />
            )}

            {currentNode.kind === 'veil' && (
              <FourVeilsSection
                activeVeil={currentNode.veilId}
                onSelectVeil={handleDiveToVeil}
                onDiveToChamber={handleDiveToChamber}
              />
            )}

            {currentNode.kind === 'chamber' &&
              currentNode.chamber === 'fluid-time' && (
                <FluidTimeSection onDiveToChamber={handleDiveToChamber} />
              )}

            {currentNode.kind === 'chamber' &&
              currentNode.chamber === 'chronology' && (
                <ChronologyOfTheMists onJumpToVeil={handleDiveToVeil} />
              )}

            {currentNode.kind === 'chamber' &&
              currentNode.chamber === 'bloodline' && (
                <ConspiracyBoardSection onDiveToChamber={handleDiveToChamber} />
              )}

            {currentNode.kind === 'chamber' &&
              currentNode.chamber === 'matrix' && (
                <EditionMatrixSection
                  onJumpToVeil={handleDiveToVeil}
                  onDiveToChamber={handleDiveToChamber}
                />
              )}

            {currentNode.kind === 'chamber' &&
              currentNode.chamber === 'tarokka' && (
                <InteractiveTarokkaDraw
                  onJumpToVeil={handleDiveToVeil}
                  onDiveToChamber={handleDiveToChamber}
                />
              )}

            {currentNode.kind === 'verdict' && (
              <TarokkaVerdictSection
                onReturnParlor={returnToParlor}
                onReturnVardo={returnToVardo}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Ravenloft Ambient Soundscape Player */}
      <AmbientSoundscapePlayer isInsideVardo={currentNode.depthLevel >= 1} />
    </div>
  );
}
