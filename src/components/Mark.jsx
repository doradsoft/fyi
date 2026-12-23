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
      {mark.stamp && (
        <g className="stamp" transform="translate(735 420) rotate(-9)">
          <rect x="-205" y="-82" width="410" height="164" rx="14" />
          <text y="-8" textLength="350">
            RECEIVED
          </text>
          <text className="stamp-date" y="52">
            {mark.stamp}
          </text>
        </g>
      )}
    </svg>
  );
}
