import { compareWords } from '../lib/distance.js';
import { useTyped } from '../lib/typing.jsx';

// A Levenshtein table drawn as a heat map. The columns spell `to`, the rows
// spell `from`; children sit above the column letters and share the columns.
export function DistanceMap({ from, to, heading: Heading = 'h1', name = to, children }) {
  const typed = useTyped();
  const { table, steps } = compareWords(from, to);
  const letters = Array.from(typed(to));
  const rows = Array.from(from);
  const longest = Math.max(rows.length, letters.length, 1);
  const stepAt = new Map(steps.map((step, index) => [`${step.row}-${step.column}`, { ...step, index }]));

  return (
    <div className="map" style={{ '--columns': letters.length }}>
      <Heading className="map-heading">
        <span className="visually-hidden">{name}</span>
        {children}
        <span className="map-word" aria-hidden="true">
          {letters.map((letter, index) => (
            <span key={index}>{letter}</span>
          ))}
        </span>
      </Heading>
      <div className="map-table" aria-hidden="true">
        {table.flatMap((row, i) =>
          row.map((value, j) => {
            const step = stepAt.get(`${i}-${j}`);
            const kind = step && (step.type === 'keep' ? ' is-keep' : ' is-edit');
            return (
              <span
                key={`${i}-${j}`}
                className={`${j === 0 ? 'cell cell-letter' : 'cell'}${kind || ''}`}
                style={{
                  '--heat': `${Math.round(Math.max(0, 1 - value / longest) ** 1.6 * 78)}%`,
                  '--order': step?.index,
                }}
              >
                {j === 0 ? rows[i - 1] : value}
              </span>
            );
          })
        )}
      </div>
    </div>
  );
}
