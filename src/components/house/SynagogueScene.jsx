import { DoradHead } from './DoradHead.jsx';
import { Neck } from './People.jsx';

export function SynagogueScene() {
  return (
    <svg viewBox="0 38 640 360" aria-hidden="true">
      <path d="M0 0h640v420H0z" fill="#23697f" />
      <path d="M0 350h640v70H0z" fill="#123f56" />
      {/* windows */}
      <path d="M476 170V92q0-34 32-34t32 34v78zM566 170V92q0-34 32-34t32 34v78z" fill="#0f3350" />
      <path
        className="glow"
        d="M476 170V92q0-34 32-34t32 34v78zM566 170V92q0-34 32-34t32 34v78z"
        fill="#ffe9a8"
        fillOpacity=".85"
      />
      <path
        d="M476 170V92q0-34 32-34t32 34v78zM508 58v112M476 114h64M566 170V92q0-34 32-34t32 34v78zM598 58v112M566 114h64"
        fill="none"
        stroke="#bfe3e0"
        strokeWidth="6"
      />
      {/* ark */}
      <path d="M36 350V120q0-76 92-76t92 76v230z" fill="#0f3a50" />
      <path d="M56 350V126q0-62 72-62t72 62v224z" fill="#eaf6f3" />
      <path d="M68 338V130q0-52 60-52t60 52v208z" fill="#2a6fd0" />
      <path
        d="M88 338V96M108 338V82M128 338V78M148 338V82M168 338V96"
        stroke="#1f56a6"
        strokeWidth="7"
      />
      <path d="M102 176l8-22 10 14 8-20 8 20 10-14 8 22z" fill="#ffe9a8" />
      <path d="M102 181h52v7h-52zM80 316h96v7H80z" fill="#ffe9a8" />
      <path d="M24 350h208v16H24z" fill="#a9cfd2" />
      {/* eternal light */}
      <path d="M262 0v84" stroke="#0a2438" strokeWidth="4" />
      <path d="M248 84h28l-6 26h-16z" fill="#ffe9a8" />
      <circle className="glow" cx="262" cy="98" r="44" fill="#ffe9a8" fillOpacity=".28" />
      {/* reader in a tallit */}
      <g transform="translate(-32 0)">
        <path d="M322 380v14h26M352 380v14h26" stroke="#0a2438" strokeWidth="15" fill="none" />
        <path d="M296 384q-14-104 20-160 28-22 54 2l16 158z" fill="#eef8f6" />
        <path d="M296 384q-14-104 20-160-2 70 8 160z" fill="#c3dfe0" />
        <path d="M294 340h88l1 9h-88zM295 355h89l1 5h-89z" fill="#1f56a6" />
        <path
          d="M300 384v14M312 384v12M326 384v14M340 384v12M354 384v14M368 384v12M382 384v14"
          stroke="#eef8f6"
          strokeWidth="3"
        />
        <Neck head={[344, 186]} collar={[342, 220]} />
        <DoradHead x={346} y={174} />
        <path d="M316 226q26 16 54 0l6 18q-34 16-66 0z" fill="#1f56a6" />
        {/* bimah and scroll */}
        <path d="M410 276h204v118H410z" fill="#2f8f98" />
        <path d="M410 276h204v20H410z" fill="#7fdcc0" />
        <path d="M426 316h172v58H426z" fill="none" stroke="#7fdcc0" strokeWidth="4" />
        <path d="M396 262h232v16H396z" fill="#eaf6f3" />
        <path d="M448 196h136v62H448z" fill="#fbf2d6" />
        <path
          d="M462 210h46M462 220h46M462 230h46M462 240h38M524 210h46M524 220h46M524 230h46M524 240h46"
          stroke="#7d8d8c"
          strokeWidth="3"
        />
        <path d="M440 176v88M592 176v88" stroke="#8a5a3c" strokeWidth="7" strokeLinecap="round" />
        <path d="M440 192v70M592 192v70" stroke="#f1e2b8" strokeWidth="20" />
        {/* arm with the pointer */}
        <path
          d="M352 246l34 28 38-26"
          fill="none"
          stroke="#d9ecea"
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="430" cy="243" r="10" fill="var(--skin)" />
        <path d="M432 242l50-10" stroke="#b9c6cc" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path className="dark" d="M0 0h640v420H0z" fill="#0b2941" />
    </svg>
  );
}
