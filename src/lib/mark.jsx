import { createContext, useContext, useEffect, useMemo, useState } from 'react';

// The mark is whatever is written on the home page pad. Every other page shows
// the same mark, seen through the sheets. Coordinates live in a 1000 x 640 viewBox.
export const MARK_WIDTH = 1000;
export const MARK_HEIGHT = 640;

const STORAGE_KEY = 'fyi-mark';

// Handwritten "fyi", shown until the visitor writes something.
const SAMPLE_STROKES = [
  'M150 376 C250 346 372 220 352 122 C340 66 284 98 272 214 C262 324 262 444 240 522 C226 564 196 540 222 474 C246 416 300 376 366 354',
  'M414 260 C392 336 398 390 446 380 C500 368 540 312 556 256 C546 354 540 464 488 528 C450 568 418 536 456 470 C496 408 570 376 650 324',
  'M696 256 C676 320 672 380 712 376 C762 368 806 328 850 286',
  'M716 166 L722 170',
];

const EMPTY = { strokes: SAMPLE_STROKES, date: null, sample: true };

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
      addDate: (date) => save((current) => ({ ...current, date })),
      clear: () => save(() => ({ strokes: [], date: null, sample: false })),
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
