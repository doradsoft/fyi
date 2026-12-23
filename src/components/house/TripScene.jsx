import { DoradHead } from './DoradHead.jsx';
import { Neck } from './People.jsx';

export function TripScene() {
  return (
    <svg viewBox="0 0 640 360" aria-hidden="true">
      <path d="M0 0h640v360H0z" fill="#2c7f93" />
      <circle cx="520" cy="82" r="58" fill="#ffe9a8" fillOpacity=".25" className="glow" />
      <circle cx="520" cy="82" r="34" fill="#ffe9a8" />
      <path d="M0 236 116 92l74 88 66-62 118 118z" fill="#23697f" />
      <path d="M116 92 190 180l-34 56H92z" fill="#2f7a90" />
      <path d="M0 262q150-70 320-28t320-26v152H0z" fill="#56b9a4" />
      <path d="M0 312q180-34 340-12t300-20v80H0z" fill="#7fdcc0" />
      <path
        d="M20 346q150-26 290-22 150 4 214-34 44-28 20-58"
        stroke="#fbf2d6"
        strokeWidth="5"
        strokeDasharray="1 13"
        strokeLinecap="round"
        fill="none"
      />
      {/* tree */}
      <path d="M96 304v-62M96 270l-20-20M96 262l22-18" stroke="#6b4a35" strokeWidth="9" strokeLinecap="round" />
      <path d="M36 246q-4-28 26-30 10-24 38-20 34-4 42 22 24 4 18 28z" fill="#1d5a72" />
      {/* Dorad with a backpack */}
      <path d="M318 236l-26 44 4 42h16M328 236l24 42 8 42h16" stroke="#0c2f49" strokeWidth="20" strokeLinejoin="round" fill="none" />
      <path d="M294 324h28M358 322h28" stroke="#6b4a35" strokeWidth="12" strokeLinecap="round" />
      <path d="M254 152q0-18 18-18h22v88h-24q-16 0-16-16z" fill="#f28a3c" />
      <path d="M254 176h30v24h-30z" fill="#d8702a" />
      <path d="M252 126h42" stroke="#2a6fd0" strokeWidth="17" strokeLinecap="round" />
      <path d="M288 244q-8-84 16-100 18-8 34 2 18 14 12 98z" fill="#eaf6f3" />
      <path d="M288 244q-8-84 16-100-4 50 2 100z" fill="#bcdcdc" />
      <path d="M300 146q22 30 8 64" stroke="#d8702a" strokeWidth="7" fill="none" />
      <Neck head={[324, 110]} collar={[314, 142]} />
      <DoradHead x={326} y={98} />
      <path d="M400 168l-8 156" stroke="#8a5a3c" strokeWidth="6" strokeLinecap="round" />
      <path d="M328 168l26 38 40-10" stroke="#d9ecea" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="398" cy="195" r="9" fill="var(--skin)" />
      <path className="dark" d="M0 0h640v360H0z" fill="#0b2941" />
    </svg>
  );
}
