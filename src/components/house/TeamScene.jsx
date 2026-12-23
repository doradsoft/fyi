import { DoradHead } from './DoradHead.jsx';
import { Face, Neck } from './People.jsx';

function Laptop({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-40 246h80q5 0 5 5v53h-90v-53q0-5 5-5z" fill="#a9cfd2" />
      <circle cy="275" r="6" fill="#eaf6f3" />
      <path d="M-52 304H52v7H-52z" fill="#5f8b9a" />
    </g>
  );
}

// Dorad presents to two colleagues with laptops and to a client in a suit.
export function TeamScene() {
  return (
    <svg viewBox="0 0 640 400" aria-hidden="true">
      <path d="M0 0h640v400H0z" fill="#2c7f93" />
      <path d="M0 330h640v70H0z" fill="#174a61" />
      {/* screen with a system diagram */}
      <path d="M150 28h246v146H150z" fill="#0a2438" />
      <path d="M160 38h226v126H160z" fill="#123f56" />
      <path d="M222 72h42M264 72v60M264 132h42M264 72h42M222 132h42" stroke="#bfe3e0" strokeWidth="4" fill="none" />
      <path d="M176 56h52v32h-52z" fill="#7fdcc0" />
      <path d="M176 116h52v32h-52z" fill="#6ba6ff" />
      <path d="M306 56h58v32h-58z" fill="#ffe9a8" />
      <path d="M306 116h58v32h-58z" fill="#eaf6f3" />
      {/* plant */}
      <path d="M44 128q-32-12-28-46 30 6 28 46 4-52 38-54 0 38-38 54z" fill="#56b9a4" />
      <path d="M26 128h36l-5 34H31z" fill="#eaf6f3" />
      <path d="M12 162h64v8H12z" fill="#0f3a50" />
      {/* Dorad */}
      <path d="M420 320q-10-124 14-140 22-10 44 0 22 16 14 140z" fill="#7fdcc0" />
      <path d="M492 320q8-124-14-140 4 60-2 140z" fill="#56b9a4" />
      <Neck head={[456, 142]} collar={[456, 178]} />
      <DoradHead x={454} y={130} facing="left" />
      <path d="M434 202l-34-26-28-34" stroke="var(--skin)" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M436 204l-22-17" stroke="#6bcdb2" strokeWidth="22" strokeLinecap="round" />
      {/* colleague with long hair */}
      <path d="M72 214q-6-52 34-54 40 2 34 54l-4 34H76z" fill="#2b2430" />
      <path d="M58 320q-4-70 18-82 30-10 60 0 22 12 18 82z" fill="#f28a3c" />
      <Neck head={[106, 206]} collar={[106, 234]} fill="#a9704d" />
      <ellipse cx="106" cy="200" rx="24" ry="27" fill="#c58a62" />
      <path d="M80 200q0-34 28-32 26 2 24 30-22 0-32-16-6 14-20 18z" fill="#2b2430" />
      <Face x={106} y={202} />
      {/* colleague with short hair */}
      <path d="M200 320q-4-70 18-82 30-10 60 0 22 12 18 82z" fill="#eaf6f3" />
      <Neck head={[248, 206]} collar={[248, 234]} fill="#7d4f35" />
      <ellipse cx="248" cy="200" rx="24" ry="27" fill="#965f41" />
      <path d="M223 200q-4-36 26-34 28 0 24 34-4-14-12-18-18 4-28-2-8 6-10 20z" fill="#1c1a22" />
      <Face x={248} y={203} />
      {/* client */}
      <path d="M530 320q-4-70 18-82 28-10 56 0 22 12 18 82z" fill="#1d3f6e" />
      <path d="M560 236h32l-16 46z" fill="#fff" />
      <path d="M572 244h8l4 26-8 10-8-10z" fill="#d8702a" />
      <Neck head={[576, 206]} collar={[576, 232]} fill="#c58f6d" />
      <ellipse cx="576" cy="198" rx="24" ry="27" fill="#dba786" />
      <path d="M551 198q-4-34 26-34 28 0 24 34-6-18-14-20-14 6-24 2-8 4-12 18z" fill="#a7adb5" />
      <Face x={576} y={201} />
      {/* table */}
      <path d="M30 308h590v16H30z" fill="#eaf6f3" />
      <path d="M30 324h590v6H30z" fill="#a9cfd2" />
      <path d="M70 330v60M580 330v60" stroke="#a9cfd2" strokeWidth="12" />
      <Laptop x={106} />
      <Laptop x={248} />
      <path d="M540 300l10-10h54l10 10v8h-74z" fill="#fff" />
      <path d="M556 297h40M552 302h48" stroke="#7d8d8c" strokeWidth="2.500" />
      <path d="M362 286h24v22h-24zM386 291h8v10h-8" fill="#2a6fd0" stroke="#2a6fd0" strokeWidth="3" />
    </svg>
  );
}
