import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronDown,
  Flame,
  Music2,
  Pause,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import {
  RavenloftAudioEngine,
  SOUNDSCAPE_PRESETS,
  type SoundscapeMix,
  type SoundscapePresetId,
} from '../utils/ravenloftAudioEngine';

const STORAGE_KEY = 'eva-dossier-soundscape-v1';

interface StoredAudioPrefs {
  preset: SoundscapePresetId | 'custom';
  mix: SoundscapeMix;
}

const DEFAULT_PREFS: StoredAudioPrefs = {
  preset: 'tser-pool',
  mix: {
    master: 0.55,
    fire: 0.65,
    wind: 0.55,
    vistani: 0.45,
  },
};

function loadStoredPrefs(): StoredAudioPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<StoredAudioPrefs>;
    if (!parsed.mix) return DEFAULT_PREFS;
    return {
      preset: parsed.preset ?? 'tser-pool',
      mix: {
        master: clamp01(parsed.mix.master ?? DEFAULT_PREFS.mix.master),
        fire: clamp01(parsed.mix.fire ?? DEFAULT_PREFS.mix.fire),
        wind: clamp01(parsed.mix.wind ?? DEFAULT_PREFS.mix.wind),
        vistani: clamp01(parsed.mix.vistani ?? DEFAULT_PREFS.mix.vistani),
      },
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function clamp01(n: number): number {
  if (Number.isNaN(n)) return 0.5;
  return Math.max(0, Math.min(1, n));
}

interface AmbientSoundscapePlayerProps {
  isInsideVardo: boolean;
}

export function AmbientSoundscapePlayer({ isInsideVardo }: AmbientSoundscapePlayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const engineRef = useRef<RavenloftAudioEngine | null>(null);

  const [prefs, setPrefs] = useState<StoredAudioPrefs>(loadStoredPrefs);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  // Persist user mix preferences cleanly in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [prefs]);

  // Dispose audio context only on full app unmount so playback persists across all chambers
  useEffect(() => {
    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  // Sync mix changes smoothly to active audio engine
  useEffect(() => {
    engineRef.current?.updateMix(prefs.mix);
  }, [prefs.mix]);

  // Adapt subtle room acoustics when stepping inside the vardo vs outside in the mist
  useEffect(() => {
    engineRef.current?.setInteriorAcoustics(isInsideVardo);
  }, [isInsideVardo]);

  // Allow Escape key to collapse the mixer drawer without stopping playback
  useEffect(() => {
    if (!isExpanded) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isExpanded]);

  const getEngine = () => {
    if (!engineRef.current) {
      const engine = new RavenloftAudioEngine();
      engine.setInteriorAcoustics(isInsideVardo);
      engine.updateMix(prefs.mix);
      engineRef.current = engine;
    }
    return engineRef.current;
  };

  const handleTogglePlay = async () => {
    const engine = getEngine();
    if (isPlaying) {
      engine.pause();
      setIsPlaying(false);
    } else {
      const started = await engine.play();
      setIsPlaying(started);
    }
  };

  const handleSelectPreset = async (presetId: SoundscapePresetId) => {
    const found = SOUNDSCAPE_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    const nextMix: SoundscapeMix = {
      master: prefs.mix.master > 0.05 ? prefs.mix.master : 0.55,
      ...found.mix,
    };
    setPrefs({ preset: presetId, mix: nextMix });

    const engine = getEngine();
    engine.updateMix(nextMix);
    if (!isPlaying) {
      const started = await engine.play();
      setIsPlaying(started);
    }
  };

  const handleChannelChange = (key: keyof SoundscapeMix, rawPercent: number) => {
    const value = clamp01(rawPercent / 100);
    setPrefs((prev) => ({
      preset: key === 'master' ? prev.preset : 'custom',
      mix: {
        ...prev.mix,
        [key]: value,
      },
    }));
  };

  const activePresetLabel =
    prefs.preset === 'custom'
      ? 'Custom Mix'
      : SOUNDSCAPE_PRESETS.find((p) => p.id === prefs.preset)?.label ?? 'Tser Pool';

  return (
    <aside
      aria-label="Ambient Ravenloft soundscape player"
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end"
    >
      {/* Expandable Archival Mixer Panel */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-2.5 w-[308px] sm:w-[332px] border border-[#CFC6B4] bg-[#FAF6EE]/98 p-4 shadow-[0_14px_34px_rgba(24,18,14,0.22)] backdrop-blur-md dark:border-[#36302C] dark:bg-[#191513]/98 dark:shadow-[0_16px_38px_rgba(0,0,0,0.6)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#E2DACB] pb-3 dark:border-[#2B2521]">
              <div>
                <p className="font-mono-tabular text-[10px] text-[#8C1D24] dark:text-[#E08A7B]">
                  {isInsideVardo ? 'Inside Vardo Acoustics' : 'Tser Pool Open Air'}
                </p>
                <h2 className="mt-0.5 font-display text-lg font-semibold text-[#1C1917] dark:text-[#F5EFE6]">
                  Ravenloft Soundscape
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                aria-label="Collapse soundscape mixer"
                className="flex h-8 w-8 items-center justify-center border border-[#D6CEBE] text-[#575049] transition-colors hover:border-[#8C1D24] hover:text-[#1C1917] dark:border-[#36302C] dark:text-[#A39A8E] dark:hover:border-[#D98A7A] dark:hover:text-[#F5EFE6] cursor-pointer"
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scene Presets */}
            <div className="mt-3">
              <div
                role="group"
                aria-label="Soundscape atmosphere presets"
                className="grid grid-cols-3 gap-1"
              >
                {SOUNDSCAPE_PRESETS.map((preset) => {
                  const isActive = prefs.preset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => void handleSelectPreset(preset.id)}
                      className={`min-h-[34px] border px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
                        isActive
                          ? 'border-[#8C1D24] bg-[#8C1D24] text-[#FBF9F5] dark:border-[#B83B3B] dark:bg-[#B83B3B]'
                          : 'border-[#D6CEBE] bg-[#F2EEE6] text-[#4B453F] hover:border-[#9E9589] hover:text-[#1C1917] dark:border-[#2E2926] dark:bg-[#141110] dark:text-[#B5ACA0] dark:hover:text-[#F2ECE1]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Individual Ambient Layer Sliders */}
            <div className="mt-4 space-y-3">
              {/* Crackling Fire */}
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="sound-fire"
                    className="inline-flex items-center gap-1.5 font-medium text-[#292524] dark:text-[#E5DDD0]"
                  >
                    <Flame className="h-3.5 w-3.5 text-[#8C1D24] dark:text-[#E08A7B]" aria-hidden="true" />
                    Crackling Fire
                  </label>
                  <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                    {Math.round(prefs.mix.fire * 100)}%
                  </span>
                </div>
                <input
                  id="sound-fire"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(prefs.mix.fire * 100)}
                  onChange={(e) => handleChannelChange('fire', Number(e.target.value))}
                  className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#8C1D24] dark:accent-[#D98A7A]"
                />
              </div>

              {/* Distant Howling Wind */}
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="sound-wind"
                    className="inline-flex items-center gap-1.5 font-medium text-[#292524] dark:text-[#E5DDD0]"
                  >
                    <Wind className="h-3.5 w-3.5 text-[#5A5248] dark:text-[#B5ACA0]" aria-hidden="true" />
                    Howling Wind
                  </label>
                  <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                    {Math.round(prefs.mix.wind * 100)}%
                  </span>
                </div>
                <input
                  id="sound-wind"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(prefs.mix.wind * 100)}
                  onChange={(e) => handleChannelChange('wind', Number(e.target.value))}
                  className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#8C1D24] dark:accent-[#D98A7A]"
                />
              </div>

              {/* Faint Vistani Music */}
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="sound-vistani"
                    className="inline-flex items-center gap-1.5 font-medium text-[#292524] dark:text-[#E5DDD0]"
                  >
                    <Music2 className="h-3.5 w-3.5 text-[#8C652D] dark:text-[#E6B87A]" aria-hidden="true" />
                    Vistani Strings
                  </label>
                  <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                    {Math.round(prefs.mix.vistani * 100)}%
                  </span>
                </div>
                <input
                  id="sound-vistani"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(prefs.mix.vistani * 100)}
                  onChange={(e) => handleChannelChange('vistani', Number(e.target.value))}
                  className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#8C1D24] dark:accent-[#D98A7A]"
                />
              </div>
            </div>

            {/* Master Volume Footer */}
            <div className="mt-4 border-t border-[#E2DACB] pt-3 dark:border-[#2B2521]">
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="sound-master"
                  className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] text-[#575049] dark:text-[#A39A8E]"
                >
                  {prefs.mix.master === 0 ? (
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  Master Volume
                </label>
                <span className="font-mono-tabular text-[11px] text-[#6B6258] dark:text-[#9E9589]">
                  {Math.round(prefs.mix.master * 100)}%
                </span>
              </div>
              <input
                id="sound-master"
                type="range"
                min={0}
                max={100}
                value={Math.round(prefs.mix.master * 100)}
                onChange={(e) => handleChannelChange('master', Number(e.target.value))}
                className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#8C1D24] dark:accent-[#D98A7A]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Persistent Floating Control Dock */}
      <div className="flex items-center border border-[#CFC6B4] bg-[#FAF6EE]/95 shadow-[0_8px_24px_rgba(24,18,14,0.16)] backdrop-blur-md dark:border-[#36302C] dark:bg-[#191513]/95 dark:shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
        <button
          type="button"
          onClick={() => void handleTogglePlay()}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause ambient soundscape' : 'Play ambient soundscape'}
          className={`inline-flex min-h-[42px] items-center gap-2 px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8C1D24] ${
            isPlaying
              ? 'bg-[#8C1D24] text-[#FBF9F5] hover:bg-[#70161C] dark:bg-[#B83B3B] dark:hover:bg-[#9E2E2E]'
              : 'text-[#1C1917] hover:bg-[#EFECE5] dark:text-[#F2ECE1] dark:hover:bg-[#241F1C]'
          }`}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{isPlaying ? activePresetLabel : 'Ambience'}</span>
        </button>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-label={isExpanded ? 'Hide soundscape mixer' : 'Open soundscape mixer'}
          className="inline-flex min-h-[42px] items-center gap-1.5 border-l border-[#D6CEBE] px-3 py-2 font-mono-tabular text-[11px] text-[#575049] transition-colors hover:bg-[#EFECE5] hover:text-[#1C1917] dark:border-[#2E2926] dark:text-[#A39A8E] dark:hover:bg-[#241F1C] dark:hover:text-[#F2ECE1] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8C1D24]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Mix</span>
        </button>
      </div>
    </aside>
  );
}
