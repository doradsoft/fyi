import { DoradHead } from './DoradHead.jsx';
import { Neck } from './People.jsx';

export function RoofScene() {
  return (
    <svg viewBox="0 0 640 470" aria-hidden="true">
      <circle cx="545" cy="70" r="34" fill="#f3f7e6"/>
      <circle cx="558" cy="60" r="30" fill="#123c5b"/>
      <g fill="#fff">
        <circle cx="60" cy="60" r="2.500"/>
        <circle cx="190" cy="30" r="2"/>
        <circle cx="330" cy="84" r="2.500"/>
        <circle cx="430" cy="26" r="2"/>
        <circle cx="610" cy="170" r="2.500"/>
        <circle cx="24" cy="180" r="2"/>
      </g>
      <path d="M0 470V350h46v-40h70v40h40v-66h74v66h60v-34h88v34h62v-52h64v52h50v-30h86v150z" fill="#1a6076"/>
      <g fill="#ffe9a8" opacity=".65">
        <path d="M66 326h12v14H66zM176 304h12v14h-12zM204 304h12v14h-12zM310 332h12v12h-12zM462 316h12v14h-12zM586 336h12v14h-12z"/>
      </g>
      {/* hoop */}
      <path d="M92 456V150" stroke="#0a2438" strokeWidth="12"/>
      <path d="M92 190l52-24" stroke="#0a2438" strokeWidth="8"/>
      <path d="M140 92l12-4v122l-12-4z" fill="#eaf6f3"/>
      <path d="M152 88l7 3v116l-7 3z" fill="#a9cfd2"/>
      <path d="M158 180h66" stroke="#f2603c" strokeWidth="7" strokeLinecap="round"/>
      <path d="M164 184l9 46M178 184l4 46M192 184v46M206 184l-5 46M220 184l-11 46M168 200h48M171 216h40" stroke="#eaf6f3" strokeWidth="2.500" fill="none"/>
      {/* player */}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M478 348l-20 48 8 52" stroke="#0c2f49" strokeWidth="25"/>
        <path d="M492 348l22 46-6 54" stroke="#123f5e" strokeWidth="25"/>
        <path d="M460 452h-22M506 452h-22" stroke="#eaf6f3" strokeWidth="15"/>
        <path d="M494 256l-28-34-22-44" stroke="var(--skin-shade)" strokeWidth="16"/>
      </g>
      <path d="M458 252q28-22 56 0l4 104q-32 12-62 0z" fill="#7fdcc0"/>
      <path d="M494 242q12 2 20 10l4 104q-10 4-20 5z" fill="#56b9a4"/>
      <path d="M500 262l-34-30-14-50" stroke="var(--skin)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <Neck head={[484, 212]} collar={[487, 244]} />
      <DoradHead x={484} y={204} facing="left" />
      <path d="M0 456h640v14H0z" fill="#0a2438"/>
      <path d="M0 456h640" stroke="#7fdcc0" strokeWidth="3" opacity=".5"/>
    </svg>
  );
}
