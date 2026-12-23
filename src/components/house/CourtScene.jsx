import { DoradHead } from './DoradHead.jsx';
import { Neck } from './People.jsx';

// The ball itself is not drawn here: it lands under the hand at (300, 262).
export function CourtScene() {
  return (
    <svg viewBox="0 0 640 360" aria-hidden="true">
      <path d="M0 0h640v360H0z" fill="#1d5a72" />
      <path d="M0 40h640v12H0z" fill="#23697f" />
      <path d="M430 84h170v96H430z" fill="#0f3350" />
      <path d="M430 84h170v96H430z" fill="#ffe9a8" fillOpacity=".8" className="glow" />
      <path d="M430 84h170v96H430zM487 84v96M543 84v96" stroke="#bfe3e0" strokeWidth="7" fill="none" />
      <path d="M0 268h640v92H0z" fill="#2f8f98" />
      <path d="M0 268h640" stroke="#7fdcc0" strokeWidth="5" />
      <path d="M0 320h170q56 4 66 40" stroke="#eaf6f3" strokeWidth="5" fill="none" opacity=".7" />
      {/* hoop */}
      <path d="M0 92h48" stroke="#0a2438" strokeWidth="12" />
      <path d="M46 34h14v104H46z" fill="#eaf6f3" />
      <path d="M64 122l10 48h42l10-48M74 122l14 48M95 122v48M116 122l-14 48M68 142h54M72 158h46" stroke="#eaf6f3" strokeWidth="3" fill="none" />
      <path d="M60 120h70" stroke="#f0603a" strokeWidth="7" strokeLinecap="round" />
      {/* Dorad dribbling */}
      <path d="M384 230l-32 46 12 48h-18M402 230l30 44-6 50h-18" stroke="#0c2f49" strokeWidth="22" strokeLinejoin="round" fill="none" />
      <path d="M336 328h30M400 328h30" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
      <path d="M424 240q10-82-18-100-18-8-34 2-16 16-10 98z" fill="#7fdcc0" />
      <path d="M424 240q10-82-18-100 4 50-2 100z" fill="#56b9a4" />
      <Neck head={[380, 108]} collar={[390, 140]} />
      <DoradHead x={378} y={96} facing="left" />
      <path d="M386 164l-46 28-34 24" stroke="var(--skin)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M386 162l-28 18" stroke="#6bcdb2" strokeWidth="22" strokeLinecap="round" />
      <path className="dark" d="M0 0h640v360H0z" fill="#0b2941" />
    </svg>
  );
}
