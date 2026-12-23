import { DoradHead } from './DoradHead.jsx';
import { Neck } from './People.jsx';

export function WorkScene() {
  return (
    <svg viewBox="0 0 640 420" aria-hidden="true">
      <path d="M0 0h640v420H0z" fill="#2c7f93"/>
      <path d="M0 350h640v70H0z" fill="#174a61"/>
      <path d="M60 60h150v130H60z" fill="#0f3350"/>
      <circle cx="170" cy="92" r="12" fill="#f3f7e6"/>
      <path d="M60 190v-30h30v-22h28v22h30v-14h32v14h30v30z" fill="#1a6076"/>
      <path d="M60 60h150v130H60zM135 60v130" fill="none" stroke="#bfe3e0" strokeWidth="8"/>
      <path d="M440 96h150v9H440z" fill="#0f3a50"/>
      <path d="M452 50h15v46h-15z" fill="#7fdcc0"/>
      <path d="M470 40h13v56h-13z" fill="#eaf6f3"/>
      <path d="M486 56h17v40h-17z" fill="#2a6fd0"/>
      <path d="M540 76h30l-5 20h-20z" fill="#eaf6f3"/>
      <path d="M555 76q-20-6-18-30 16 6 18 30 0-26 18-34 4 24-18 34" fill="#56b9a4"/>
      {/* chair + desk */}
      <path d="M228 392l30-22 30 22M258 372v-46" stroke="#0a2438" strokeWidth="9" fill="none" strokeLinecap="round"/>
      <path d="M330 268h270v14H330z" fill="#eaf6f3"/>
      <path d="M330 282h270v6H330z" fill="#a9cfd2"/>
      <path d="M352 288v106M578 288v106" stroke="#a9cfd2" strokeWidth="10"/>
      <path d="M442 268l8-34h30l8 34z" fill="#0f3a50"/>
      <g>
        <path d="M396 128h150a8 8 0 0 1 8 8v92a8 8 0 0 1-8 8H396a8 8 0 0 1-8-8v-92a8 8 0 0 1 8-8z" fill="#0a2438"/>
        <path d="M398 138h146v88H398z" fill="#12405a"/>
        <g className="glow code">
          <rect x="410" y="150" width="54" height="7" rx="3" fill="#7fdcc0" style={{ '--i': 0 }}/>
          <rect x="422" y="164" width="82" height="7" rx="3" fill="#eaf6f3" style={{ '--i': 1 }}/>
          <rect x="422" y="178" width="60" height="7" rx="3" fill="#6fb0ff" style={{ '--i': 2 }}/>
          <rect x="434" y="192" width="74" height="7" rx="3" fill="#eaf6f3" style={{ '--i': 3 }}/>
          <rect x="410" y="206" width="36" height="7" rx="3" fill="#7fdcc0" style={{ '--i': 4 }}/>
        </g>
      </g>
      <path d="M340 260h52v8h-52z" fill="#0f3a50"/>
      <path d="M548 246h20v22h-20z" fill="#2a6fd0"/>
      <path d="M568 251q12 0 10 8t-10 5" stroke="#2a6fd0" strokeWidth="4" fill="none"/>
      {/* person */}
      <path d="M262 316h66l6 66" stroke="#123f5e" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M330 392h26" stroke="#eaf6f3" strokeWidth="14" strokeLinecap="round"/>
      <path d="M226 326q-8-92 22-108 34-10 42 26l2 82z" fill="#7fdcc0"/>
      <path d="M226 326q-8-92 22-108-6 40 0 108z" fill="#56b9a4"/>
      <path d="M212 236q-10 50 2 92h54" stroke="#0f3a50" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M264 238l30 42 60-22" stroke="var(--skin)" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M264 236l20 32" stroke="#6bcdb2" strokeWidth="24" strokeLinecap="round"/>
      <Neck head={[270, 186]} collar={[262, 214]} />
      <DoradHead x={272} y={176} />
      <path className="dark" d="M0 0h640v420H0z" fill="#0b2941"/>
      <path className="glow" d="M388 236l-120 184h330l-44-184z" fill="#bff3e6" fillOpacity=".13"/>
    </svg>
  );
}
