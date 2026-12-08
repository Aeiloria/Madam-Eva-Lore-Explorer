import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import {
  HERO_PORTRAIT_PATH,
  VARDO_EXTERIOR_PATH,
} from '../data/evaLore';

interface VardoFrontPageProps {
  onEnterParlor: () => void;
  onEnterTarokka?: () => void;
}

function MoonTriangleDoorSvg({
  className,
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  const woodGradientId = useId();
  return (
    <svg
      viewBox="0 0 120 156"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {filled && (
        <defs>
          <linearGradient
            id={woodGradientId}
            x1="60"
            y1="12"
            x2="60"
            y2="144"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2C1C18" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#1E1310" stopOpacity="0.97" />
            <stop offset="100%" stopColor="#130C0A" stopOpacity="0.98" />
          </linearGradient>
        </defs>
      )}
      {/* Gothic pointed wooden arch */}
      <path
        d="M18 144V58C18 30 60 12 60 12C60 12 102 30 102 58V144H18Z"
        fill={filled ? `url(#${woodGradientId})` : 'none'}
        stroke="currentColor"
        strokeWidth={filled ? '2' : '1.6'}
      />
      <path
        d="M28 136V62C28 40 60 25 60 25C60 25 92 40 92 62V136"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      {/* Crescent Moon */}
      <path
        d="M67 45C59 46 54 53 56 61C58 68 65 72 72 70C66 76 56 74 51 67C46 60 49 50 56 46C60 43 64 43 67 45Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Carved Triangle Sigil */}
      <path
        d="M60 82L82 124H38L60 82Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M60 95L72 118H48L60 95Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.7"
      />
      <circle cx="60" cy="110" r="3" fill="currentColor" />
      {filled && (
        <>
          <circle cx="88" cy="84" r="2.2" fill="currentColor" />
          <circle cx="88" cy="89" r="4.8" stroke="currentColor" strokeWidth="1.4" />
        </>
      )}
    </svg>
  );
}

export function VardoFrontPage({
  onEnterParlor,
  onEnterTarokka,
}: VardoFrontPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isDoorHovered, setIsDoorHovered] = useState<boolean>(false);
  const [isDoorOptionVisible, setIsDoorOptionVisible] = useState<boolean>(false);
  const [isDoorModalOpen, setIsDoorModalOpen] = useState<boolean>(false);
  const [isDoorSwungOpen, setIsDoorSwungOpen] = useState<boolean>(false);
  const [isEvaCardHovered, setIsEvaCardHovered] = useState<boolean>(false);
  const [doorAnchorPos, setDoorAnchorPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [vardoImgError, setVardoImgError] = useState<boolean>(false);
  const [portraitImgError, setPortraitImgError] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const swingTimerRef = useRef<number | null>(null);
  const hoverRevealTimerRef = useRef<number | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');
  const pendingCursorPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const clearSwingTimer = () => {
    if (swingTimerRef.current !== null) {
      window.clearTimeout(swingTimerRef.current);
      swingTimerRef.current = null;
    }
  };

  const clearHoverRevealTimer = () => {
    if (hoverRevealTimerRef.current !== null) {
      window.clearTimeout(hoverRevealTimerRef.current);
      hoverRevealTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearSwingTimer();
      clearHoverRevealTimer();
    };
  }, []);

  useEffect(() => {
    if (!isDoorModalOpen && !isDoorOptionVisible) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isDoorModalOpen) {
          handleDismissDoorModal();
        } else {
          handleDismissDoorOption();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDoorModalOpen, isDoorOptionVisible]);

  const recordPendingCursorPos = (e: MouseEvent<HTMLButtonElement>) => {
    // Once pulled up, keep the carved door stationary where it appeared
    if (isDoorOptionVisible) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;
    // Clamp stationary door cleanly inside the painting frame
    const clampedX = Math.max(16, Math.min(rect.width - 66, rawX + 14));
    const clampedY = Math.max(16, Math.min(rect.height - 82, rawY - 35));
    pendingCursorPosRef.current = { x: clampedX, y: clampedY };
  };

  const beginDoorHover = () => {
    setIsDoorHovered(true);
    if (isDoorOptionVisible || isDoorModalOpen) return;
    clearHoverRevealTimer();
    if (prefersReducedMotion) {
      setDoorAnchorPos({ ...pendingCursorPosRef.current });
      setIsDoorOptionVisible(true);
      return;
    }
    hoverRevealTimerRef.current = window.setTimeout(() => {
      setDoorAnchorPos({ ...pendingCursorPosRef.current });
      setIsDoorOptionVisible(true);
    }, 550);
  };

  const endDoorHover = () => {
    setIsDoorHovered(false);
    // Only cancel if the door has not been pulled up yet; once pulled up it stays stationary
    if (!isDoorOptionVisible) {
      clearHoverRevealTimer();
    }
  };

  const handleDismissDoorOption = () => {
    clearHoverRevealTimer();
    setIsDoorHovered(false);
    setIsDoorOptionVisible(false);
  };

  const handlePullUpAndOpenDoor = () => {
    clearHoverRevealTimer();
    setIsDoorHovered(false);
    setIsDoorOptionVisible(false);
    setIsDoorSwungOpen(false);
    setIsDoorModalOpen(true);
    clearSwingTimer();
    const swingDelay = prefersReducedMotion ? 10 : 120;
    swingTimerRef.current = window.setTimeout(() => {
      setIsDoorSwungOpen(true);
    }, swingDelay);
  };

  const handleDoorwayClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    // On mouse devices, wait until the hovered door option has been pulled up
    if (e.detail > 0 && lastPointerTypeRef.current === 'mouse' && !isDoorOptionVisible) {
      return;
    }
    handlePullUpAndOpenDoor();
  };

  const handleDismissDoorModal = () => {
    clearSwingTimer();
    clearHoverRevealTimer();
    setIsDoorSwungOpen(false);
    setIsDoorModalOpen(false);
  };

  const candleLit =
    isDoorHovered || isDoorOptionVisible || isDoorModalOpen || isDoorSwungOpen;

  return (
    <section
      aria-label="Depth 0: Madam Eva's Vardo Exterior"
      className="mx-auto flex min-h-[calc(100vh-128px)] max-w-[1200px] flex-col justify-center px-6 py-8 lg:py-10"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-tabular text-xs text-[#6B6258] dark:text-[#9E9589]">
            Depth 00 · Tser Pool Encampment · Barovia
          </p>
          <h1 className="mt-1.5 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#1C1917] dark:text-[#F5EFE6] sm:text-5xl">
            Madam Eva’s Vardo
          </h1>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#4B453F] dark:text-[#B8AFA3]">
          Linger over the caravan doorway to wake the candle inside; once the carved threshold
          slowly appears, it waits for you to decide whether to open it.
        </p>
      </div>

      {/* Full-Width Single Focal Stage: Madam Eva's Vardo Painting */}
      <div
        ref={stageRef}
        onClick={() => {
          if (isDoorOptionVisible && !isDoorModalOpen) {
            handleDismissDoorOption();
          }
        }}
        className="relative mt-6 aspect-[16/9] w-full overflow-hidden border border-[#D6CEBE] dark:border-[#2E2926] bg-[#161312]"
      >
        {!vardoImgError ? (
          <img
            src={VARDO_EXTERIOR_PATH}
            alt="19th-century gothic oil painting of Madam Eva's ornate crimson-and-gold Vistani vardo parked beside misty Tser Pool beneath the Balinok Mountains"
            referrerPolicy="no-referrer"
            onError={() => setVardoImgError(true)}
            className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
              isDoorModalOpen ? 'scale-[1.04]' : 'scale-100'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#231D1B] via-[#171413] to-[#2B191A] p-8 text-center text-[#E8DFD1]">
            <p className="font-display text-2xl italic">Madam Eva’s Vardo at Tser Pool</p>
          </div>
        )}

        {/* Measured bottom scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#120F0E]/90 via-[#120F0E]/45 to-transparent"
        />

        {/* Subtle interior candlelight warming the vardo side window when hovered */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-[53.5%] top-[40%] h-[11%] w-[6.5%] -translate-x-1/2 rounded-sm bg-[radial-gradient(circle,rgba(255,200,104,0.68)_0%,rgba(235,140,42,0.24)_60%,transparent_100%)] transition-opacity duration-700 ease-out ${
            candleLit ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Direct interactive doorway hotspot on the painted vardo */}
        <button
          type="button"
          onPointerDown={(e) => {
            lastPointerTypeRef.current = e.pointerType;
          }}
          onClick={handleDoorwayClick}
          onMouseEnter={(e) => {
            recordPendingCursorPos(e);
            beginDoorHover();
          }}
          onMouseMove={recordPendingCursorPos}
          onMouseLeave={endDoorHover}
          onFocus={() => {
            const rect = stageRef.current?.getBoundingClientRect();
            if (rect && !isDoorOptionVisible) {
              pendingCursorPosRef.current = {
                x: Math.min(rect.width - 116, rect.width * 0.74),
                y: Math.max(20, rect.height * 0.34),
              };
            }
            beginDoorHover();
          }}
          onBlur={endDoorHover}
          aria-label="Wake the candle in Madam Eva's Vardo doorway"
          className={`group absolute left-[69.5%] top-[35%] h-[29%] w-[11%] -translate-x-1/2 rounded-t-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7B673] ${
            isDoorOptionVisible ? 'cursor-pointer' : 'cursor-default'
          }`}
        >
          {/* Interior candlelight glow */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-t-full bg-[radial-gradient(ellipse_at_52%_68%,rgba(255,214,128,0.92)_0%,rgba(242,158,56,0.58)_38%,rgba(196,88,28,0.18)_72%,transparent_100%)] transition-opacity duration-700 ease-out ${
              candleLit ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Flickering tallow candle turning on inside the vardo */}
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={
              candleLit
                ? prefersReducedMotion
                  ? { opacity: 1, scale: 1 }
                  : {
                      opacity: [0.88, 1, 0.92, 1],
                      scale: [0.96, 1.06, 0.98, 1.04],
                    }
                : { opacity: 0, scale: 0.7 }
            }
            transition={
              candleLit
                ? {
                    duration: prefersReducedMotion ? 0.15 : 1.6,
                    repeat: prefersReducedMotion ? 0 : Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                  }
                : { duration: 0.3 }
            }
            className="pointer-events-none absolute left-1/2 bottom-[20%] flex -translate-x-1/2 flex-col items-center"
          >
            <svg
              viewBox="0 0 24 38"
              className="h-9 w-5 drop-shadow-[0_0_12px_rgba(255,196,92,0.95)]"
              fill="none"
            >
              <path
                d="M12 2C12 2 18 10.5 18 15.5C18 18.8 15.3 21.5 12 21.5C8.7 21.5 6 18.8 6 15.5C6 10.5 12 2 12 2Z"
                fill="#FFB84D"
              />
              <path
                d="M12 8C12 8 15 13 15 16C15 17.7 13.7 19 12 19C10.3 19 9 17.7 9 16C9 13 12 8 12 8Z"
                fill="#FFF6D1"
              />
              <rect x="9.5" y="21.5" width="5" height="14" rx="1" fill="#EFE4CC" />
            </svg>
          </motion.span>
        </button>

        {/* Stationary Carved Moon-and-Triangle Door: Slowly Materializes After Hover, Then Waits in Place */}
        <AnimatePresence>
          {isDoorOptionVisible && !isDoorModalOpen && (
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePullUpAndOpenDoor();
              }}
              aria-label="Open Madam Eva's carved moon-and-triangle door"
              initial={
                prefersReducedMotion
                  ? { opacity: 0, x: doorAnchorPos.x, y: doorAnchorPos.y }
                  : { opacity: 0, scale: 0.9, x: doorAnchorPos.x, y: doorAnchorPos.y }
              }
              animate={{
                opacity: 1,
                scale: 1,
                x: doorAnchorPos.x,
                y: doorAnchorPos.y,
              }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0, transition: { duration: 0.1 } }
                  : {
                      opacity: 0,
                      scale: 0.94,
                      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                    }
              }
              transition={{
                opacity: {
                  duration: prefersReducedMotion ? 0.15 : 1.35,
                  ease: [0.22, 1, 0.36, 1],
                },
                scale: {
                  duration: prefersReducedMotion ? 0.15 : 1.35,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              className="group absolute top-0 left-0 z-20 flex h-[70px] w-[54px] cursor-pointer items-center justify-center bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7B673]"
            >
              <MoonTriangleDoorSvg
                filled
                className="h-full w-full text-[#E3BD82] drop-shadow-[0_8px_16px_rgba(0,0,0,0.85)] transition-all duration-300 group-hover:text-[#F8DDA8] group-hover:drop-shadow-[0_0_14px_rgba(255,192,98,0.55)]"
              />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Subtle Atmospheric Caption at Base */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <p className="font-mono-tabular text-[11px] text-[#E0B074]">
            {isDoorModalOpen
              ? 'The Vardo Door Stands Open'
              : isDoorOptionVisible
              ? 'The Carved Threshold Waits · Click Door to Open or Outside to Step Back'
              : isDoorHovered
              ? 'Candlelight Wakes Inside'
              : 'Tser Pool · 755 BC (or 495 BC Pending)'}
          </p>
          <p className="mt-1 font-display text-xl italic text-[#F8F5EE] sm:text-2xl">
            {isDoorOptionVisible
              ? 'The moon-and-triangle door holds steady before you.'
              : isDoorHovered
              ? 'A tallow flame flickers within the painted archway…'
              : 'Approach the caravan doorway out of the mist.'}
          </p>
        </div>

        {/* Pulled-Up Open Threshold: Door Swings Wide & Madam Eva Invites You to Enter */}
        <AnimatePresence>
          {isDoorModalOpen && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Madam Eva invites you to enter her Vardo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleDismissDoorModal}
              className="absolute inset-0 z-30 flex items-center justify-center bg-[#0F0C0B]/75 backdrop-blur-[2px] p-4 sm:p-6"
            >
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.9, y: 12 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94, y: 8 }
                }
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-[360px]"
              >
                <button
                  type="button"
                  onClick={handleDismissDoorModal}
                  aria-label="Step back from the open doorway"
                  className="absolute -top-3 -right-3 z-40 flex h-9 w-9 items-center justify-center border border-[#7A572E] bg-[#1C1411] text-[#E6C792] transition-colors hover:border-[#E6C792] hover:text-[#FBF9F5] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>

                <div
                  style={{ perspective: 1400 }}
                  className="relative aspect-[3/4] w-full overflow-hidden border border-[#C8BFA9]/70 bg-[#141110] shadow-2xl"
                >
                  {/* Open Vardo Interior: Madam Eva Inviting You In */}
                  <div className="absolute inset-0">
                    {!portraitImgError ? (
                      <img
                        src={HERO_PORTRAIT_PATH}
                        alt="Madam Eva leaning forward inside her warm candlelit vardo inviting you to enter with a gilded Tarokka card"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitImgError(true)}
                        className={`h-full w-full object-cover object-top brightness-[1.04] transition-opacity duration-700 ease-out ${
                          isDoorSwungOpen ? 'opacity-100' : 'opacity-85'
                        }`}
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-b from-[#3A2820] to-[#16100D]" />
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#140E0C]/95 via-[#140E0C]/75 to-transparent"
                    />

                    {/* Clickable Gilded Card in Madam Eva's Outstretched Hand → Direct Tarot Spread Gateway */}
                    {isDoorSwungOpen && onEnterTarokka && (
                      <>
                        <button
                          type="button"
                          onClick={onEnterTarokka}
                          onMouseEnter={() => setIsEvaCardHovered(true)}
                          onMouseLeave={() => setIsEvaCardHovered(false)}
                          onFocus={() => setIsEvaCardHovered(true)}
                          onBlur={() => setIsEvaCardHovered(false)}
                          aria-label="Take the gilded card from Madam Eva's hand to begin a Tarot spread"
                          className={`absolute left-[52.5%] top-[60.5%] z-20 h-[11.5%] w-[14.5%] -translate-x-1/2 -translate-y-1/2 rotate-[9deg] cursor-pointer rounded-[2px] border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFE29A] ${
                            isEvaCardHovered
                              ? 'scale-105 border-[#FFE7AD] bg-[#FFD770]/16 shadow-[0_0_24px_rgba(255,204,96,0.9)]'
                              : 'border-[#F7D78E]/55 bg-[#FFD770]/6 shadow-[0_0_12px_rgba(255,198,92,0.42)] hover:border-[#FFE7AD]'
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute left-[52.5%] top-[49%] z-20 -translate-x-1/2 border border-[#D8B472]/90 bg-[#1B1310]/92 px-2.5 py-1 font-mono-tabular text-[10px] text-[#F9DFAB] shadow-lg transition-all duration-200 whitespace-nowrap ${
                            isEvaCardHovered
                              ? 'opacity-100 translate-y-0'
                              : 'opacity-0 translate-y-1'
                          }`}
                        >
                          Take Card · Begin Tarot Spread
                        </div>
                      </>
                    )}

                    <motion.div
                      initial={false}
                      animate={
                        isDoorSwungOpen
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 10 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.35,
                        delay: isDoorSwungOpen && !prefersReducedMotion ? 0.24 : 0,
                      }}
                      className={`absolute inset-x-0 bottom-0 z-10 p-5 text-[#F5EFE6] ${
                        isDoorSwungOpen ? 'pointer-events-auto' : 'pointer-events-none'
                      }`}
                    >
                      <p className="font-mono-tabular text-[11px] text-[#E6B87A]">
                        {isEvaCardHovered
                          ? 'Click Her Card to Draw a Spread'
                          : 'Madam Eva Invites You Inside'}
                      </p>
                      <p className="mt-1.5 font-display text-xl italic leading-snug text-[#FBF9F5]">
                        “Come in out of the cold. The cards already know which century you belong to.”
                      </p>
                      <button
                        type="button"
                        onClick={onEnterParlor}
                        className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#8C1D24] px-6 py-2.5 text-sm font-medium text-[#FBF9F5] hover:bg-[#A6242C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Enter
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </motion.div>
                  </div>

                  {/* Carved Moon-and-Triangle Door Swinging Open Automatically */}
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      rotateY: isDoorSwungOpen ? -108 : 0,
                      opacity: isDoorSwungOpen && prefersReducedMotion ? 0 : 1,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.15 }
                        : { duration: 0.78, ease: [0.16, 1, 0.3, 1] }
                    }
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                    }}
                    className="pointer-events-none absolute inset-0 z-20 flex h-full w-full flex-col items-center justify-center border-r-2 border-[#7A572E] bg-gradient-to-b from-[#2A1B17] via-[#211512] to-[#170F0D] p-6 shadow-2xl"
                  >
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#FFB84D]/55 via-[#E8A951]/20 to-transparent" />
                    <MoonTriangleDoorSvg
                      filled
                      className="h-64 w-48 text-[#CFA974] drop-shadow-[0_14px_28px_rgba(0,0,0,0.75)]"
                    />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
