export type VeilId = 'zarovan' | 'dukkar' | 'fane' | 'katarina';

export interface MarginNote {
  id: number;
  citation: string;
  title: string;
  body: string;
}

export interface VeilLayer {
  id: VeilId;
  roman: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  era: string;
  sourcebooks: string;
  accessionNumber: string;
  imagePath: string;
  imageAlt: string;
  figureCaption: string;
  pullQuote: string;
  pullQuoteSource: string;
  leadParagraph: string;
  bodyParagraphs: Array<{
    text: string;
    noteId?: number;
  }>;
  accessionMeta: Array<{
    label: string;
    value: string;
  }>;
  marginNotes: MarginNote[];
  brainMeltSummary: string;
}

export interface TimelineEvent {
  id: string;
  barovianYear: string;
  numericYear: number;
  subjectiveOrder: number;
  title: string;
  eraTag: string;
  linearSummary: string;
  fluidSummary: string;
  keyFigures: string;
}

export interface PerceivedAgeState {
  min: number;
  max: number;
  label: string;
  witnessImpression: string;
  activeFaction: string;
  loreNote: string;
}

export type ConspiracyCluster = 'all' | 'dukkar' | 'fanes' | 'zarovich';

export interface ConspiracyNode {
  id: string;
  name: string;
  role: string;
  cluster: Exclude<ConspiracyCluster, 'all'> | 'center';
  edition: string;
  x: number;
  y: number;
  summary: string;
  connectionToEva: string;
  canonicalCitation: string;
}

export interface ConspiracyEdge {
  from: string;
  to: string;
  relationType: 'bloodline' | 'conspiracy' | 'pact';
  label: string;
  cluster: Exclude<ConspiracyCluster, 'all'>;
}

export interface EditionMatrixRow {
  dimension: string;
  zarovan2e3e: string;
  gazetteerDukkar: string;
  expedition35e: string;
  curseOfStrahd5e: string;
}

export interface ReconciliationTheory {
  id: string;
  title: string;
  tagline: string;
  explanation: string;
  tableImpact: string;
  unresolvedKnot: string;
}

export interface TarokkaCard {
  id: string;
  name: string;
  roman: string;
  archetype: string;
  veilLink: VeilId;
  motif: 'hourglass' | 'rose' | 'oak' | 'crown' | 'mist' | 'raven' | 'blade' | 'moon' | 'mirror';
  inscription: string;
  readingNote: string;
}

export const HERO_PORTRAIT_PATH = '/src/assets/images/eva_portrait_radiant_1796685786007.jpg';
export const VARDO_EXTERIOR_PATH = '/src/assets/images/eva_vardo_exterior_1796677993444.jpg';
export const TAROKKA_CARD_BACK_PATH = '/src/assets/images/tarokka_card_back_1796685788555.jpg';

export const TAROKKA_ART_PATHS: Record<VeilId, string> = {
  zarovan: '/src/assets/images/tarokka_art_zarovan_1796685789995.jpg',
  dukkar: '/src/assets/images/tarokka_art_dukkar_1796685789545.jpg',
  fane: '/src/assets/images/tarokka_art_fane_1796685790513.jpg',
  katarina: '/src/assets/images/tarokka_art_katarina_1796685791187.jpg',
};

export const FOUR_VEILS: VeilLayer[] = [
  {
    id: 'zarovan',
    roman: 'Veil I',
    indexLabel: '01. The Zarovan Paradox',
    title: 'Fluid Time and the Murder Yet to Happen',
    subtitle: '2e Van Richten’s Guide to the Vistani & 3e Ravenloft Gazetteer I',
    era: 'Classic Core Continuity (1995–2002)',
    sourcebooks: 'Van Richten’s Guide to the Vistani · Ravenloft Gazetteer I',
    accessionNumber: 'ACC. RVL-495-ZRV',
    imagePath: '/src/assets/images/veil_zarovan_time_1796526991449.jpg',
    imageAlt:
      'Antique brass hourglass with silver sand flowing upward beside a Vistani caravan wheel on a misty Barovian pass',
    figureCaption:
      'Fig. 2 — Reconstruction of Zarovan non-linear chronology, rendered after notes in the Tser Pool folio.',
    pullQuote:
      'Eva will, one day in her distant future, die more than two and a half centuries ago.',
    pullQuoteSource: 'Ravenloft Gazetteer I, Barovian Archival Commentary',
    leadParagraph:
      'On the surface, Madam Eva reads like the archetypal fortune-teller beside a campfire at Tser Pool. Pull that single thread, however, and ordinary causality snaps immediately. In classic Ravenloft continuity, Eva is the ancient raunie of the Zarovan tribe—the highest-ranking branch of the Manusa tasque—and she does not travel through linear history at all.',
    bodyParagraphs: [
      {
        text: 'Her gift is known to scholars as Fluid Time: Madam Eva is literally as old as she feels. Within a single season—or a single conversation—she may appear as a bent crone with eyes cloudy from centuries of mist, or shift into the vitality of a woman in her prime. Her body answers subjective memory rather than the Barovian calendar.',
        noteId: 1,
      },
      {
        text: 'Stranger still are the funerary records of 495 BC. Barovian chronicles attest that the notorious thief Jacqueline Montarri murdered Madam Eva in cold blood over two hundred and sixty years prior to the events of the Gazetteer era. Yet Eva continues to read the Tarokka for travelers in 755 BC—not because she cheated death, nor because she is undead, but because her personal timeline has not yet looped back to the night of her own assassination.',
        noteId: 2,
      },
      {
        text: 'Van Richten’s Guide to the Vistani whispers an even deeper provenance for the Manusa’s temporal sight: that the Zarovan did not inherit time-walking by accident, but pried the secret directly from the gods during the mythic War for All Time—a concession the divinities have regretted ever since.',
        noteId: 3,
      },
    ],
    accessionMeta: [
      { label: 'Accession Number', value: 'ACC. RVL-495-ZRV' },
      { label: 'Primary Sources', value: 'Van Richten’s Guide to the Vistani; Gazetteer I' },
      { label: 'Temporal State', value: 'Fluid Time (non-linear subjective age)' },
      { label: 'Recorded Death', value: '495 BC (by Jacqueline Montarri — future to Eva)' },
      { label: 'Mythic Origin', value: 'Secret pried from gods in the War for All Time' },
    ],
    marginNotes: [
      {
        id: 1,
        citation: 'Gazetteer I, p. 34',
        title: 'As Old As She Feels',
        body: 'Unlike ordinary longevity or agelessness, Zarovan Fluid Time ties physical aging directly to emotional resonance. Memories of youth can restore vigor; grief can bow her shoulders overnight.',
      },
      {
        id: 2,
        citation: 'Barovian Chronicle, 495 BC',
        title: 'Jacqueline Montarri’s Blade',
        body: 'Montarri—herself cursed to sever heads in perpetuity—killed Eva in 495 BC. Because Zarovan move obliquely through centuries, Eva’s murder remains a fixed point still awaiting her in her subjective future.',
      },
      {
        id: 3,
        citation: 'Van Richten’s Guide to the Vistani',
        title: 'The War for All Time',
        body: 'Dr. Van Richten hesitated to record the legend verbatim: the Manusa tasque allegedly wrested temporal navigation from divine hands during a primordial conflict before the Mists closed.',
      },
    ],
    brainMeltSummary:
      'A fortune-teller who is walking around in 755 BC waiting to eventually travel backward to her own confirmed murder in 495 BC.',
  },
  {
    id: 'dukkar',
    roman: 'Veil II',
    indexLabel: '02. The Dukkar Conspiracy',
    title: 'The Gentleman Caller, Malocchio, and Azalin’s Shadow',
    subtitle: '3e Ravenloft Gazetteer Series (Volumes I–V)',
    era: 'Arthaus / Sword & Sorcery Era (2002–2004)',
    sourcebooks: 'Ravenloft Gazetteer I, IV & V · Carnival',
    accessionNumber: 'ACC. RVL-755-DKR',
    imagePath: '/src/assets/images/veil_dukkar_conspiracy_1796526992311.jpg',
    imageAlt:
      'Candlelit mahogany desk holding a parchment map of Gothic domains linked by crimson threads, a wax-sealed letter, silver goblet, and a gloved hand beside a dark rose',
    figureCaption:
      'Fig. 3 — Reconstructed desk notes attributed to the pseudonymous investigator “S,” covertly dispatched by Azalin Rex.',
    pullQuote:
      'To break the cage of the Demiplane of Dread, the Caller needed Zarovan blood—and above all, the matriarch herself.',
    pullQuoteSource: 'Marginalia compiled from Gazetteer Volumes I–V',
    leadParagraph:
      'Once you grasp why Zarovan blood matters, the quiet campfire at Tser Pool transforms into the centerpiece of a realm-shattering geopolitical thriller. Across the 3rd Edition Gazetteer sequence, an incubus known only as the Gentleman Caller—the same fiend who lured the celestial Isolde into the Mists—uncovered a loophole in the prison architecture of Ravenloft.',
    bodyParagraphs: [
      {
        text: 'While ordinary mortals and even mighty Darklords cannot pierce the Mists at will, children sired by the Gentleman Caller upon Zarovan women are born as half-fiend Dukkars: prophesied male Vistani whose combined fiendish and temporal heritage can punch straight through the borders of the Demiplane of Dread.',
        noteId: 1,
      },
      {
        text: 'One such spawn, Malocchio Aderre—quietly implied across the dossiers to be Madam Eva’s own descendant—demonstrated power terrifying enough to teleport Darklords bodily out of Ravenloft. Only Madam Eva’s direct intervention halted his spree, maneuvering events to bind Malocchio inside the domain of Invidia as its trapped Darklord.',
        noteId: 2,
      },
      {
        text: 'Yet Malocchio was merely a prototype. The Gentleman Caller’s true endgame was seducing Madam Eva herself—weaponizing his supernatural charm to make her feel young again through Fluid Time, thereby conceiving the ultimate Dukkar. All the while, Darkon’s lich-king Azalin Rex spent the entire Gazetteer series secretly employing an unwitting field investigator (“S”) to chart Eva’s bloodline and hunt every last spawn of the Caller.',
        noteId: 3,
      },
    ],
    accessionMeta: [
      { label: 'Accession Number', value: 'ACC. RVL-755-DKR' },
      { label: 'Primary Sources', value: 'Ravenloft Gazetteer Vols. I–V; Carnival' },
      { label: 'Antagonist', value: 'The Gentleman Caller (Incubus)' },
      { label: 'Descendant Threat', value: 'Malocchio Aderre (trapped in Invidia by Eva)' },
      { label: 'Shadow Observer', value: 'Azalin Rex via unwitting scholar “S”' },
    ],
    marginNotes: [
      {
        id: 1,
        citation: 'Carnival & Gazetteer IV',
        title: 'Isolde and the Incubus',
        body: 'The Gentleman Caller had already ruined the celestial Isolde, binding her to the wandering Carnival. His obsession with Zarovan women escalated from cruelty into a cosmic jailbreak.',
      },
      {
        id: 2,
        citation: 'Gazetteer IV (Invidia)',
        title: 'Containing Malocchio Aderre',
        body: 'A Dukkar capable of ripping Darklords out of their domains threatens the equilibrium of the entire Core. Eva intervened personally to seal Malocchio behind Invidia’s borders.',
      },
      {
        id: 3,
        citation: 'Gazetteer I–V Framing Narrative',
        title: 'Azalin’s Unwitting Archivist',
        body: 'Every Gazetteer volume is framed as field reports written by “S.” Only by the final volumes does the chilling truth emerge: Azalin Rex was using her travels to map the Gentleman Caller’s bloodline and Madam Eva’s lineage.',
      },
    ],
    brainMeltSummary:
      'An incubus tries to weaponize Eva’s Fluid Time by making her feel young enough to birth a reality-breaking Dukkar, while Azalin Rex maps her family tree in secret.',
  },
  {
    id: 'fane',
    roman: 'Veil III',
    indexLabel: '03. The Forest Fane Hag',
    title: 'Annis in Disguise: Barovia Before Strahd',
    subtitle: '3.5e Expedition to Castle Ravenloft (2006)',
    era: 'D&D 3.5e Revisionist Continuity (2006)',
    sourcebooks: 'Expedition to Castle Ravenloft',
    accessionNumber: 'ACC. RVL-350-FAN',
    imagePath: '/src/assets/images/veil_forest_fane_1796526993633.jpg',
    imageAlt:
      'Primeval moss-draped standing stones wrapped in gnarled black oak roots inside a Barovian forest clearing beneath distant mountain peaks',
    figureCaption:
      'Fig. 4 — Survey sketch of the Forest Fane menhirs, predating von Zarovich fortifications by centuries.',
    pullQuote:
      'Long before Strahd von Zarovich marched into the valley, three ancient hags held the sacred wilderness Fanes in thrall.',
    pullQuoteSource: 'Expedition to Castle Ravenloft, Chapter 3 Archive',
    leadParagraph:
      'Just when a reader settles into the intricacies of Zarovan time-walking and fiendish bloodlines, opening 3.5e’s Expedition to Castle Ravenloft flips the entire table upside down. Here, the kindly Vistani seer is neither purely human nor merely a temporal anomaly—she is literally an Annis Hag cloaked in illusion.',
    bodyParagraphs: [
      {
        text: 'In this continuity, Barovia’s supernatural power originally flowed through three primordial Wilderness Fanes—ancient standing-stone sanctuaries predating Strahd’s conquest of the valley. Before the conqueror ever raised Castle Ravenloft, the land answered to three monstrous guardians.',
        noteId: 1,
      },
      {
        text: 'Madam Eva stands revealed as the dread Annis Hag who bound herself to the Forest Fane. Beside her in Barovia’s forgotten prehistory sit two terrible sisters: the Drowned Lady (a Sea Hag tied to the Swamp Fane) and Baba Zelenna (a Green Hag commanding the Mountain Fane).',
        noteId: 2,
      },
      {
        text: 'When Strahd conquered Barovia and corrupted the three Fanes to anchor his vampiric dominion over the land itself, Eva’s role shifted from primeval forest horror to calculating oracle—guiding intruders to sever Strahd’s stolen tether to the ancient stones she once guarded.',
        noteId: 3,
      },
    ],
    accessionMeta: [
      { label: 'Accession Number', value: 'ACC. RVL-350-FAN' },
      { label: 'Primary Source', value: 'Expedition to Castle Ravenloft (2006)' },
      { label: 'True Nature', value: 'Annis Hag in humanoid disguise' },
      { label: 'Sanctuary Guarded', value: 'The Forest Fane (pre-Strahd site)' },
      { label: 'Fellow Fane Keepers', value: 'The Drowned Lady (Swamp) · Baba Zelenna (Mountain)' },
    ],
    marginNotes: [
      {
        id: 1,
        citation: 'Expedition to Castle Ravenloft',
        title: 'The Three Wilderness Fanes',
        body: 'The Forest, Swamp, and Mountain Fanes grant Strahd substantial magical defenses until adventurers reconsecrate them—a mechanic fans later adapted heavily into 5e community expansions.',
      },
      {
        id: 2,
        citation: 'Barovian Coven Registry',
        title: 'Annis, Sea, and Green',
        body: 'Unlike the classic coven trope of three identical witches, each Barovian Fane matched its biome: iron-clawed Annis in the timberlands, Sea Hag in the mire, Green Hag on the crags.',
      },
      {
        id: 3,
        citation: 'Comparative Continuity Note',
        title: 'Zero Zarovan Lineage',
        body: 'Expedition omits the Gazetteer’s Fluid Time and Dukkar conspiracy entirely, recasting Eva as an elemental-fey monster wearing the mask of a Vistani elder.',
      },
    ],
    brainMeltSummary:
      'Flipping the page in 3.5e and discovering the caravan fortune-teller is literally a giant iron-clawed Annis Hag guarding a pre-Strahd forest stone circle.',
  },
  {
    id: 'katarina',
    roman: 'Veil IV',
    indexLabel: '04. Katarina of Ravenloft',
    title: 'Strahd’s Half-Sister and the Dark Powers’ Offer',
    subtitle: '5e Curse of Strahd (2016)',
    era: 'Fifth Edition Gothic Revival (2016–Present)',
    sourcebooks: 'Curse of Strahd · Van Richten’s Guide to Ravenloft (5e)',
    accessionNumber: 'ACC. RVL-351-KTR',
    imagePath: '/src/assets/images/veil_katarina_castle_1796526993390.jpg',
    imageAlt:
      'Cloaked figure standing on a rain-slicked stone parapet gazing across mist toward Castle Ravenloft under a pale crescent moon',
    figureCaption:
      'Fig. 5 — Study of the eastern parapet at Castle Ravenloft, traditionally associated with the maid Katarina.',
    pullQuote:
      'She made a pact with Mother Night, trading her youth for ageless foresight—and even the Dark Powers judged her worthy of Strahd’s throne.',
    pullQuoteSource: 'Curse of Strahd, Appendix D Dossier',
    leadParagraph:
      'A decade after the Annis Hag reveal, Fifth Edition’s Curse of Strahd delivered a fourth, wholly personal curveball. Madam Eva’s true birth name is Katarina—and the blood running in her veins is not merely Vistani, but royal von Zarovich.',
    bodyParagraphs: [
      {
        text: 'Born of an illicit union between King Barov von Zarovich and a Vistani woman, Katarina is Strahd’s secret half-sister. Concealing her lineage, she infiltrated Castle Ravenloft in the humble guise of a castle maid, watching Strahd’s slow descent into obsession and ruin from within his own halls.',
        noteId: 1,
      },
      {
        text: 'After the bloodbath of Sergei and Tatyana’s wedding sealed Barovia in the Mists, Katarina fled the castle and forged a fateful bargain with Mother Night. In exchange for the outward bloom of her youth, the shadowed deity granted her ageless foresight and the enduring power to guide heroes toward her brother’s redemption—or destruction.',
        noteId: 2,
      },
      {
        text: 'Most chilling of all is a single line tucked into her dossier: the Dark Powers themselves deemed Madam Eva worthy of replacing Strahd as Darklord of Barovia. She possesses every ounce of power and tragedy required to claim the valley’s cursed crown—yet she refused it, choosing instead to wait by Tser Pool with a deck of Tarokka cards.',
        noteId: 3,
      },
    ],
    accessionMeta: [
      { label: 'Accession Number', value: 'ACC. RVL-351-KTR' },
      { label: 'Primary Source', value: 'Curse of Strahd (2016), Appendix D' },
      { label: 'Birth Identity', value: 'Katarina, daughter of King Barov & a Vistani woman' },
      { label: 'Patron Deity', value: 'Mother Night (bargain of youth for foresight)' },
      { label: 'Darklord Verdict', value: 'Deemed worthy by the Dark Powers; declined' },
    ],
    marginNotes: [
      {
        id: 1,
        citation: 'Curse of Strahd, p. 233',
        title: 'The Maid Inside the Castle',
        body: 'Strahd never learned that the quiet maid who served inside Ravenloft before the Sundering was his own half-sister—a secret Eva guards even four centuries later.',
      },
      {
        id: 2,
        citation: 'Barovian Faiths Archive',
        title: 'Mother Night’s Bargain',
        body: 'In 5e, Eva’s aged form is not Fluid Time or hag illusion, but the literal price paid to Mother Night so she might live long enough to undo her brother’s curse.',
      },
      {
        id: 3,
        citation: 'Curse of Strahd, Appendix D',
        title: 'Worthy of the Throne',
        body: 'The Dark Powers rarely offer dominion lightly. That Eva qualifies as a Darklord candidate implies her ambition, grief, or capacity for darkness rivals Strahd’s own.',
      },
    ],
    brainMeltSummary:
      'She was secretly King Barov’s daughter working as a maid in Castle Ravenloft, traded her youth to Mother Night, and turned down the Dark Powers’ offer to become Darklord.',
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'war-time',
    barovianYear: 'Pre-History',
    numericYear: -200,
    subjectiveOrder: 1,
    title: 'The War for All Time',
    eraTag: '2e Vistani Myth',
    linearSummary:
      'Before Barovia enters the Mists, the Manusa tasque wrests temporal sight from the gods—a secret the divinities regret ever surrendering.',
    fluidSummary:
      'For a Zarovan seer, the War for All Time is not distant antiquity; it echoes as an open wound beside every Tarokka spread.',
    keyFigures: 'The Manusa · The Ancient Gods',
  },
  {
    id: 'fanes-era',
    barovianYear: 'c. 300 BC',
    numericYear: 300,
    subjectiveOrder: 2,
    title: 'Reign of the Three Wilderness Fanes',
    eraTag: '3.5e Expedition',
    linearSummary:
      'Three primordial hags—the Forest Fane Annis, the Drowned Lady, and Baba Zelenna—preside over Barovia’s standing stones before King Barov’s armies arrive.',
    fluidSummary:
      'If folded into a unified Eva, the Forest Fane stands as her oldest terrestrial anchor—existing before Strahd ever named the valley.',
    keyFigures: 'Forest Fane Annis · Drowned Lady · Baba Zelenna',
  },
  {
    id: 'wedding',
    barovianYear: '351 BC',
    numericYear: 351,
    subjectiveOrder: 3,
    title: 'Castle Ravenloft & Mother Night’s Pact',
    eraTag: '5e Curse of Strahd',
    linearSummary:
      'Katarina, secret half-sister to Strahd working as a castle maid, flees the massacre of Sergei’s wedding and trades her youth to Mother Night for ageless sight.',
    fluidSummary:
      'Eva walks away from Castle Ravenloft carrying grief heavy enough to age her decades in a single night.',
    keyFigures: 'Katarina · Strahd von Zarovich · King Barov · Mother Night',
  },
  {
    id: 'murder-495',
    barovianYear: '495 BC',
    numericYear: 495,
    subjectiveOrder: 6,
    title: 'Assassination by Jacqueline Montarri',
    eraTag: '3e Gazetteer I Paradox',
    linearSummary:
      'Historical chronicles record that the cursed thief Jacqueline Montarri murders Madam Eva in Barovia—two and a half centuries before her Tser Pool sightings.',
    fluidSummary:
      'THE PARADOX LOOP: In Eva’s personal chronology, this 495 BC death has NOT happened yet. It awaits her at the very end of her subjective journey.',
    keyFigures: 'Madam Eva · Jacqueline Montarri',
  },
  {
    id: 'invidia-trap',
    barovianYear: 'c. 740 BC',
    numericYear: 740,
    subjectiveOrder: 4,
    title: 'Malocchio Aderre Trapped in Invidia',
    eraTag: '3e Gazetteer IV',
    linearSummary:
      'After the Gentleman Caller’s half-fiend son begins teleporting Darklords out of Ravenloft, Madam Eva intervenes to seal Malocchio inside Invidia.',
    fluidSummary:
      'Still alive centuries after her recorded death, Eva counters the Gentleman Caller’s bloodline gambit across the Core.',
    keyFigures: 'Madam Eva · Malocchio Aderre · The Gentleman Caller',
  },
  {
    id: 'gazetteer-755',
    barovianYear: '755 BC',
    numericYear: 755,
    subjectiveOrder: 5,
    title: 'Tser Pool & Azalin’s Secret Dossier',
    eraTag: '3e Gazetteer I–V / 5e Present',
    linearSummary:
      'Madam Eva reads the Tarokka at Tser Pool while Azalin Rex’s unwitting investigator maps the Dukkar bloodline and the Caller plots to make Eva feel young again.',
    fluidSummary:
      'From 755 BC, Eva looks forward—not backward—toward the distant future day when she will cross paths with Jacqueline Montarri in 495 BC.',
    keyFigures: 'Madam Eva · Azalin Rex · Investigator “S” · Gentleman Caller',
  },
];

export const PERCEIVED_AGE_STATES: PerceivedAgeState[] = [
  {
    min: 18,
    max: 34,
    label: 'The Maiden (Feels 22–34)',
    witnessImpression:
      'Sharp dark eyes, steady hands, silver bracelets chiming with restless vigor. Visitors mistake her for a young Zarovan scout—until they notice the centuries in her voice.',
    activeFaction: 'The Gentleman Caller’s Endgame',
    loreNote:
      'This is precisely the emotional state the Gentleman Caller seeks to trigger: by making Madam Eva feel young again, he aims to bend her Fluid Time and sire the ultimate Dukkar.',
  },
  {
    min: 35,
    max: 62,
    label: 'The Raunie Matriarch (Feels 35–62)',
    witnessImpression:
      'Commanding, razor-tongued, and unbowed. She bargains as an equal with princes of the Mists and speaks of the War for All Time as if it ended last autumn.',
    activeFaction: 'Azalin Rex’s Shadow Investigation',
    loreNote:
      'In her matriarchal bearing, Eva actively maneuvers against Malocchio Aderre and stays three steps ahead of Darkon’s covert bloodline archivists.',
  },
  {
    min: 63,
    max: 88,
    label: 'The Tser Pool Seer (Feels 63–88)',
    witnessImpression:
      'Hunched over crimson cloth by tallow candlelight, weathered fingers sliding Tarokka cards across oak. Outlanders see a harmless fortune-teller and lower their guard.',
    activeFaction: 'Strahd von Zarovich & Barovian Adventurers',
    loreNote:
      'The canonical mask worn in both classic Barovia and Curse of Strahd—either the price paid to Mother Night by Katarina, or a deliberate choice of Zarovan Fluid Time.',
  },
  {
    min: 89,
    max: 100,
    label: 'Beyond Mortal Reckoning (Unbound)',
    witnessImpression:
      'Shadows lengthen unnaturally along the tent canvas. Her silhouette flickers between an iron-clawed forest crone, a crowned shadow of Ravenloft, and a woman standing outside time.',
    activeFaction: 'The Dark Powers & The Wilderness Fanes',
    loreNote:
      'At the edge of her masks, the 3.5e Annis Hag of the Forest Fane and the 5e Darklord candidate converge into an entity older and deeper than Strahd’s curse.',
  },
];

export const CONSPIRACY_NODES: ConspiracyNode[] = [
  {
    id: 'eva',
    name: 'Madam Eva',
    role: 'The Center of Four Contradictions',
    cluster: 'center',
    edition: '2e · 3e · 3.5e · 5e',
    x: 420,
    y: 230,
    summary:
      'Zarovan raunie bound to Fluid Time, matriarch of a reality-breaking bloodline, disguised Annis Hag of the Forest Fane, and secret half-sister to Strahd von Zarovich.',
    connectionToEva: 'Every thread in Barovia’s hidden history knots around her table at Tser Pool.',
    canonicalCitation: 'Gazetteer I · Expedition to Castle Ravenloft · Curse of Strahd',
  },
  {
    id: 'caller',
    name: 'The Gentleman Caller',
    role: 'Incubus Architect of the Dukkars',
    cluster: 'dukkar',
    edition: '3e Gazetteers · Carnival',
    x: 165,
    y: 105,
    summary:
      'A cunning incubus roaming the Core who lured the celestial Isolde into Ravenloft and discovered that siring sons on Zarovan women births Dukkars who can break the Mists.',
    connectionToEva:
      'His ultimate ambition is seducing Madam Eva—using his powers to make her feel young again—to conceive a Dukkar strong enough to shatter the Demiplane of Dread.',
    canonicalCitation: 'Ravenloft Gazetteer Vols. I–V',
  },
  {
    id: 'malocchio',
    name: 'Malocchio Aderre',
    role: 'Half-Fiend Dukkar & Darklord of Invidia',
    cluster: 'dukkar',
    edition: '3e Gazetteer IV',
    x: 120,
    y: 255,
    summary:
      'Son of the Gentleman Caller and Gabrielle Aderre, implied to descend from Madam Eva’s own Zarovan line. Possessed the terrifying ability to teleport Darklords out of Ravenloft.',
    connectionToEva:
      'Madam Eva personally intervened to stop his rampage, engineering the events that trapped him behind the borders of Invidia.',
    canonicalCitation: 'Ravenloft Gazetteer IV (Invidia)',
  },
  {
    id: 'azalin',
    name: 'Azalin Rex',
    role: 'Lich-King of Darkon',
    cluster: 'dukkar',
    edition: '3e Gazetteers I–V',
    x: 215,
    y: 380,
    summary:
      'Obsessed with escaping the Demiplane of Dread, Azalin secretly commissioned the field researcher known as “S” to traverse the Core and map every rumor of the Caller’s spawn.',
    connectionToEva:
      'Spent five Gazetteer volumes covertly charting Madam Eva’s bloodline to locate a Dukkar weapon capable of breaking his prison.',
    canonicalCitation: 'Gazetteer I–V Framing Epistles',
  },
  {
    id: 'isolde',
    name: 'Isolde',
    role: 'Celestial Captive of the Carnival',
    cluster: 'dukkar',
    edition: '2e / 3e Carnival',
    x: 310,
    y: 72,
    summary:
      'An angelic hunter tricked into entering the Mists by the Gentleman Caller and bound to guard the traveling Carnival.',
    connectionToEva:
      'Shares the same fiendish nemesis; Isolde’s pursuit of the Gentleman Caller runs parallel to Eva’s defense of the Zarovan line.',
    canonicalCitation: 'Carnival (1999)',
  },
  {
    id: 'montarri',
    name: 'Jacqueline Montarri',
    role: 'The Assassin from 495 BC',
    cluster: 'dukkar',
    edition: '3e Gazetteer I',
    x: 370,
    y: 410,
    summary:
      'A cursed Barovian thief condemned to steal heads to maintain her stolen beauty, recorded in history as Madam Eva’s killer in 495 BC.',
    connectionToEva:
      'Murdered Eva over 260 years ago—yet because of Fluid Time, that fatal encounter still waits in Madam Eva’s personal future.',
    canonicalCitation: 'Ravenloft Gazetteer I',
  },
  {
    id: 'drowned',
    name: 'The Drowned Lady',
    role: 'Sea Hag of the Swamp Fane',
    cluster: 'fanes',
    edition: '3.5e Expedition',
    x: 685,
    y: 115,
    summary:
      'Primordial Sea Hag who guarded Barovia’s Swamp Fane long before King Barov’s banners crossed the Balinok Mountains.',
    connectionToEva:
      'Sister guardian in the 3.5e Barovian Fane triad alongside Madam Eva (the Forest Fane Annis Hag).',
    canonicalCitation: 'Expedition to Castle Ravenloft (2006)',
  },
  {
    id: 'zelenna',
    name: 'Baba Zelenna',
    role: 'Green Hag of the Mountain Fane',
    cluster: 'fanes',
    edition: '3.5e Expedition',
    x: 720,
    y: 255,
    summary:
      'Ancient Green Hag commanding the high Mountain Fane before Strahd desecrated the valley’s three wilderness sanctuaries.',
    connectionToEva:
      'Completed the pre-Strahd hag triad with Madam Eva and the Drowned Lady.',
    canonicalCitation: 'Expedition to Castle Ravenloft (2006)',
  },
  {
    id: 'strahd',
    name: 'Strahd von Zarovich',
    role: 'Vampire Darklord of Barovia',
    cluster: 'zarovich',
    edition: 'All Editions (5e Half-Brother)',
    x: 640,
    y: 380,
    summary:
      'Conqueror of Barovia and eternal prisoner of Castle Ravenloft. Corrupted the Fanes in 3.5e and unwittingly employed his own half-sister as a maid in 5e.',
    connectionToEva:
      'In 5e, Strahd is Katarina’s half-brother; Eva seeks heroes to shatter his curse while rejecting the Dark Powers’ offer to take his throne.',
    canonicalCitation: 'Curse of Strahd (2016)',
  },
  {
    id: 'barov',
    name: 'King Barov',
    role: 'Father of Strahd & Katarina',
    cluster: 'zarovich',
    edition: '5e Curse of Strahd',
    x: 525,
    y: 80,
    summary:
      'Patriarch of the von Zarovich line whose secret affair with a Vistani woman produced Katarina.',
    connectionToEva:
      'Gives 5e Madam Eva royal Barovian blood—transforming her vendetta into an intimate family tragedy.',
    canonicalCitation: 'Curse of Strahd, Appendix D',
  },
  {
    id: 'mothernight',
    name: 'Mother Night',
    role: 'Shadowed Deity of Barovia',
    cluster: 'zarovich',
    edition: '5e Curse of Strahd',
    x: 505,
    y: 410,
    summary:
      'Dark patron worshipped across Barovia’s nocturnal hills, granter of bitter bargains.',
    connectionToEva:
      'Accepted Katarina’s youth in exchange for ageless prophetic sight so she could endure across centuries to free Strahd.',
    canonicalCitation: 'Curse of Strahd, Appendix D',
  },
];

export const CONSPIRACY_EDGES: ConspiracyEdge[] = [
  { from: 'eva', to: 'caller', relationType: 'conspiracy', label: 'Endgame seduction target', cluster: 'dukkar' },
  { from: 'caller', to: 'malocchio', relationType: 'bloodline', label: 'Sire of half-fiend Dukkar', cluster: 'dukkar' },
  { from: 'eva', to: 'malocchio', relationType: 'bloodline', label: 'Implied ancestor / trapped him in Invidia', cluster: 'dukkar' },
  { from: 'azalin', to: 'eva', relationType: 'conspiracy', label: 'Covert bloodline mapping via “S”', cluster: 'dukkar' },
  { from: 'azalin', to: 'malocchio', relationType: 'conspiracy', label: 'Tracks Caller’s escape-capable spawn', cluster: 'dukkar' },
  { from: 'caller', to: 'isolde', relationType: 'conspiracy', label: 'Lured celestial into the Mists', cluster: 'dukkar' },
  { from: 'eva', to: 'montarri', relationType: 'conspiracy', label: 'Killed Eva in 495 BC (Eva’s future)', cluster: 'dukkar' },
  { from: 'eva', to: 'drowned', relationType: 'pact', label: 'Pre-Strahd Fane Hag sisterhood', cluster: 'fanes' },
  { from: 'eva', to: 'zelenna', relationType: 'pact', label: 'Pre-Strahd Fane Hag sisterhood', cluster: 'fanes' },
  { from: 'drowned', to: 'zelenna', relationType: 'pact', label: 'Swamp & Mountain Fane covenant', cluster: 'fanes' },
  { from: 'barov', to: 'eva', relationType: 'bloodline', label: 'Secret father of Katarina', cluster: 'zarovich' },
  { from: 'barov', to: 'strahd', relationType: 'bloodline', label: 'Father of Strahd', cluster: 'zarovich' },
  { from: 'eva', to: 'strahd', relationType: 'bloodline', label: 'Secret half-siblings · rival heirs', cluster: 'zarovich' },
  { from: 'eva', to: 'mothernight', relationType: 'pact', label: 'Traded youth for ageless foresight', cluster: 'zarovich' },
];

export const EDITION_MATRIX: EditionMatrixRow[] = [
  {
    dimension: 'True Species / Nature',
    zarovan2e3e: 'Vistani (Zarovan Raunie, Manusa Tasque)',
    gazetteerDukkar: 'Zarovan Matriarch of reality-breaking lineage',
    expedition35e: 'Annis Hag disguised as an aged seer',
    curseOfStrahd5e: 'Human / Vistani-royal half-blood (Katarina)',
  },
  {
    dimension: 'Origin of Powers',
    zarovan2e3e: 'Temporal sight pried from gods in War for All Time',
    gazetteerDukkar: 'Fluid Time + Zarovan blood potent enough to pierce Mists',
    expedition35e: 'Primordial Forest Fane guardian predating Strahd',
    curseOfStrahd5e: 'Bargain with Mother Night trading youth for foresight',
  },
  {
    dimension: 'Relationship to Strahd',
    zarovan2e3e: 'Uneasy ancient accord between Vistani and lord',
    gazetteerDukkar: 'Independent power player across the wider Core',
    expedition35e: 'Displaced wilderness sovereign opposing his Fane theft',
    curseOfStrahd5e: 'Secret half-sister who served as a maid in Ravenloft',
  },
  {
    dimension: 'Mortality & Fate',
    zarovan2e3e: 'Killed by Jacqueline Montarri in 495 BC (in Eva’s future)',
    gazetteerDukkar: 'Target of the Gentleman Caller’s rejuvenation plot',
    expedition35e: 'Ancient monstrous fey bound to Barovia’s soil',
    curseOfStrahd5e: 'Ageless until Strahd’s curse is broken',
  },
  {
    dimension: 'Darklord Standing',
    zarovan2e3e: 'Outside Darklord chains; walks freely through Mists',
    gazetteerDukkar: 'Engineered Malocchio Aderre’s Darklord prison',
    expedition35e: 'Rival ancient power beneath Strahd’s stolen mantle',
    curseOfStrahd5e: 'Deemed worthy by the Dark Powers to replace Strahd',
  },
];

export const RECONCILIATION_THEORIES: ReconciliationTheory[] = [
  {
    id: 'one-being',
    title: 'The Grand Unification (One Woman, Four Masks)',
    tagline: 'Every edition is true—only the sequence was scrambled.',
    explanation:
      'Katarina, illegitimate daughter of King Barov, fled Castle Ravenloft and struck her bargain with Mother Night—who in Barovia’s oldest tongue is the primal spirit of the Forest Fane. Absorbing the Annis Hag’s mantle granted her the Zarovan secret of Fluid Time, letting her walk centuries backward to become the ancestor of Malocchio Aderre before finally stepping into Jacqueline Montarri’s blade in 495 BC.',
    tableImpact:
      'Best for long-running Ravenloft campaigns where players uncover increasingly wild journals across Barovia and Darkon.',
    unresolvedKnot:
      'Requires reconciling Katarina’s 351 BC birth with the Forest Fane predating Strahd—unless Fluid Time let her inhabit the Fane before she was born.',
  },
  {
    id: 'fractured-mists',
    title: 'The Fractured Mists (Domain Echoes)',
    tagline: 'The Dark Powers rewrite Barovia whenever the cycle resets.',
    explanation:
      'Just as Tatyana reincarnates into fresh forms across centuries, the Mists reshape Madam Eva to suit whichever incarnation of Barovia the Dark Powers are staging. In the Core continuity she is a Zarovan time-walker; in the isolated 5e Domain of Dread she is reborn as Strahd’s half-sister Katarina, with faint echoes of her hag and time-walking selves bleeding through her Tarokka readings.',
    tableImpact:
      'Cleanest explanation for Dungeon Masters mixing 5e Curse of Strahd with 3e Gazetteer sourcebooks without breaking internal rules.',
    unresolvedKnot:
      'Leaves open whether Madam Eva remembers her other editions—and if she knows which cycle the players are standing inside.',
  },
  {
    id: 'unreliable-archive',
    title: 'The Deliberate Mirage (Counter-Intelligence)',
    tagline: 'Eva planted three of the legends herself to stay alive.',
    explanation:
      'When an incubus wants to seduce you to birth an apocalypse, Azalin Rex has spies mapping your bloodline, and a vampire lord rules the valley, anonymity is survival. Eva seeded Barovian folklore with incompatible truths—whispering of an Annis Hag to frighten castle scouts, letting 495 BC death records stand to throw off Darkon, and telling each edition’s chronicler only the veil they could bear.',
    tableImpact:
      'Turns Madam Eva into the ultimate unreliable patron: every rumor players hear about her in Vallaki or Krezk contradicts the last.',
    unresolvedKnot:
      'Forces the group to decide which single veil is the real Eva—and what happens when they confront her with the other three.',
  },
];

export const TAROKKA_DECK: TarokkaCard[] = [
  {
    id: 'seer',
    name: 'The Seer',
    roman: 'I',
    archetype: 'Zarovan Fluid Time',
    veilLink: 'zarovan',
    motif: 'hourglass',
    inscription: '“Time is a road only mortals walk in one direction.”',
    readingNote:
      'Points straight to Gazetteer I: Eva remembers centuries that have not yet arrived, and walks beside travelers knowing her own funeral took place in 495 BC.',
  },
  {
    id: 'tempter',
    name: 'The Tempter',
    roman: 'II',
    archetype: 'The Gentleman Caller',
    veilLink: 'dukkar',
    motif: 'rose',
    inscription: '“To break the Mists, make the old woman remember her youth.”',
    readingNote:
      'Reveals the Dukkar conspiracy: the incubus who ensnared Isolde now circles Tser Pool, seeking to weaponize Eva’s Fluid Time to conceive a reality-piercing heir.',
  },
  {
    id: 'raven',
    name: 'The Forest Stone',
    roman: 'III',
    archetype: 'The Forest Fane Annis',
    veilLink: 'fane',
    motif: 'oak',
    inscription: '“Beneath the shawl of silk lie iron claws and ancient moss.”',
    readingNote:
      'Draws back the 3.5e Expedition veil: before Strahd’s banners entered the valley, Eva stood as the Annis Hag of the Forest Fane alongside the Drowned Lady and Baba Zelenna.',
  },
  {
    id: 'darklord',
    name: 'The Darklord',
    roman: 'IV',
    archetype: 'The Declined Throne',
    veilLink: 'katarina',
    motif: 'crown',
    inscription: '“The Mists offered her the valley, and she left the crown in the ash.”',
    readingNote:
      'Uncovers 5e’s starkest footnote: the Dark Powers judged Katarina worthy to replace her half-brother Strahd as Darklord of Barovia, yet she refused.',
  },
  {
    id: 'ghost',
    name: 'The Ghost',
    roman: 'V',
    archetype: '495 BC Assassination',
    veilLink: 'zarovan',
    motif: 'blade',
    inscription: '“Jacqueline Montarri already claimed a life that has not yet ended.”',
    readingNote:
      'Marks the temporal knot at the heart of classic Ravenloft—Eva’s death in 495 BC sits patiently ahead of her on the Zarovan spiral.',
  },
  {
    id: 'marionette',
    name: 'The Marionette',
    roman: 'VI',
    archetype: 'Azalin’s Unwitting Spy',
    veilLink: 'dukkar',
    motif: 'mist',
    inscription: '“A scholar writes five volumes, never seeing whose hand holds the quill.”',
    readingNote:
      'Exposes Darkon’s quiet war: Azalin Rex used the Gazetteer investigator “S” to trace Eva’s bloodline and track Malocchio Aderre’s Mist-breaking kin.',
  },
  {
    id: 'innocent',
    name: 'The Maid',
    roman: 'VII',
    archetype: 'Katarina in Castle Ravenloft',
    veilLink: 'katarina',
    motif: 'moon',
    inscription: '“King Barov’s hidden daughter swept the halls of her brother’s doom.”',
    readingNote:
      'Links Eva directly to royal von Zarovich blood—a hidden half-sister who struck her bargain with Mother Night after the tragedy of Sergei’s wedding.',
  },
  {
    id: 'broken',
    name: 'The Broken One',
    roman: 'VIII',
    archetype: 'Malocchio in Invidia',
    veilLink: 'dukkar',
    motif: 'raven',
    inscription: '“He tore Darklords from their cages until his own ancestor locked the door.”',
    readingNote:
      'Recalls Malocchio Aderre’s brief terror across the Core—and Madam Eva’s ruthless precision in sealing her implied descendant inside Invidia.',
  },
  {
    id: 'mirror',
    name: 'The Mirror',
    roman: 'IX',
    archetype: 'Four Veils Reflected',
    veilLink: 'fane',
    motif: 'mirror',
    inscription: '“Look once and see a crone; look twice and see four irreconcilable truths.”',
    readingNote:
      'Reminds every lore scholar why Madam Eva breaks brains: no single edition contains her, and pulling any thread drags the other three out of the fog.',
  },
];
