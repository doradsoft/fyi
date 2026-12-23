import { createContext, useContext, useEffect, useMemo, useState } from 'react';

// The mark is whatever is written on the home page pad. Every other page shows
// the same mark as a carbon copy. Coordinates live in a 1000 x 560 viewBox.
export const MARK_WIDTH = 1000;
export const MARK_HEIGHT = 560;

const STORAGE_KEY = 'fyi-mark';

// Handwritten "fyi", shown until the visitor writes something.
const SAMPLE_STROKES = [
  'M150 352 C250 322 372 196 352 98 C340 42 284 74 272 190 C262 300 262 420 240 498 C226 540 196 516 222 450 C246 392 300 352 366 330',
  'M414 236 C392 312 398 366 446 356 C500 344 540 288 556 232 C546 330 540 440 488 504 C450 544 418 512 456 446 C496 384 570 352 650 300',
  'M696 232 C676 296 672 356 712 352 C762 344 806 304 850 262',
  'M716 142 L722 146',
];

const EMPTY = { strokes: SAMPLE_STROKES, stamp: null, sample: true };

const MarkContext = createContext(null);

function readStored() {
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY));
    if (stored && Array.isArray(stored.strokes)) return stored;
  } catch {
    // Storage can be unavailable; the sample mark is a fine fallback.
  }
  return null;
}

export function MarkProvider({ children }) {
  const [mark, setMark] = useState(EMPTY);

  useEffect(() => {
    const stored = readStored();
    if (stored) setMark(stored);
  }, []);

  const value = useMemo(() => {
    const save = (update) =>
      setMark((current) => {
        const next = update(current);
        try {
          window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Keep the mark in memory only.
        }
        return next;
      });

    return {
      mark,
      addStroke: (stroke) =>
        save((current) => ({
          ...current,
          strokes: current.sample ? [stroke] : [...current.strokes, stroke],
          sample: false,
        })),
      addStamp: (stamp) => save((current) => ({ ...current, stamp })),
      clear: () => save(() => ({ strokes: [], stamp: null, sample: false })),
    };
  }, [mark]);

  return <MarkContext.Provider value={value}>{children}</MarkContext.Provider>;
}

export function useMark() {
  return useContext(MarkContext);
}

export function pointsToPath(points) {
  if (points.length === 1) {
    const [x, y] = points[0];
    return `M${x} ${y} L${x + 1} ${y + 1}`;
  }
  let path = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const [x, y] = points[i];
    const [nextX, nextY] = points[i + 1];
    path += ` Q${x} ${y} ${Math.round((x + nextX) / 2)} ${Math.round((y + nextY) / 2)}`;
  }
  const [lastX, lastY] = points[points.length - 1];
  return `${path} L${lastX} ${lastY}`;
}
