import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Shuffle, Sparkles } from 'lucide-react';
import {
  HERO_PORTRAIT_PATH,
  TAROKKA_ART_PATHS,
  TAROKKA_CARD_BACK_PATH,
  type VeilId,
} from '../data/evaLore';
import type { DeepChamberKey } from './VardoParlorChamber';

type ContinuitySelection = 'random' | VeilId;

interface ContinuityTarokkaCard {
  id: string;
  name: string;
  roman: string;
  suit: string;
  artKey: VeilId;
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
        artKey: 'zarovan',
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
        artKey: 'dukkar',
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
        artKey: 'katarina',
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
        artKey: 'zarovan',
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
        artKey: 'fane',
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
        artKey: 'fane',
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
        artKey: 'dukkar',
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
        artKey: 'dukkar',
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
        artKey: 'katarina',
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
        artKey: 'zarovan',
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
        artKey: 'fane',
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
        artKey: 'zarovan',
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
        artKey: 'fane',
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
        artKey: 'dukkar',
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
        artKey: 'zarovan',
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
        artKey: 'fane',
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
        artKey: 'katarina',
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
        artKey: 'zarovan',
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
        artKey: 'zarovan',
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
        artKey: 'katarina',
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
        artKey: 'dukkar',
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
        artKey: 'dukkar',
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
        artKey: 'katarina',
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
        artKey: 'fane',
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

const DEAL_NARRATIONS: Record<number, string> = {
  0: '“First, I lay down the Past Veil—the shadow already carved behind your steps…”',
  1: '“Second, the Present Thread—the knot tightening across the Barovian mist…”',
  2: '“And third, the Impending Fate—what waits ahead when the veil parts.”',
};

function drawUniqueThree(
  deck: ContinuityTarokkaCard[],
  previousIds: string[] = []
): ContinuityTarokkaCard[] {
  const shuffled = [...deck].sort(() => Math.random() - 0.5);
  const pool = shuffled.filter((c) => !previousIds.includes(c.id));
  const candidates = pool.length >= 3 ? pool : shuffled;

  // Prefer 3 cards with distinct vintage Tarot plates so every spread showcases 3 unique artworks
  const picked: ContinuityTarokkaCard[] = [];
  const usedArt = new Set<VeilId>();
  for (const card of candidates) {
    if (!usedArt.has(card.artKey)) {
      picked.push(card);
      usedArt.add(card.artKey);
    }
    if (picked.length === 3) return picked;
  }
  for (const card of candidates) {
    if (!picked.some((p) => p.id === card.id)) {
      picked.push(card);
    }
    if (picked.length === 3) break;
  }
  return picked;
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
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M18 10H46M18 54H46M22 10C22 24 32 28 32 32C32 36 22 40 22 54M42 10C42 24 32 28 32 32C32 36 42 40 42 54" stroke="currentColor" strokeWidth="1.7" />
          <path d="M28 48L32 38L36 48H28Z" fill="currentColor" opacity="0.4" />
        </svg>
      );
    case 'rose':
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="32" cy="24" r="11" stroke="currentColor" strokeWidth="1.7" />
          <path d="M27 24C27 21 30 19 33 20C36 21 37 25 34 28C31 30 26 28 25 24" stroke="currentColor" strokeWidth="1.5" />
          <path d="M32 35V54M32 43L23 39M32 47L41 42" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'oak':
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M20 52V24L25 14L30 24V52M34 52V18L40 10L46 18V52" stroke="currentColor" strokeWidth="1.7" />
          <path d="M14 52H50M24 38C28 34 36 34 40 38" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M14 44L18 22L27 32L32 18L37 32L46 22L50 44H14Z" stroke="currentColor" strokeWidth="1.7" />
          <line x1="14" y1="49" x2="50" y2="49" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'blade':
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M32 10L36 40H28L32 10Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M22 40H42M32 40V54" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="32" cy="54" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'mist':
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M12 24C20 18 28 30 36 24C44 18 48 24 52 22" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 34C20 28 28 40 36 34C44 28 48 34 52 32" stroke="currentColor" strokeWidth="1.7" />
          <path d="M16 44C24 38 32 48 40 44C46 41 49 44 52 43" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M38 14C28 16 22 25 24 35C26 44 35 50 45 48C37 54 24 52 18 43C12 34 15 21 24 15C29 12 34 12 38 14Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="44" cy="24" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'raven':
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M12 30C20 20 28 22 32 32C36 22 44 20 52 30C44 30 38 35 32 44C26 35 20 30 12 30Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="32" cy="22" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'key':
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="24" cy="24" r="3" stroke="currentColor" strokeWidth="1.3" />
          <path d="M31 31L50 50M42 42L47 37M46 46L51 41" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'skull':
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M18 30C18 19 24 13 32 13C40 13 46 19 46 30C46 36 42 40 39 42V49H25V42C22 40 18 36 18 30Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="26" cy="30" r="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="38" cy="30" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M32 35L30 39H34L32 35Z" fill="currentColor" />
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M10 32C16 21 24 17 32 17C40 17 48 21 54 32C48 43 40 47 32 47C24 47 16 43 10 32Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="32" cy="32" r="7" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="32" cy="32" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'mirror':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <ellipse cx="32" cy="30" rx="14" ry="20" stroke="currentColor" strokeWidth="1.7" />
          <path d="M26 22L36 32M25 32L35 42" stroke="currentColor" strokeWidth="1.3" opacity="0.6" />
          <path d="M24 54H40M32 50V54" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
  }
}

interface InteractiveTarokkaDrawProps {
  onJumpToVeil: (veil: VeilId) => void;
  onDiveToChamber?: (chamber: DeepChamberKey) => void;
}

export function InteractiveTarokkaDraw({
  onJumpToVeil,
  onDiveToChamber,
}: InteractiveTarokkaDrawProps) {
  const prefersReducedMotion = useReducedMotion();

  const [selection, setSelection] = useState<ContinuitySelection>('random');
  const [activeContinuity, setActiveContinuity] = useState<VeilId>('zarovan');
  const [dealGeneration, setDealGeneration] = useState<number>(1);
  const [drawnCards, setDrawnCards] = useState<ContinuityTarokkaCard[]>(() =>
    drawUniqueThree(CONTINUITY_DECKS.zarovan.cards)
  );
  const [dealtCount, setDealtCount] = useState<number>(0);
  const [dealingSlot, setDealingSlot] = useState<number | null>(null);
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false]);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const timersRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const scheduleDealSequence = () => {
    clearAllTimers();
    if (prefersReducedMotion) {
      setDealtCount(3);
      setDealingSlot(null);
      return;
    }

    setDealtCount(0);
    setDealingSlot(0);

    const t1 = window.setTimeout(() => {
      setDealtCount(1);
      setDealingSlot(0);
    }, 180);

    const t2 = window.setTimeout(() => {
      setDealtCount(2);
      setDealingSlot(1);
    }, 760);

    const t3 = window.setTimeout(() => {
      setDealtCount(3);
      setDealingSlot(2);
    }, 1340);

    const t4 = window.setTimeout(() => {
      setDealingSlot(null);
    }, 2050);

    timersRef.current = [t1, t2, t3, t4];
  };

  useEffect(() => {
    scheduleDealSequence();
    return () => clearAllTimers();
  }, [dealGeneration, prefersReducedMotion]);

  const deckConfig = CONTINUITY_DECKS[activeContinuity];
  const revealedCount = revealed.filter(Boolean).length;
  const allDealt = dealtCount === 3;
  const allRevealed = allDealt && revealedCount === 3;
  const remainingInHand = Math.max(0, 3 - dealtCount);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  const dealNewReading = (nextSelection: ContinuitySelection = selection) => {
    clearAllTimers();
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
    setDealtCount(0);
    setDealingSlot(null);
    setDealGeneration((prev) => prev + 1);
  };

  const handleSelectContinuity = (next: ContinuitySelection) => {
    setSelection(next);
    dealNewReading(next);
  };

  const toggleCard = (idx: number) => {
    if (idx >= dealtCount) return;
    setRevealed((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const unfoldAllSequentially = () => {
    if (!allDealt) return;
    if (prefersReducedMotion) {
      setRevealed([true, true, true]);
      return;
    }
    [0, 1, 2].forEach((slotIdx) => {
      const id = window.setTimeout(() => {
        setRevealed((prev) => prev.map((v, i) => (i === slotIdx ? true : v)));
      }, slotIdx * 240);
      timersRef.current.push(id);
    });
  };

  const evaTableSpeech =
    dealingSlot !== null
      ? DEAL_NARRATIONS[dealingSlot]
      : allRevealed
      ? '“Every card stands unfolded before you. Step deeper into this veil—or ask me to lay the deck anew.”'
      : revealedCount > 0
      ? `“Unfold the remaining ${3 - revealedCount === 1 ? 'card' : 'cards'} to see how this century bends around you.”`
      : '“Three cards rest upon my cloth. Touch any card to unfold its reading, or unfold all three.”';

  return (
    <section id="tarokka-draw" className="py-8 lg:py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Madam Eva's Dealing Stage: Radiant Portrait + Live Narration + Stacked Deck */}
        <div className="border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F5F0E6] dark:bg-[#191513] p-5 sm:p-6 lg:p-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            {/* Madam Eva Radiant Dynamic Portrait */}
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <motion.div
                animate={
                  dealingSlot !== null && !prefersReducedMotion
                    ? { scale: 1.03, y: -3 }
                    : { scale: 1, y: 0 }
                }
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[3/4] w-44 sm:w-48 lg:w-full max-w-[230px] overflow-hidden border border-[#C9B38C] dark:border-[#4A3B2F] bg-[#241A15] shadow-md"
              >
                {!failedImages.eva ? (
                  <img
                    src={HERO_PORTRAIT_PATH}
                    alt="Madam Eva leaning forward in sunlit warmth inside her vardo, extending a gilded Tarokka card across her reading table"
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed('eva')}
                    className="h-full w-full object-cover object-top brightness-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#3A2820] to-[#1A1412] p-4 text-center font-display text-lg italic text-[#F5EFE6]">
                    Madam Eva
                  </div>
                )}

                {/* Clickable Card in Eva's Hand → Deals a Fresh Spread */}
                <button
                  type="button"
                  onClick={() => dealNewReading(selection)}
                  title="Click Madam Eva's card to lay a new spread"
                  aria-label="Click Madam Eva's outstretched card to lay a new Tarot spread"
                  className="absolute left-[52.5%] top-[60.5%] z-20 h-[12%] w-[15%] -translate-x-1/2 -translate-y-1/2 rotate-[9deg] cursor-pointer rounded-[2px] border border-[#F7D78E]/60 bg-[#FFD770]/8 shadow-[0_0_12px_rgba(255,198,92,0.45)] transition-all hover:scale-105 hover:border-[#FFE7AD] hover:shadow-[0_0_22px_rgba(255,204,96,0.9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE29A]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#18110E]/85 to-transparent"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-2.5 px-3 text-center font-mono-tabular text-[10px] text-[#F4D094]">
                  {dealingSlot !== null
                    ? `Laying Card ${dealingSlot + 1} of 3`
                    : 'Click Card to Deal Anew'}
                </span>
              </motion.div>
            </div>

            {/* Center: Heading, Eva's Spoken Dealing Narration, Primary Actions */}
            <div className="lg:col-span-6">
              <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#A3998C]">
                Depth 03 · Madam Eva’s Tarokka Table · {deckConfig.veilRoman}
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5EFE6] sm:text-4xl">
                Interactive Tarokka Reading
              </h1>
              <p className="mt-3 font-display text-xl italic leading-snug text-[#2B2420] dark:text-[#EAE2D6]">
                {evaTableSpeech}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => dealNewReading(selection)}
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#8C1D24] px-5 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                  Lay New Reading
                </button>
                <button
                  type="button"
                  onClick={unfoldAllSequentially}
                  disabled={!allDealt || allRevealed}
                  className="min-h-[42px] border border-[#BFB4A2] dark:border-[#3F3731] bg-[#FBF9F5] dark:bg-[#1E1A18] px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#EFECE5] disabled:opacity-45 disabled:cursor-not-allowed dark:text-[#EBE5DA] dark:hover:bg-[#27221F] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Unfold All Cards
                </button>
              </div>
            </div>

            {/* Right: Physical Stacked Tarokka Deck That Decrements as Eva Lays Each Card */}
            <div className="lg:col-span-3 flex flex-col items-center justify-center border-t border-[#DED5C6] pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 dark:border-[#2E2926]">
              <button
                type="button"
                onClick={() => dealNewReading(selection)}
                aria-label="Draw a new three-card spread from Madam Eva's Tarokka deck"
                className="group relative h-[138px] w-[94px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C1D24]"
              >
                {[2, 1, 0].map((layer) => (
                  <div
                    key={`base-${layer}`}
                    aria-hidden="true"
                    style={{
                      transform: `translate(${layer * 2}px, ${layer * 2}px)`,
                    }}
                    className="absolute inset-0 overflow-hidden border border-[#BFA476]/70 bg-[#241815] shadow-sm transition-colors group-hover:border-[#E6C280]"
                  >
                    {!failedImages.back ? (
                      <img
                        src={TAROKKA_CARD_BACK_PATH}
                        alt=""
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed('back')}
                        className="h-full w-full object-cover opacity-85"
                      />
                    ) : (
                      <div className="h-full w-full bg-[#2A1B17]" />
                    )}
                  </div>
                ))}

                <AnimatePresence>
                  {Array.from({ length: remainingInHand }).map((_, idx) => (
                    <motion.div
                      key={`hand-${dealGeneration}-${idx}`}
                      initial={false}
                      animate={{
                        x: -(idx + 1) * 1.5,
                        y: -(idx + 1) * 2.5,
                        opacity: 1,
                        rotate: idx === remainingInHand - 1 && dealingSlot !== null ? -4 : 0,
                      }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : {
                              y: 48,
                              opacity: 0,
                              scale: 0.9,
                              rotate: 8,
                              transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                            }
                      }
                      className="pointer-events-none absolute inset-0 overflow-hidden border border-[#D4B37E] bg-[#241815] shadow-md"
                    >
                      {!failedImages.back && (
                        <img
                          src={TAROKKA_CARD_BACK_PATH}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </button>
              <p className="mt-3 text-center font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                {remainingInHand > 0
                  ? `${remainingInHand} ${remainingInHand === 1 ? 'card' : 'cards'} in Eva’s hand`
                  : `${revealedCount}/3 unfolded · Click deck to redeal`}
              </p>
            </div>
          </div>
        </div>

        {/* Continuity Deck Selector */}
        <div className="mt-6 flex flex-col gap-4 border-y border-[#D6CEBE] dark:border-[#2E2926] py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Choose a Madam Eva lore continuity for your Tarokka reading"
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
          </div>
        </div>

        {/* 3-Card Embroidered Cloth Spread: Madam Eva Lays Each Card Down & Each Unfolds on Reading */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:items-start">
          {drawnCards.map((card, index) => {
            const isDealt = index < dealtCount;
            const isFlipped = isDealt && revealed[index];
            const isCurrentlyDealing = dealingSlot === index;
            const dealStartX = index === 0 ? 150 : index === 2 ? -150 : 0;
            const dealStartRotate = index === 0 ? 14 : index === 2 ? -14 : -5;
            const artSrc = TAROKKA_ART_PATHS[card.artKey];

            return (
              <div key={`${dealGeneration}-${card.id}`} className="flex flex-col">
                <div className="mb-2.5 flex items-center justify-between font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
                  <span>{SPREAD_SLOTS[index]}</span>
                  <span>
                    {!isDealt
                      ? 'Awaiting Eva’s Hand'
                      : isFlipped
                      ? card.suit
                      : 'Laid Face Down'}
                  </span>
                </div>

                {/* Embroidered Mat Container (holds the laid 2:3 Tarot card) */}
                <div className="relative mx-auto w-full max-w-[320px]">
                  {/* Empty cloth placement mat visible before Eva lays the card down */}
                  <div
                    className={`aspect-[2/3] w-full border border-dashed transition-colors duration-300 ${
                      isCurrentlyDealing
                        ? 'border-[#B88B4A] bg-[#EFE6D6]/50 dark:border-[#C99B58] dark:bg-[#221B17]/60'
                        : 'border-[#CFC5B4] bg-[#F2ECE0]/40 dark:border-[#342E2A] dark:bg-[#171311]/40'
                    }`}
                  >
                    {!isDealt && (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <span className="font-mono-tabular text-[11px] text-[#7D7265] dark:text-[#8E8479]">
                          {SPREAD_SLOTS[index]}
                        </span>
                        <span className="mt-1.5 font-display text-lg italic text-[#6B6258] dark:text-[#9E9589]">
                          Eva reaches for the deck…
                        </span>
                      </div>
                    )}
                  </div>

                  {/* The Physical Tarot Card Being Laid Down by Madam Eva */}
                  {isDealt && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              x: dealStartX,
                              y: -165,
                              rotate: dealStartRotate,
                              scale: 0.62,
                            }
                      }
                      animate={{
                        opacity: 1,
                        x: 0,
                        y: 0,
                        rotate: 0,
                        scale: 1,
                      }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.15 }
                          : {
                              duration: 0.62,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                      style={{ perspective: 1400 }}
                      className="absolute inset-0"
                    >
                      <motion.div
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.01 }
                            : { duration: 0.62, ease: [0.16, 1, 0.3, 1] }
                        }
                        style={{ transformStyle: 'preserve-3d' }}
                        className="relative h-full w-full"
                      >
                        {/* Card Back (0 deg) — Full-Bleed Antique Tarokka Engraving */}
                        <button
                          type="button"
                          onClick={() => toggleCard(index)}
                          aria-label={`Unfold ${SPREAD_SLOTS[index]} card`}
                          aria-pressed={isFlipped}
                          style={{ backfaceVisibility: 'hidden' }}
                          className="group absolute inset-0 h-full w-full overflow-hidden border border-[#B89B6C] bg-[#211613] shadow-[0_14px_28px_rgba(24,16,12,0.28)] transition-all hover:border-[#DFB878] hover:shadow-[0_18px_36px_rgba(24,16,12,0.38)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D24]"
                        >
                          {!failedImages.back ? (
                            <img
                              src={TAROKKA_CARD_BACK_PATH}
                              alt="Antique Tarokka card back featuring twin ravens, crescent moon, and compass star"
                              referrerPolicy="no-referrer"
                              onError={() => markImageFailed('back')}
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center bg-[#2A1B17] p-6 text-[#E3BD82]">
                              <span className="font-display text-xl italic">Tarokka High Deck</span>
                            </div>
                          )}

                          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-[#160F0D]/92 via-[#160F0D]/70 to-transparent px-4 pt-8 pb-3.5">
                            <span className="font-mono-tabular text-[11px] tracking-wide text-[#F3D8A8] group-hover:text-[#FFFFFF]">
                              Click to Unfold Card
                            </span>
                          </span>
                        </button>

                        {/* Card Front (180 deg) — Fully Illustrated Vintage Tarot Plate */}
                        <button
                          type="button"
                          onClick={() => toggleCard(index)}
                          aria-label={`Fold ${card.name} back face-down`}
                          aria-pressed={isFlipped}
                          style={{
                            backfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)',
                          }}
                          className="group absolute inset-0 h-full w-full overflow-hidden border border-[#C6A269] bg-[#F5EEE0] text-left shadow-[0_16px_32px_rgba(24,16,12,0.26)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D24]"
                        >
                          {!failedImages[`art-${card.artKey}`] ? (
                            <img
                              src={artSrc}
                              alt={`${card.name} vintage Tarokka illustration`}
                              referrerPolicy="no-referrer"
                              onError={() => markImageFailed(`art-${card.artKey}`)}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="h-full w-full bg-gradient-to-b from-[#EDE4D2] to-[#D8CBB3]" />
                          )}

                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-2 border border-[#E5C78E]/55"
                          />

                          <span className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 border border-[#C9A66B]/85 bg-[#1B1310]/88 px-3 py-0.5 font-mono-tabular text-[11px] text-[#F5D8A2] whitespace-nowrap">
                            {card.roman} · {deckConfig.shortLabel}
                          </span>

                          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2.5 bg-gradient-to-t from-[#160F0D]/95 via-[#160F0D]/82 to-transparent px-4 pt-9 pb-3.5 text-[#FBF7EE]">
                            <span className="min-w-0">
                              <span className="block font-mono-tabular text-[10px] text-[#E6BC7C]">
                                {card.suit}
                              </span>
                              <span className="mt-0.5 block font-display text-xl font-semibold leading-tight text-[#FBF9F5]">
                                {card.name}
                              </span>
                            </span>
                            <span className="shrink-0 text-[#E6BC7C]">
                              <TarokkaMotif motif={card.motif} />
                            </span>
                          </span>
                        </button>
                      </motion.div>
                    </motion.div>
                  )}

                  {/* Hinged Archival Prophecy Folio: Physically Unfolds Downward When Card Is Read */}
                  <div style={{ perspective: 1100 }} className="w-full">
                    <AnimatePresence initial={false}>
                      {isFlipped && (
                        <motion.div
                          key={`folio-${dealGeneration}-${card.id}`}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, rotateX: -82, y: -6 }
                          }
                          animate={{ opacity: 1, rotateX: 0, y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0, transition: { duration: 0.1 } }
                              : {
                                  opacity: 0,
                                  rotateX: -72,
                                  y: -6,
                                  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                                }
                          }
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.12 }
                              : {
                                  duration: 0.56,
                                  delay: 0.16,
                                  ease: [0.16, 1, 0.3, 1],
                                }
                          }
                          style={{ transformOrigin: 'top center' }}
                          className="relative border-x border-b border-[#C6A269]/80 bg-[#FAF6EE] dark:border-[#4A3B2F] dark:bg-[#191513] p-5 shadow-[0_12px_24px_rgba(24,16,12,0.14)]"
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[#1A1310]/18 to-transparent dark:from-black/45"
                          />

                          <p className="font-display text-lg italic leading-snug text-[#231D1A] dark:text-[#EFE8DC]">
                            {card.inscription}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#4B453F] dark:text-[#BFB6A9]">
                            {card.readingNote}
                          </p>

                          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E4DCCA] dark:border-[#2C2622] pt-3 text-xs">
                            <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589] truncate">
                              {deckConfig.sourceLabel.split('·')[0].trim()}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleCard(index)}
                              className="font-mono-tabular text-[11px] text-[#8C1D24] hover:underline underline-offset-4 dark:text-[#E08A7B] whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Fold Back
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reading Synthesis Panel */}
        <div className="mt-10 border border-[#D6CEBE] dark:border-[#2E2926] bg-[#F2EEE6]/80 dark:bg-[#171413] p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono-tabular text-[11px] text-[#8C1D24] dark:text-[#E08A7B]">
                {deckConfig.veilRoman} · {deckConfig.sourceLabel}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2ECE1]">
                {allRevealed
                  ? deckConfig.synthesisHeadline
                  : !allDealt
                  ? `Madam Eva is laying the ${deckConfig.shortLabel} spread…`
                  : `Unfold ${3 - revealedCount} more ${3 - revealedCount === 1 ? 'card' : 'cards'} to complete the ${deckConfig.shortLabel} reading`}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3D3732] dark:text-[#CFC7BB]">
                {allRevealed
                  ? deckConfig.synthesisTemplate(drawnCards.map((c) => c.name))
                  : 'Watch Madam Eva lay each illustrated Tarokka card onto her cloth, then click any card to flip its plate and unfold the archival prophecy beneath.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-center">
              <button
                type="button"
                onClick={() => onJumpToVeil(activeContinuity)}
                className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#1C1917] px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#F8F5EE] dark:border-[#EBE5DA] dark:text-[#EBE5DA] dark:hover:bg-[#EBE5DA] dark:hover:text-[#141210] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Step Into {deckConfig.veilRoman}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {onDiveToChamber && (
                <button
                  type="button"
                  onClick={() => onDiveToChamber('verdict')}
                  className="inline-flex min-h-[42px] items-center gap-1.5 bg-[#8C1D24] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Seal Your Verdict
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
