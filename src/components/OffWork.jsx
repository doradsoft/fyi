import { Typed, useText } from '../lib/typing.jsx';

const drawings = {
  torah: (
    <>
      <path d="M48 36h74v66H48z" fill="#fbf2d6" />
      <path d="M58 50h22M58 60h22M58 70h22M58 80h16M90 50h22M90 60h22M90 70h22M90 80h22" stroke="#7d8d8c" strokeWidth="3" />
      <path d="M42 16v106M128 16v106" stroke="#8a5a3c" strokeWidth="7" strokeLinecap="round" />
      <path d="M42 32v74M128 32v74" stroke="#f1e2b8" strokeWidth="20" />
    </>
  ),
  basketball: (
    <g transform="translate(85 74)">
      <circle r="46" fill="#f28a3c" />
      <path d="M21-41A46 46 0 0 1-29 35Q25 25 21-41z" fill="#d8702a" />
      <path
        d="M-46 0H46M0-46V46M-31-34Q-6 0-31 34M31-34Q6 0 31 34"
        stroke="#40220f"
        strokeWidth="4"
        fill="none"
      />
    </g>
  ),
  trips: (
    <>
      <path d="M12 120 62 42l28 42 20-28 46 64z" fill="#56b9a4" />
      <path d="M62 42 90 84 84 120H52z" fill="#7fdcc0" />
      <circle cx="126" cy="30" r="14" fill="#ffe9a8" />
      <path d="M22 120q36-26 62-14t58-10" stroke="#fbf2d6" strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" fill="none" />
    </>
  ),
};

export function OffWork() {
  const text = useText();
  return (
    <ul className="niches">
      {Object.entries(drawings).map(([id, drawing]) => (
        <li key={id}>
          <svg viewBox="0 0 170 124" aria-hidden="true">
            {drawing}
          </svg>
          <h3>
            <Typed>{text.offWork[id]}</Typed>
          </h3>
        </li>
      ))}
    </ul>
  );
}
