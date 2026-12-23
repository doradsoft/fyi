import { DoradHead } from './DoradHead.jsx';
import { Neck } from './People.jsx';

// The family is drawn faceless on purpose, so nobody can be recognised.
function Family() {
  return (
    <>
      {/* Dorad */}
      <path
        d="M284 236v62h16M314 236v62h16"
        stroke="#0c2f49"
        strokeWidth="23"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M268 246q-6-76 14-86 18-7 36 0 18 10 14 86z" fill="#7fdcc0" />
      <path d="M268 246q-6-76 14-86-4 40 2 86z" fill="#56b9a4" />
      <Neck head={[299, 130]} collar={[299, 158]} />
      <DoradHead x={300} y={118} />
      {/* parent with a mint head scarf */}
      <path d="M436 300l12-72h66l14 72z" fill="#1f56a6" />
      <path d="M448 240q-6-70 14-78 18-7 34 0 18 8 16 78z" fill="#2a6fd0" />
      <Neck head={[478, 132]} collar={[478, 160]} />
      <ellipse cx="478" cy="122" rx="24" ry="28" fill="var(--skin)" />
      <path d="M498 126l22 30-14 2-6 14-14-34z" fill="#56b9a4" />
      <path d="M452 114q-2-30 28-32 32 0 30 34-1 20-14 28-2-22-12-30-12-6-32 0z" fill="#a8ecd8" />
      <path
        d="M460 98q26-8 46 14M472 86q22 0 36 18M490 116q8 8 9 22"
        stroke="#56b9a4"
        strokeWidth="4"
        fill="none"
      />
      <circle cx="500" cy="130" r="8" fill="#7fdcc0" />
      <path d="M462 190l-28 28-24-6" stroke="#2a6fd0" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* eldest child, reading */}
      <path d="M378 246v36M404 246v36" stroke="#eaf6f3" strokeWidth="13" strokeLinecap="round" />
      <path d="M376 288h8M400 288h8" stroke="#0a2438" strokeWidth="12" strokeLinecap="round" />
      <path d="M366 152q-16 34-6 66 14 2 18-10l-2-48zM416 152q16 34 6 66-14 2-18-10l2-48z" fill="#94623d" />
      <path d="M358 258q8-74 20-80 13-5 26 0 12 6 20 80z" fill="#f28a3c" />
      <ellipse cx="391" cy="150" rx="22" ry="24" fill="var(--skin)" />
      <path d="M367 160q-6-38 24-38t24 38q-4-20-22-24-20 6-26 24z" fill="#94623d" />
      <path d="M362 204q16-7 29 2 13-9 29-2v26q-16-6-29 2-13-8-29-2z" fill="#eaf6f3" />
      <path d="M391 206v26" stroke="#a9cfd2" strokeWidth="3" />
      {/* middle child with a tower of blocks */}
      <g transform="translate(24 50) scale(.85)">
        <path d="M176 322h50" stroke="#2a6fd0" strokeWidth="19" strokeLinecap="round" />
        <path d="M182 322q-4-48 10-54 14-5 28 0 12 6 8 54z" fill="#ffe08a" />
        <path d="M196 280l-30 2" stroke="var(--skin)" strokeWidth="11" strokeLinecap="round" />
        <ellipse cx="205" cy="246" rx="22" ry="23" fill="var(--skin)" />
        <path
          d="M186 238q2-20 22-20 24 2 22 32-2 12 4 20-16 2-18-12l-2-18q-14 4-28-2z"
          fill="#94623d"
        />
        <path d="M108 302h30v30h-30z" fill="#7fdcc0" />
        <path d="M140 302h30v30h-30z" fill="#eaf6f3" />
        <path d="M122 272h30v30h-30z" fill="#2a6fd0" />
      </g>
      {/* youngest child, a toddler */}
      <path d="M592 326h-28" stroke="#56b9a4" strokeWidth="17" strokeLinecap="round" />
      <path d="M576 330q-4-34 8-40 12-4 24 0 10 8 6 40z" fill="#7fdcc0" />
      <path d="M590 302l-26 2" stroke="var(--skin)" strokeWidth="10" strokeLinecap="round" />
      <circle cx="594" cy="272" r="20" fill="var(--skin)" />
      <path d="M582 257q10-14 28 0 8 10 4 22-6-14-32-22z" fill="#94623d" />
    </>
  );
}

export function LivingScene({ isEmpty = false }) {
  return (
    <svg viewBox="0 0 640 360" aria-hidden="true">
      <path d="M0 0h640v360H0z" fill="#23697f" />
      <path d="M0 292h640v68H0z" fill="#123f56" />
      <ellipse cx="360" cy="330" rx="262" ry="22" fill="#1f6b7d" />
      <path d="M44 56h140v150H44z" fill="#ffe9a8" fillOpacity=".9" className="glow" />
      <path d="M44 56h140v150H44z" fill="none" stroke="#bfe3e0" strokeWidth="8" />
      <path d="M50 60q46 66 12 142H48zM178 60q-46 66-12 142h14z" fill="#7fdcc0" />
      <path d="M250 262v-86q0-22 22-22h242q22 0 22 22v86z" fill="#2f8f98" />
      <path d="M228 286v-62q0-16 17-16t17 16v22h262v-22q0-16 17-16t17 16v62z" fill="#3fa9a6" />
      <path d="M244 286v12M542 286v12" stroke="#0a2438" strokeWidth="9" />
      {!isEmpty && <Family />}
      <path className="dark" d="M0 0h640v360H0z" fill="#0b2941" />
    </svg>
  );
}
