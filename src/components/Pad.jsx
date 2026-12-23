import { useRef, useState } from 'react';
import { Link } from '../lib/router.jsx';
import { MARK_HEIGHT, MARK_WIDTH, pointsToPath, useMark } from '../lib/mark.jsx';
import { Mark } from './Mark.jsx';

// Nearest sheet first.
const copies = [
  { label: 'Bio', path: '/bio/', tint: 'butter' },
  { label: 'Portfolio', path: '/portfolio/', tint: 'blush' },
  { label: 'Blog', path: '/blog/', tint: 'apricot' },
];

export function Pad() {
  const { mark, addStroke, addDate, clear } = useMark();
  const points = useRef(null);
  const [liveStroke, setLiveStroke] = useState(null);

  const toPoint = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    return [
      Math.round(((event.clientX - box.left) / box.width) * MARK_WIDTH),
      Math.round(((event.clientY - box.top) / box.height) * MARK_HEIGHT),
    ];
  };

  const start = (event) => {
    if (event.button !== 0 || points.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    points.current = [toPoint(event)];
    setLiveStroke(pointsToPath(points.current));
  };

  const move = (event) => {
    if (!points.current) return;
    points.current.push(toPoint(event));
    setLiveStroke(pointsToPath(points.current));
  };

  const finish = () => {
    if (!points.current) return;
    addStroke(pointsToPath(points.current));
    points.current = null;
    setLiveStroke(null);
  };

  const addToday = () =>
    addDate(
      new Date()
        .toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    );

  const isBlank = mark.strokes.length === 0 && !mark.date && !liveStroke;

  // Sheets further back drift more, which reads as depth.
  const tilt = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const { style } = event.currentTarget;
    style.setProperty('--drift-x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    style.setProperty('--drift-y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  return (
    <div className="pad" onPointerMove={tilt}>
      <div className="stack">
        {copies.map((copy, index) => (
          <Link
            key={copy.path}
            className={`sheet sheet-back tint-${copy.tint}`}
            style={{ '--depth': index + 1 }}
            to={copy.path}
          >
            <span className="sheet-label">{copy.label}</span>
            <Mark liveStroke={liveStroke} />
          </Link>
        ))}
        <div
          className="sheet sheet-front"
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={finish}
          onPointerCancel={finish}
        >
          <Mark liveStroke={liveStroke} />
          {isBlank && <p className="sheet-hint">Write here</p>}
        </div>
      </div>
      <div className="pad-foot">
        <p>Write something. It shows through on every page.</p>
        <div className="pad-tools">
          <button type="button" onClick={addToday}>
            Add date
          </button>
          <button type="button" onClick={clear}>
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
