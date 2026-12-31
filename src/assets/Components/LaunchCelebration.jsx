import React, { useEffect, useMemo, useState } from "react";
import { isLaunchCelebrationActive } from "./promoSchedule";

const DISMISS_KEY = "mobileServiceLaunchCelebrationShown";
const PIECE_COUNT = 90;
const BURST_DURATION_MS = 4500;

// Bright, party-popper colors - deliberately more saturated than the site's
// own palette, since this is a one-off celebration burst, not a themed
// decoration meant to blend in (compare Snowfall.jsx, which does blend in).
const COLORS = ["#e94e4e", "#f2b705", "#0a7fa6", "#2ecc71", "#f26dab", "#ffffff"];

// Plays once per browser session, only during the launch window - a
// full-viewport confetti/cracker burst to mark the Mobile Service launch,
// not a persistent decoration like the Christmas snowfall.
const LaunchCelebration = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!isLaunchCelebrationActive()) return;

    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem(DISMISS_KEY) === "true";
    } catch (e) {
      // sessionStorage unavailable (private mode, etc.) - fall back to showing it
    }
    if (alreadyShown) return;

    setShow(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "true");
    } catch (e) {
      // ignore - worst case it can play again on a future load this session
    }

    const timer = setTimeout(() => setShow(false), BURST_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  const pieces = useMemo(
    () =>
      Array.from({ length: PIECE_COUNT }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 6 + Math.random() * 8,
        color: COLORS[i % COLORS.length],
        duration: 2.6 + Math.random() * 1.6,
        delay: Math.random() * 0.8,
        drift: Math.round((Math.random() - 0.5) * 220),
        spin: Math.round((Math.random() - 0.5) * 720),
        round: i % 3 === 0,
      })),
    []
  );

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[10000] overflow-hidden pointer-events-none" aria-hidden="true">
      <style>{`
        @keyframes confetti-fall {
          from { transform: translateY(-10%) translateX(0) rotate(0deg); opacity: 1; }
          to { transform: translateY(110vh) translateX(var(--confetti-drift)) rotate(var(--confetti-spin)); opacity: 0.9; }
        }
        @media (prefers-reduced-motion: reduce) {
          .confetti-piece { animation: none !important; display: none !important; }
        }
      `}</style>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece absolute top-0"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.round ? "50%" : "2px",
            "--confetti-drift": `${p.drift}px`,
            "--confetti-spin": `${p.spin}deg`,
            animation: `confetti-fall ${p.duration}s ease-in ${p.delay}s 1 both`,
          }}
        />
      ))}
    </div>
  );
};

export default LaunchCelebration;
