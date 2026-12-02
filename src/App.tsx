import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BirthdayCelebration } from './components/BirthdayCelebration';
import { EnvelopeScene } from './components/EnvelopeScene';
import { FloatingBackground } from './components/FloatingBackground';
import { Home } from './components/Home';
import { LetterView } from './components/LetterView';
import { Toast } from './components/Toast';
import { WelcomeScreen } from './components/WelcomeScreen';
import { getLetter } from './data/letters';
import { useNow } from './hooks/useNow';
import { useOpenedLetters } from './hooks/useOpenedLetters';
import { currentLetterDay, getNow, isBeforeLetters, isUnlocked } from './lib/time';

interface Reading {
  day: number;
  direction: number;
  fresh: boolean;
}

export default function App() {
  const now = useNow();
  const { opened, markOpened } = useOpenedLetters();

  const [entered, setEntered] = useState(false);
  const [envelopeDay, setEnvelopeDay] = useState<number | null>(null);
  const [reading, setReading] = useState<Reading | null>(null);
  const [celebration, setCelebration] = useState<{ fresh: boolean } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number>();

  const notify = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  // Always re-check against the clock at click time, so nothing opens early.
  const unlocked = useCallback((day: number) => isUnlocked(day, getNow()), []);

  const openLetter = useCallback(
    (day: number) => {
      if (!unlocked(day)) {
        notify(`Not yet, my love… this one opens on December ${day} 🎀`);
        return;
      }
      if (!opened.has(day)) setEnvelopeDay(day);
      else if (day === 7) setCelebration({ fresh: false });
      else setReading({ day, direction: 0, fresh: false });
    },
    [opened, unlocked, notify],
  );

  const openToday = useCallback(() => {
    const t = getNow();
    const today = currentLetterDay(t);
    if (today !== null) openLetter(today);
    else if (isBeforeLetters(t)) notify('Your very first letter arrives on December 1st, my love 💌');
    else openLetter(7);
  }, [openLetter, notify]);

  const handleEnvelopeOpened = useCallback(() => {
    if (envelopeDay === null) return;
    markOpened(envelopeDay);
    if (envelopeDay === 7) setCelebration({ fresh: true });
    else setReading({ day: envelopeDay, direction: 0, fresh: true });
    setEnvelopeDay(null);
  }, [envelopeDay, markOpened]);

  const navigate = useCallback(
    (day: number) => {
      if (!reading) return;
      if (!unlocked(day)) {
        notify(`Not yet, my love… this one opens on December ${day} 🎀`);
        return;
      }
      if (day === 7 || !opened.has(day)) {
        setReading(null);
        openLetter(day);
        return;
      }
      setReading({ day, direction: day > reading.day ? 1 : -1, fresh: false });
    },
    [reading, opened, unlocked, notify, openLetter],
  );

  // Development only: ?letter=N opens letter N directly (for screenshots/testing).
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const d = Number(new URLSearchParams(window.location.search).get('letter'));
    if (d >= 1 && d <= 7) {
      setEntered(true);
      if (d === 7) setCelebration({ fresh: false });
      else setReading({ day: d, direction: 0, fresh: false });
    }
  }, []);

  // Lock page scroll while an overlay is open.
  const overlayOpen = envelopeDay !== null || reading !== null || celebration !== null;
  useEffect(() => {
    document.body.style.overflow = overlayOpen ? 'hidden' : '';
  }, [overlayOpen]);

  // Escape closes overlays.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setEnvelopeDay(null);
      setReading(null);
      setCelebration(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <FloatingBackground />

      <AnimatePresence mode="wait">
        {!entered ? (
          <WelcomeScreen key="welcome" onEnter={() => setEntered(true)} />
        ) : (
          <Home
            key="home"
            now={now}
            opened={opened}
            isUnlocked={unlocked}
            onOpenToday={openToday}
            onOpenLetter={openLetter}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {envelopeDay !== null && (
          <EnvelopeScene
            key={`envelope-${envelopeDay}`}
            letter={getLetter(envelopeDay)}
            onOpened={handleEnvelopeOpened}
            onClose={() => setEnvelopeDay(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {reading && (
          <LetterView
            key="reading"
            day={reading.day}
            direction={reading.direction}
            fresh={reading.fresh}
            isUnlocked={unlocked}
            onNavigate={navigate}
            onClose={() => setReading(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {celebration && (
          <BirthdayCelebration key="celebration" fresh={celebration.fresh} onClose={() => setCelebration(null)} />
        )}
      </AnimatePresence>

      <Toast message={toast} />
    </MotionConfig>
  );
}
