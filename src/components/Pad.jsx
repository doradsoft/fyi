import { useRef, useState } from 'react';
import { Link } from '../lib/router.jsx';
import { MARK_HEIGHT, MARK_WIDTH, pointsToPath, useMark } from '../lib/mark.jsx';
import { Mark } from './Mark.jsx';

const copies = [
  { label: 'Bio', path: '/bio/', ply: 'canary' },
  { label: 'Portfolio', path: '/portfolio/', ply: 'pink' },
  { label: 'Blog', path: '/blog/', ply: 'goldenrod' },
];

export function Pad() {
  const { mark, addStroke, addStamp, clear } = useMark();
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

  const stamp = () =>
    addStamp(
      new Date()
        .toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
        .toUpperCase()
    );

  const isBlank = mark.strokes.length === 0 && !mark.stamp && !liveStroke;

  return (
    <div className="pad">
      <div className="sheet sheet-top">
        <p className="sheet-head">
          <strong>For your information</strong>
          <span>Top copy</span>
        </p>
        <div
          className="sheet-area"
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={finish}
          onPointerCancel={finish}
        >
          <Mark liveStroke={liveStroke} />
          {isBlank && <p className="sheet-hint">Write here</p>}
        </div>
        <div className="sheet-foot">
          <p>Press hard. You are making 4 copies.</p>
          <div className="sheet-tools">
            <button type="button" onClick={stamp}>
              Stamp it
            </button>
            <button type="button" onClick={clear}>
              New sheet
            </button>
          </div>
        </div>
      </div>
      <div className="copies">
        {copies.map((copy) => (
          <Link key={copy.path} className={`sheet sheet-copy ply-${copy.ply}`} to={copy.path}>
            <Mark liveStroke={liveStroke} />
            <span className="sheet-label">{copy.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
