import { DoradHead } from './DoradHead.jsx';
import { Face, Neck } from './People.jsx';
import { Shelves } from './Shelves.jsx';

export function StudyScene() {
  return (
    <svg viewBox="0 0 640 420" aria-hidden="true">
      <path d="M0 0h640v420H0z" fill="#23697f"/>
      <path d="M0 350h640v70H0z" fill="#123f56"/>
      <Shelves />
      <path d="M320 0v66" stroke="#0a2438" strokeWidth="5"/>
      <path d="M272 104q6-40 48-40t48 40z" fill="#7fdcc0"/>
      <path d="M320 64q42 0 48 40h-26q-2-30-22-40z" fill="#56b9a4"/>
      <path className="glow" d="M276 104h88l150 246H126z" fill="#ffe9a8" fillOpacity=".26"/>
      <circle className="glow" cx="320" cy="108" r="13" fill="#fff6d6"/>
      {/* left */}
      <path d="M112 392v-74h66M112 318v-98" stroke="#0a2438" strokeWidth="11" strokeLinecap="round" fill="none"/>
      <path d="M146 312h58l4 72" stroke="#0c2f49" strokeWidth="27" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M116 322q-8-94 28-106 34-4 42 34l4 72z" fill="#eaf6f3"/>
      <path d="M116 322q-8-94 28-106-8 44-2 106z" fill="#bcdcdc"/>
      <Neck head={[180, 184]} collar={[166, 214]} fill="#b97e5a" />
      <ellipse cx="182" cy="172" rx="27" ry="30" fill="#cf9670"/>
      <path d="M200 152q-22-18-42-2-10 16-6 38 10 0 12-16 6 2 10-8 16 0 26-12z" fill="#3a2c2c"/>
      <path d="M190 142q-26-10-36 16l7 5q8-16 29-21z" fill="#0f3350"/>
      <path d="M160 188q4 30 26 30 22-2 22-30-10 8-22 6-14 2-26-6z" fill="#3a2c2c"/>
      <Face x={182} y={170} turn={6} />
      <path d="M160 238l40 36 50-14" stroke="#eaf6f3" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <circle cx="256" cy="258" r="10" fill="#cf9670"/>
      {/* right */}
      <path d="M528 392v-74h-66M528 318v-98" stroke="#0a2438" strokeWidth="11" strokeLinecap="round" fill="none"/>
      <path d="M494 312h-58l-4 72" stroke="#0c2f49" strokeWidth="27" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M524 322q8-94-28-106-34-4-42 34l-4 72z" fill="#7fdcc0"/>
      <path d="M524 322q8-94-28-106 8 44 2 106z" fill="#56b9a4"/>
      <Neck head={[460, 184]} collar={[474, 214]} />
      <DoradHead x={458} y={172} facing="left" />
      <path d="M480 238l-34 26-26-44" stroke="#7fdcc0" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <circle cx="416" cy="212" r="10" fill="var(--skin)"/>
      {/* table + books */}
      <path d="M196 276h248v15H196z" fill="#eaf6f3"/>
      <path d="M196 291h248v6H196z" fill="#a9cfd2"/>
      <path d="M222 297v97M418 297v97" stroke="#a9cfd2" strokeWidth="11"/>
      <path d="M250 274q34-16 68-2 34-14 68 2l-6-24q-32-10-62 2-30-12-62-2z" fill="#fff"/>
      <path d="M318 272v-20q30-12 62-2l6 24q-34-16-68-2z" fill="#dcebea"/>
      <path d="M268 258q22-5 42 0M266 265q24-5 44 0M328 258q20-5 42 0M328 265q22-5 44 0" stroke="#5f8b9a" strokeWidth="2.500" fill="none"/>
      <path className="page-turn" d="M318 272v-20q-18-22-44-20l-4 20q28 2 48 20z" fill="#fff" stroke="#bcdcdc" strokeWidth="2"/>
      <path className="dark" d="M0 0h640v420H0z" fill="#0b2941"/>
    </svg>
  );
}
