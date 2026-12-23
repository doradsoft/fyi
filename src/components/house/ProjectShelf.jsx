import { projects } from '../../data/projects.js';
import { localize } from '../../lib/i18n.js';
import { Link, useRouter } from '../../lib/router.jsx';
import { Typed, useText } from '../../lib/typing.jsx';

// What stands in each niche. Projects without a drawing are left to the full list.
const objects = {
  'bible-on-site': (
    <>
      <path d="M44 34h74q10 0 10 10v72H54q-10 0-10-10z" fill="#2a6fd0" />
      <path d="M54 104h74v12H54q-7 0-7-6t7-6z" fill="#eaf6f3" />
      <path d="M58 34v70" stroke="#1f56a6" strokeWidth="5" />
      <path d="M78 52h32v5H78zM78 63h32v5H78z" fill="#ffe9a8" />
      <path d="M104 104v28l-7-6-7 6v-28z" fill="#7fdcc0" />
    </>
  ),
  ulpan: (
    <>
      <path d="M30 76h46v46H30z" fill="#7fdcc0" />
      <path d="M94 76h46v46H94z" fill="#eaf6f3" />
      <path d="M62 28h46v46H62z" fill="#ffe9a8" />
      <g fill="#0a2438" fontSize="34" fontWeight="700" textAnchor="middle">
        <text x="85" y="63">א</text>
        <text x="53" y="111">ג</text>
        <text x="117" y="111">ב</text>
      </g>
    </>
  ),
  'html-flip-book': (
    <>
      <path d="M22 112V50q34-12 63 4v62q-30-14-63-4z" fill="#eaf6f3" />
      <path d="M148 112V50q-34-12-63 4v62q30-14 63-4z" fill="#a9cfd2" />
      <path d="M85 116V54q14-34 46-32l-8 60q-22 4-38 34z" fill="#7fdcc0" />
      <path d="M34 66q20-5 38 1M34 78q20-5 38 1M34 90q20-5 38 1" stroke="#5f8b9a" strokeWidth="3" fill="none" />
    </>
  ),
  'wrong-lang': (
    <>
      <path d="M36 44q0-10 10-10h78q10 0 10 10v68q0 10-10 10H46q-10 0-10-10z" fill="#a9cfd2" />
      <path d="M44 38q0-8 8-8h66q8 0 8 8v58q0 8-8 8H52q-8 0-8-8z" fill="#eaf6f3" />
      <g fill="#0a2438" fontSize="32" fontWeight="700">
        <text x="54" y="62">A</text>
        <text x="92" y="94" fill="#1f56a6">
          ש
        </text>
      </g>
    </>
  ),
};

export function ProjectShelf() {
  const { lang } = useRouter();
  const text = useText();

  return (
    <section className="shelf" aria-labelledby="projects">
      <h2 id="projects">
        <Typed>{text.portfolio}</Typed>
      </h2>
      <ul>
        {projects
          .filter((project) => objects[project.id])
          .map((project) => localize(project, lang))
          .map((project) => (
            <li key={project.id}>
              <a href={project.liveUrl ?? project.repoUrl} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 170 124" direction="ltr" aria-hidden="true">
                  {objects[project.id]}
                </svg>
                <h3>
                  <Typed>{project.title}</Typed>
                </h3>
                <p>
                  <Typed>{project.kind}</Typed>
                </p>
              </a>
            </li>
          ))}
      </ul>
      <Link className="text-link" to="/portfolio/">
        {text.allProjects}
      </Link>
    </section>
  );
}
