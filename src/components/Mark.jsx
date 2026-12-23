import { MARK_HEIGHT, MARK_WIDTH, useMark } from '../lib/mark.jsx';

export function Mark({ liveStroke, ...props }) {
  const { mark } = useMark();
  const strokes = liveStroke && mark.sample ? [] : mark.strokes;

  return (
    <svg
      className={mark.sample ? 'mark mark-sample' : 'mark'}
      viewBox={`0 0 ${MARK_WIDTH} ${MARK_HEIGHT}`}
      aria-hidden="true"
      {...props}
    >
      {strokes.map((stroke, index) => (
        <path key={index} d={stroke} pathLength="1" style={{ '--i': index }} />
      ))}
      {liveStroke && <path d={liveStroke} />}
      {mark.date && (
        <text className="mark-date" x="945" y="585">
          {mark.date}
        </text>
      )}
    </svg>
  );
}
