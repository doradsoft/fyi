import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ui } from '../data/ui.js';
import { switchLayout } from './keyboard.js';
import { useRouter } from './router.jsx';

const STEPS = 16;
const STEP_MS = 45;

const TypingContext = createContext(1);

// Switching language plays the classic mistake: the new text first shows up as
// if typed in the wrong keyboard layout, then gets fixed letter by letter.
export function TypingProvider({ children }) {
  const { languageSwitches } = useRouter();
  const [fixed, setFixed] = useState({ run: 0, step: STEPS });
  const timer = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (languageSwitches === 0 || reduceMotion) return undefined;
    let step = 0;
    timer.current = setInterval(() => {
      step += 1;
      setFixed({ run: languageSwitches, step });
      if (step >= STEPS) clearInterval(timer.current);
    }, STEP_MS);
    return () => clearInterval(timer.current);
  }, [languageSwitches]);

  const isRunning = fixed.run === languageSwitches && fixed.step < STEPS;
  return (
    <TypingContext.Provider value={isRunning ? fixed.step / STEPS : 1}>
      {children}
    </TypingContext.Provider>
  );
}

export function useTyped() {
  const progress = useContext(TypingContext);
  return (text) => {
    if (progress === 1) return text;
    const characters = Array.from(text);
    const cut = Math.floor(characters.length * progress);
    return characters.slice(0, cut).join('') + switchLayout(characters.slice(cut).join(''));
  };
}

export function Typed({ children }) {
  return useTyped()(children);
}

export function useText() {
  return ui[useRouter().lang];
}
