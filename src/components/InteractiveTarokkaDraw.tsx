import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Shuffle, Sparkles } from 'lucide-react';
import type { VeilId } from '../data/evaLore';

type ContinuitySelection = 'random' | VeilId;

interface ContinuityTarokkaCard {
  id: string;
  name: string;
  roman: string;
  suit: string;
  motif:
    | 'hourglass'
    | 'rose'
    | 'oak'
    | 'crown'
    | 'blade'
    | 'mist'
    | 'moon'
    | 'raven'
    | 'mirror'
    | 'key'
    | 'skull'
    | 'eye';
  inscription: string;
  readingNote: string;
}

interface ContinuityDeckConfig {
  id: VeilId;
  label: string;
  shortLabel: string;
  veilRoman: string;
  sourceLabel: string;
  synthesisHeadline: string;
  synthesisTemplate: (cardNames: string[]) => string;
  cards: ContinuityTarokkaCard[];
}

const CONTINUITY_DECKS: Record<VeilId, ContinuityDeckConfig> = {
  zarovan: {
    id: 'zarovan',
    label: '2e / 3e Zarovan Fluid Time',
    shortLabel: 'Zarovan Time',
    veilRoman: 'Veil I',
    sourceLabel: 'Van Richten’s Guide to the Vistani · Gazetteer I',
    synthesisHeadline: 'A Non-Linear Prophecy Outside Mortal Reckoning',
    synthesisTemplate: ([c1, c2, c3]) =>
      `Through ${c1}, ${c2}, and ${c3}, the Zarovan spread bends causality into a spiral: Madam Eva speaks from 755 BC while her confirmed assassination by Jacqueline Montarri in 495 BC still awaits her ahead.`,
    cards: [
      {
        id: 'z-hourglass',
        name: 'The Reversed Hourglass',
        roman: 'I',
        suit: 'High Deck · Time',
        motif: 'hourglass',
        inscription: '“She is as old as she feels, never as old as the calendar claims.”',
        readingNote:
          'Reveals Zarovan Fluid Time: grief bows her shoulders into a crone, while a surge of memory can restore youth within a single evening.',
      },
      {
        id: 'z-blade',
        name: 'The Assassin of 495 BC',
        roman: 'II',
        suit: 'High Deck · Fate',
        motif: 'blade',
        inscription: '“Jacqueline Montarri already struck a blow that has not yet landed.”',
        readingNote:
          'Points to the central paradox of Gazetteer I: Eva will one day in her distant future die more than two and a half centuries ago.',
      },
      {
        id: 'z-eye',
        name: 'The War for All Time',
        roman: 'III',
        suit: 'High Deck · Myth',
        motif: 'eye',
        inscription: '“A secret pried from divine hands—and regretted by the gods ever since.”',
        readingNote:
          'Echoes Van Richten’s Guide to the Vistani, tracing Manusa time-sight back to a primordial struggle before the Mists closed.',
      },
      {
        id: 'z-mist',
        name: 'The Unbound Wagon',
        roman: 'IV',
        suit: 'Stars · Passage',
        motif: 'mist',
        inscription: '“Borders lock Darklords in stone, yet part like smoke for the Zarovan.”',
        readingNote:
          'Marks the Zarovan tasque’s eerie immunity to domain closures, moving obliquely through both geography and centuries.',
      },
      {
        id: 'z-mirror',
        name: 'The Shifting Reflection',
        roman: 'V',
        suit: 'Glyphs · Memory',
        motif: 'mirror',
        inscription: '“Two travelers leave the same tent describing two different women.”',
        readingNote:
          'Explains why Barovian chroniclers cannot agree on Eva’s face, age, or era—her reflection shifts with emotional gravity.',
      },
      {
        id: 'z-raven',
        name: 'The Watcher at Tser Pool',
        roman: 'VI',
        suit: 'High Deck · Seer',
        motif: 'raven',
        inscription: '“She remembers the ending of your journey as clearly as her own funeral.”',
        readingNote:
          'Anchors her living presence in 755 BC, reading fortunes for travelers while quietly awaiting her backward step into 495 BC.',
      },
    ],
  },
  dukkar: {
    id: 'dukkar',
    label: '3e Dukkar & Gentleman Caller',
    shortLabel: 'Dukkar Plot',
    veilRoman: 'Veil II',
    sourceLabel: 'Ravenloft Gazetteers I–V · Carnival',
    synthesisHeadline: 'A Shadow War Over Reality-Breaking Blood',
    synthesisTemplate: ([c1, c2, c3]) =>
      `Drawn together, ${c1}, ${c2}, and ${c3} expose the Core’s deadliest bloodline intrigue: an incubus trying to rejuvenate Madam Eva to sire the ultimate Dukkar while Azalin Rex charts every branch in secret.`,
    cards: [
      {
        id: 'd-rose',
        name: 'The Gentleman Caller',
        roman: 'I',
        suit: 'High Deck · Tempter',
        motif: 'rose',
        inscription: '“Make the matriarch feel young again, and the prison walls will shatter.”',
        readingNote:
          'Unmasks the incubus who lured Isolde into the Mists—now plotting to exploit Eva’s Fluid Time to conceive a Mist-breaking heir.',
      },
      {
        id: 'd-key',
        name: 'The Dukkar Key',
        roman: 'II',
        suit: 'High Deck · Bloodline',
        motif: 'key',
        inscription: '“Fiendish blood wed to Zarovan sight can punch straight out of Dread.”',
        readingNote:
          'Names the prophesied half-fiend male Vistani capable of tearing through the borders of the Demiplane of Dread.',
      },
      {
        id: 'd-skull',
        name: 'Malocchio in Chains',
        roman: 'III',
        suit: 'Swords · Invidia',
        motif: 'skull',
        inscription: '“He tore Darklords out of Ravenloft until his ancestor locked the door.”',
        readingNote:
          'Recalls Malocchio Aderre—implied to be Eva’s own descendant—whom Madam Eva personally outmaneuvered and trapped inside Invidia.',
      },
      {
        id: 'd-eye',
        name: 'Azalin’s Unwitting Quill',
        roman: 'IV',
        suit: 'Glyphs · Darkon',
        motif: 'eye',
        inscription: '“Five volumes of travelogue, all written for a lich-king’s bloodline map.”',
        readingNote:
          'Reveals the Gazetteer framing twist: Azalin Rex covertly used investigator “S” to chart Madam Eva’s lineage and the Caller’s spawn.',
      },
      {
        id: 'd-moon',
        name: 'Isolde’s Warning',
        roman: 'V',
        suit: 'Stars · Carnival',
        motif: 'moon',
        inscription: '“An angel trapped among freaks still hunts the smile that damned her.”',
        readingNote:
          'Connects the wandering Carnival to Tser Pool through their shared fiendish adversary, the Gentleman Caller.',
      },
      {
        id: 'd-mirror',
        name: 'The Stolen Youth',
        roman: 'VI',
        suit: 'High Deck · Gambit',
        motif: 'mirror',
        inscription: '“Desire is a sharper weapon than steel against a Zarovan raunie.”',
        readingNote:
          'Highlights the fatal vulnerability of Fluid Time: if the Caller makes Eva feel young, her body obeys—opening the door to his endgame.',
      },
    ],
  },
  fane: {
    id: 'fane',
    label: '3.5e Forest Fane Annis Hag',
    shortLabel: 'Forest Fane',
    veilRoman: 'Veil III',
    sourceLabel: 'Expedition to Castle Ravenloft (2006)',
    synthesisHeadline: 'An Ancient Wilderness Coven Beneath the Shawl',
    synthesisTemplate: ([c1, c2, c3]) =>
      `With ${c1}, ${c2}, and ${c3} turned face-up, the fortune-teller’s glamour thins: Madam Eva stands revealed as the pre-Strahd Annis Hag of Barovia’s Forest Fane, sister to the Swamp and Mountain guardians.`,
    cards: [
      {
        id: 'f-oak',
        name: 'The Forest Fane',
        roman: 'I',
        suit: 'High Deck · Sanctuary',
        motif: 'oak',
        inscription: '“Standing stones older than Castle Ravenloft remember their true mistress.”',
        readingNote:
          'Marks the primeval forest shrine bound to Madam Eva long before Strahd von Zarovich ever crossed the Balinok Mountains.',
      },
      {
        id: 'f-blade',
        name: 'Iron Beneath Silk',
        roman: 'II',
        suit: 'Swords · Disguise',
        motif: 'blade',
        inscription: '“Look past the bangles and shawl to see towering height and iron claws.”',
        readingNote:
          'Exposes 3.5e’s sharpest curveball: beneath her Vistani elder illusion, Madam Eva is literally an Annis Hag.',
      },
      {
        id: 'f-mist',
        name: 'The Drowned Lady',
        roman: 'III',
        suit: 'Stars · Swamp Fane',
        motif: 'mist',
        inscription: '“In the stagnant reeds waits the Sea Hag who shares the oldest pact.”',
        readingNote:
          'Names Eva’s sister guardian of the Swamp Fane, completing the wilderness power triangle Strahd later corrupted.',
      },
      {
        id: 'f-raven',
        name: 'Baba Zelenna’s Crag',
        roman: 'IV',
        suit: 'Glyphs · Mountain Fane',
        motif: 'raven',
        inscription: '“High in the mist-choked peaks, the Green Hag keeps the third stone.”',
        readingNote:
          'Invokes Baba Zelenna, third keeper of Barovia’s ancient Fanes prior to the von Zarovich conquest.',
      },
      {
        id: 'f-crown',
        name: 'The Usurped Land',
        roman: 'V',
        suit: 'High Deck · Strahd',
        motif: 'crown',
        inscription: '“He stole the valley’s pulse by twisting three altars to his will.”',
        readingNote:
          'Explains why the Forest Fane hag aids mortal intruders: reconsecrating the Fanes strips Strahd of his stolen dominion over Barovia.',
      },
      {
        id: 'f-skull',
        name: 'The Primeval Bargain',
        roman: 'VI',
        suit: 'Coins · Antiquity',
        motif: 'skull',
        inscription: '“Before kings drew maps, the woods demanded blood and obedience.”',
        readingNote:
          'Strips away romantic folklore, recasting Eva as a terrifying ancient predator playing a patient centuries-long game.',
      },
    ],
  },
  katarina: {
    id: 'katarina',
    label: '5e Katarina of Castle Ravenloft',
    shortLabel: '5e Katarina',
    veilRoman: 'Veil IV',
    sourceLabel: 'Curse of Strahd (2016), Appendix D',
    synthesisHeadline: 'Royal Blood, Mother Night, and a Declined Throne',
    synthesisTemplate: ([c1, c2, c3]) =>
      `Together, ${c1}, ${c2}, and ${c3} trace 5e’s intimate tragedy: Katarina, secret daughter of King Barov, traded her youth to Mother Night and refused the Dark Powers’ offer to claim her brother’s throne.`,
    cards: [
      {
        id: 'k-moon',
        name: 'Mother Night’s Price',
        roman: 'I',
        suit: 'High Deck · Pact',
        motif: 'moon',
        inscription: '“She gave her youth to the dark goddess so she might outlive a curse.”',
        readingNote:
          'Explains Katarina’s ageless crone form in Curse of Strahd—paid willingly to Mother Night in exchange for prophetic foresight.',
      },
      {
        id: 'k-crown',
        name: 'The Declined Throne',
        roman: 'II',
        suit: 'High Deck · Darklord',
        motif: 'crown',
        inscription: '“Even the Dark Powers judged her worthy to wear Barovia’s iron crown.”',
        readingNote:
          'Highlights Appendix D’s chilling revelation: the Dark Powers deemed Madam Eva worthy of replacing Strahd as Darklord, yet she turned them down.',
      },
      {
        id: 'k-key',
        name: 'The Castle Maid',
        roman: 'III',
        suit: 'Coins · Ravenloft',
        motif: 'key',
        inscription: '“She swept the halls of her own half-brother while he never knew her name.”',
        readingNote:
          'Recalls Katarina’s hidden years inside Castle Ravenloft before the Sundering, watching Strahd’s fall from within.',
      },
      {
        id: 'k-rose',
        name: 'King Barov’s Secret',
        roman: 'IV',
        suit: 'Glyphs · Bloodline',
        motif: 'rose',
        inscription: '“Born of a conqueror king and a Vistani mother, claimed by neither court.”',
        readingNote:
          'Establishes Eva’s royal von Zarovich blood, reframing her Tarokka readings as a sister’s desperate bid to free Strahd.',
      },
      {
        id: 'k-blade',
        name: 'The Wedding Night',
        roman: 'V',
        suit: 'Swords · 351 BC',
        motif: 'blade',
        inscription: '“When Sergei fell and the Mists rose, the maid vanished into the night.”',
        readingNote:
          'Marks the turning point that drove Katarina from Ravenloft’s corridors to the lantern-lit tents of Tser Pool.',
      },
      {
        id: 'k-mirror',
        name: 'The Sister’s Mercy',
        roman: 'VI',
        suit: 'High Deck · Hope',
        motif: 'mirror',
        inscription: '“To save a brother who cannot forgive himself, she summons strangers.”',
        readingNote:
          'Reveals the quiet motive behind every 5e Tarokka reading: finding heroes strong enough to shatter Strahd’s torment—or finally end him.',
      },
    ],
  },
};

const CONTINUITY_KEYS: VeilId[] = ['zarovan', 'dukkar', 'fane', 'katarina'];
const SPREAD_SLOTS = ['I. The Past Veil', 'II. The Present Thread', 'III. The Impending Fate'];

function drawUniqueThree(deck: ContinuityTarokkaCard[], previousIds: string[] = []): ContinuityTarokkaCard[] {
  const shuffled = [...deck].sort(() => Math.random() - 0.5);
  const fresh = shuffled.filter((c) => !previousIds.includes(c.id));
  if (fresh.length >= 3) {
    return fresh.slice(0, 3);
  }
  return shuffled.slice(0, 3);
}

function pickContinuity(selection: ContinuitySelection, previous?: VeilId): VeilId {
  if (selection !== 'random') return selection;
  const pool = previous
    ? CONTINUITY_KEYS.filter((k) => k !== previous)
    : CONTINUITY_KEYS;
  return pool[Math.floor(Math.random() * pool.length)];
}

function TarokkaMotif({ motif }: { motif: ContinuityTarokkaCard['motif'] }) {
  switch (motif) {
    case 'hourglass':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M18 10H46M18 54H46M22 10C22 24 32 28 32 32C32 36 22 40 22 54M42 10C42 24 32 28 32 32C32 36 42 40 42 54" stroke="currentColor" strokeWidth="1.5" />
          <path d="M28 48L32 38L36 48H28Z" fill="currentColor" opacity="0.35" />
          <path d="M32 26V18" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2 2" />
        </svg>
      );
    case 'rose':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="24" r="11" stroke="currentColor" strokeWidth="1.5" />
          <path d="M27 24C27 21 30 19 33 20C36 21 37 25 34 28C31 30 26 28 25 24" stroke="currentColor" strokeWidth="1.4" />
          <path d="M32 35V54M32 43L23 39M32 47L41 42" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'oak':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M20 52V24L25 14L30 24V52M34 52V18L40 10L46 18V52" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 52H50M24 38C28 34 36 34 40 38" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M14 44L18 22L27 32L32 18L37 32L46 22L50 44H14Z" stroke="currentColor" strokeWidth="1.5" />
          <line x1="14" y1="49" x2="50" y2="49" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'blade':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M32 10L36 40H28L32 10Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M22 40H42M32 40V54" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="54" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'mist':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M12 24C20 18 28 30 36 24C44 18 48 24 52 22" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 34C20 28 28 40 36 34C44 28 48 34 52 32" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 44C24 38 32 48 40 44C46 41 49 44 52 43" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M38 14C28 16 22 25 24 35C26 44 35 50 45 48C37 54 24 52 18 43C12 34 15 21 24 15C29 12 34 12 38 14Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="44" cy="24" r="2" fill="currentColor" />
        </svg>
      );
    case 'raven':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M12 30C20 20 28 22 32 32C36 22 44 20 52 30C44 30 38 35 32 44C26 35 20 30 12 30Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="22" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'key':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="3" stroke="currentColor" strokeWidth="1.2" />
          <path d="M31 31L50 50M42 42L47 37M46 46L51 41" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'skull':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M18 30C18 19 24 13 32 13C40 13 46 19 46 30C46 36 42 40 39 42V49H25V42C22 40 18 36 18 30Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="26" cy="30" r="3" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="38" cy="30" r="3" stroke="currentColor" strokeWidth="1.4" />
          <path d="M32 35L30 39H34L32 35Z" fill="currentColor" />
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M10 32C16 21 24 17 32 17C40 17 48 21 54 32C48 43 40 47 32 47C24 47 16 43 10 32Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="7" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'mirror':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <ellipse cx="32" cy="30" rx="14" ry="20" stroke="currentColor" strokeWidth="1.5" />
          <path d="M26 22L36 32M25 32L35 42" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
          <path d="M24 54H40M32 50V54" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

interface InteractiveTarokkaDrawProps {
  onJumpToVeil: (veil: VeilId) => void;
}

export function InteractiveTarokkaDraw({ onJumpToVeil }: InteractiveTarokkaDrawProps) {
  const prefersReducedMotion = useReducedMotion();

  const [selection, setSelection] = useState<ContinuitySelection>('random');
  const [activeContinuity, setActiveContinuity] = useState<VeilId>('zarovan');
  const [dealGeneration, setDealGeneration] = useState<number>(1);
  const [drawnCards, setDrawnCards] = useState<ContinuityTarokkaCard[]>(() =>
    drawUniqueThree(CONTINUITY_DECKS.zarovan.cards)
  );
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false]);

  const deckConfig = CONTINUITY_DECKS[activeContinuity];
  const revealedCount = revealed.filter(Boolean).length;
  const allRevealed = revealedCount === 3;

  const dealNewReading = (nextSelection: ContinuitySelection = selection) => {
    const chosenContinuity = pickContinuity(
      nextSelection,
      nextSelection === 'random' ? activeContinuity : undefined
    );
    const nextCards = drawUniqueThree(
      CONTINUITY_DECKS[chosenContinuity].cards,
      chosenContinuity === activeContinuity ? drawnCards.map((c) => c.id) : []
    );
    setActiveContinuity(chosenContinuity);
    setDrawnCards(nextCards);
    setRevealed([false, false, false]);
    setDealGeneration((prev) => prev + 1);
  };

  const handleSelectContinuity = (next: ContinuitySelection) => {
    setSelection(next);
    dealNewReading(next);
  };

  const toggleCard = (idx: number) => {
    setRevealed((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const revealAllSequentially = () => {
    if (prefersReducedMotion) {
      setRevealed([true, true, true]);
      return;
    }
    [0, 1, 2].forEach((slotIdx) => {
      setTimeout(() => {
        setRevealed((prev) => prev.map((v, i) => (i === slotIdx ? true : v)));
      }, slotIdx * 150);
    });
  };

  return (
    <section
      id="tarokka-draw"
      className="border-t border-[#D6CEBE] dark:border-[#2A2522] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Header & Primary Action Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
              Section 05 · Interactive Tarokka Draw · Four Continuity Decks
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F2ECE1] sm:text-4xl">
              Interactive Tarokka Draw
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
              Generate a random three-card reading drawn from one of Madam Eva’s four Ravenloft
              continuities, then turn each card to reveal its prophecy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={revealAllSequentially}
              disabled={allRevealed}
              className="min-h-[42px] border border-[#CFC6B4] dark:border-[#36302C] px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#EFECE5] disabled:opacity-45 disabled:cursor-not-allowed dark:text-[#EBE5DA] dark:hover:bg-[#1E1A18] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reveal All Cards
            </button>
            <button
              type="button"
              onClick={() => dealNewReading(selection)}
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#8C1D24] px-5 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Draw New Reading
            </button>
          </div>
        </div>

        {/* Continuity Deck Selector */}
        <div className="mt-8 flex flex-col gap-4 border-y border-[#D6CEBE] dark:border-[#2E2926] py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Choose a Madam Eva lore continuity for your Tarokka draw"
            className="flex flex-wrap items-center gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selection === 'random'}
              onClick={() => handleSelectContinuity('random')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                selection === 'random'
                  ? 'border-[#8C1D24] bg-[#8C1D24] text-[#FBF9F5] dark:border-[#B83B3B] dark:bg-[#B83B3B]'
                  : 'border-[#D6CEBE] bg-transparent text-[#4B453F] hover:border-[#9E9589] hover:text-[#1C1917] dark:border-[#2E2926] dark:text-[#ACA397] dark:hover:text-[#F2ECE1]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Random Continuity
            </button>

            {CONTINUITY_KEYS.map((key) => {
              const cfg = CONTINUITY_DECKS[key];
              const isSelected = selection === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectContinuity(key)}
                  className={`min-h-[38px] border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#F8F5EE] dark:border-[#EBE5DA] dark:bg-[#EBE5DA] dark:text-[#141210]'
                      : 'border-[#D6CEBE] bg-transparent text-[#4B453F] hover:border-[#9E9589] hover:text-[#1C1917] dark:border-[#2E2926] dark:text-[#ACA397] dark:hover:text-[#F2ECE1]'
                  }`}
                >
                  {cfg.veilRoman}: {cfg.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
            <span>Active Deck:</span>
            <span className="font-medium text-[#8C1D24] dark:text-[#E08A7B]">
              {deckConfig.label}
            </span>
            <span aria-hidden="true">·</span>
            <span>{revealedCount}/3 Revealed</span>
          </div>
        </div>

        {/* 3-Card Animated Spread */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {drawnCards.map((card, index) => {
            const isFlipped = revealed[index];

            return (
              <motion.div
                key={`${dealGeneration}-${card.id}`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.15 : 0.35,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col"
              >
                <div className="mb-2.5 flex items-center justify-between font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                  <span>{SPREAD_SLOTS[index]}</span>
                  <span>{isFlipped ? card.suit : 'Face Down'}</span>
                </div>

                {/* 3D Flip Container */}
                <div
                  style={{ perspective: 1200 }}
                  className="relative h-[390px] w-full"
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.01 }
                        : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
                    }
                    style={{ transformStyle: 'preserve-3d' }}
                    className="relative h-full w-full"
                  >
                    {/* Card Back (0 deg) */}
                    <button
                      type="button"
                      onClick={() => toggleCard(index)}
                      aria-label={`Reveal ${SPREAD_SLOTS[index]} card`}
                      aria-pressed={isFlipped}
                      style={{ backfaceVisibility: 'hidden' }}
                      className="group absolute inset-0 flex h-full w-full flex-col items-center justify-between border border-[#C8BFA9] bg-[#EFECE5] p-6 text-center transition-colors hover:border-[#8C1D24] dark:border-[#36302C] dark:bg-[#1A1715] dark:hover:border-[#D98A7A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D24]"
                    >
                      <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                        {deckConfig.veilRoman} · Tarokka High Deck
                      </span>

                      <div className="flex h-52 w-36 flex-col items-center justify-center border border-[#BFB5A3] dark:border-[#3D3631] p-4 transition-transform duration-200 group-hover:-translate-y-1">
                        <svg
                          viewBox="0 0 80 120"
                          className="h-36 w-24 text-[#8C1D24] dark:text-[#D98A7A]"
                          fill="none"
                          aria-hidden="true"
                        >
                          <rect x="4" y="4" width="72" height="112" stroke="currentColor" strokeWidth="1" />
                          <rect x="10" y="10" width="60" height="100" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 3" />
                          <path d="M40 20L60 60L40 100L20 60L40 20Z" stroke="currentColor" strokeWidth="1.25" />
                          <circle cx="40" cy="60" r="11" stroke="currentColor" strokeWidth="1.25" />
                          <circle cx="40" cy="60" r="3" fill="currentColor" />
                          <line x1="40" y1="20" x2="40" y2="49" stroke="currentColor" strokeWidth="0.9" />
                          <line x1="40" y1="71" x2="40" y2="100" stroke="currentColor" strokeWidth="0.9" />
                        </svg>
                      </div>

                      <div>
                        <span className="block font-display text-xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                          Reveal Card
                        </span>
                        <span className="mt-0.5 block font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                          Click to flip
                        </span>
                      </div>
                    </button>

                    {/* Card Front (180 deg) */}
                    <div
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                      className="absolute inset-0 flex h-full w-full flex-col justify-between border border-[#8C1D24]/50 bg-[#F8F5EE] p-6 dark:border-[#D98A7A]/45 dark:bg-[#141210]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 border-b border-[#E2DACB] dark:border-[#272320] pb-4">
                          <div>
                            <p className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#E08A7B]">
                              Card {card.roman} · {deckConfig.shortLabel}
                            </p>
                            <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-[#1C1917] dark:text-[#F5EFE6]">
                              {card.name}
                            </h3>
                          </div>
                          <div className="text-[#8C1D24] dark:text-[#D98A7A] shrink-0">
                            <TarokkaMotif motif={card.motif} />
                          </div>
                        </div>

                        <p className="mt-4 font-display text-lg italic leading-snug text-[#292524] dark:text-[#E5DDD0]">
                          {card.inscription}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[#4B453F] dark:text-[#BFB6A9]">
                          {card.readingNote}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#E2DACB] dark:border-[#272320] pt-3.5 text-xs">
                        <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589] truncate max-w-[65%]">
                          {deckConfig.sourceLabel.split('·')[0].trim()}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleCard(index)}
                          className="text-[#6B6258] hover:text-[#1C1917] dark:text-[#9E9589] dark:hover:text-[#F2ECE1] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Turn Back
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Reading Synthesis Panel (Unlocks clearly when all 3 cards are revealed, or previews progress) */}
        <div className="mt-8 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F2EEE6]/80 dark:bg-[#171413] p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#E08A7B]">
                {deckConfig.veilRoman} · {deckConfig.sourceLabel}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                {allRevealed
                  ? deckConfig.synthesisHeadline
                  : `Turn ${3 - revealedCount} more ${3 - revealedCount === 1 ? 'card' : 'cards'} to complete the ${deckConfig.shortLabel} reading`}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3D3732] dark:text-[#CFC7BB]">
                {allRevealed
                  ? deckConfig.synthesisTemplate(drawnCards.map((c) => c.name))
                  : 'Each card in this spread belongs to a single Ravenloft continuity. Reveal all three cards to assemble Madam Eva’s synthesis for this timeline—or draw again to shift realities.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onJumpToVeil(activeContinuity);
                document
                  .getElementById('four-veils')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#1C1917] px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#F8F5EE] dark:border-[#EBE5DA] dark:text-[#EBE5DA] dark:hover:bg-[#EBE5DA] dark:hover:text-[#141210] whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer"
            >
              Read {deckConfig.veilRoman} Monograph
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
