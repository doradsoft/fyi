// The one place that decides how Dorad looks in every room: short brown hair
// and beard, rectangular glasses and a white kippah with a woven band.
export function DoradHead({ x, y, facing = 'right' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${facing === 'left' ? -1.14 : 1.14} 1.14)`}>
      <ellipse rx="25" ry="30" fill="var(--skin)" />
      <path
        d="M21-16Q13-33-4-32-26-29-26-5q0 9 4 17l8-3q-2-6 1-11 1-6 3-9 4-1 5-7 14 3 26 2z"
        fill="var(--hair)"
      />
      <ellipse cx="-13" cy="3" rx="5" ry="7" fill="var(--skin-shade)" />
      <path
        d="M-14 9q1 13 7 19 7 7 16 6 11-1 14-13l2-14q-4 1-6 3-6-4-11 0-4 4-9 3-8-2-13-4z"
        fill="var(--beard)"
      />
      <path d="M4 15q8 3 16-1-1 8-8 8-6 0-8-7z" fill="#fff" />
      <path d="M14-3q4 5 3 8l-4 1" stroke="var(--skin-shade)" strokeWidth="2" fill="none" />
      <circle cx="6" cy="-3" r="1.900" fill="#2b2023" />
      <circle cx="19" cy="-3" r="1.900" fill="#2b2023" />
      <path d="M1-12q5-3 10-1M16-13q4-2 7 0" stroke="var(--hair)" strokeWidth="2.200" fill="none" />
      <path
        d="M0-8h12v9H1zM15-8h9v9h-8zM12-5h3M0-5l-13 3"
        fill="none"
        stroke="#2b2023"
        strokeWidth="1.800"
        strokeLinejoin="round"
      />
      <path d="M9-31Q-4-42-19-30-31-19-28-4q6-13 15-18 9-7 22-9z" fill="#f8f6f1" />
      <path d="M8-31Q-4-29-13-23-23-16-27-5" stroke="#3f4150" strokeWidth="6" fill="none" />
      <path
        d="M8-31Q-4-29-13-23-23-16-27-5"
        stroke="#c9ccd4"
        strokeWidth="3"
        strokeDasharray="1.500 2"
        fill="none"
      />
    </g>
  );
}
