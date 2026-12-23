// A neck that starts under the head and ends in a rounded collar on the shirt.
export function Neck({ head, collar, fill = 'var(--skin-shade)' }) {
  const [headX, headY] = head;
  const [x, y] = collar;
  return (
    <path
      d={`M${headX - 9} ${headY}L${x - 13} ${y}Q${x} ${y + 17} ${x + 13} ${y}L${headX + 9} ${headY}z`}
      fill={fill}
    />
  );
}

// Simple features for invented people. The family has none on purpose.
export function Face({ x, y, turn = 0 }) {
  return (
    <g transform={`translate(${x + turn} ${y})`} fill="none" stroke="#2b2023" strokeLinecap="round">
      <path d="M-8-1v1M8-1v1" strokeWidth="4" />
      <path d="M-12-9q4-3 8-1M4-10q4-2 8 1" strokeWidth="2" />
      <path d="M-6 11q6 5 12 0" strokeWidth="2.500" />
    </g>
  );
}
