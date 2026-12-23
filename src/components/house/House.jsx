import { useLayoutEffect, useRef } from 'react';
import { posts } from '../../data/posts.js';
import { site } from '../../data/site.js';
import { localize } from '../../lib/i18n.js';
import { Link, useRouter } from '../../lib/router.jsx';
import { Typed, useText } from '../../lib/typing.jsx';
import { LivingScene } from './LivingScene.jsx';
import { ProjectShelf } from './ProjectShelf.jsx';
import { RoofScene } from './RoofScene.jsx';
import { StudyScene } from './StudyScene.jsx';
import { SynagogueScene } from './SynagogueScene.jsx';
import { WorkScene } from './WorkScene.jsx';
import { followBall } from './ball.js';
import { playSwitch } from './switch.js';

// `stops` are the points the ball touches, in the drawing's own units. An x of
// 'side' is the wall next to the caption, which depends on layout and language.
function Room({ id, stops, scene, flip = false, children }) {
  const text = useText();
  return (
    <section className={flip ? 'floor flip' : 'floor'} aria-labelledby={id}>
      <div className="room" data-stops={JSON.stringify(stops)}>
        {scene}
      </div>
      <div className="caption">
        <h2 id={id}>
          <Typed>{text.rooms[id].title}</Typed>
        </h2>
        <p>
          <Typed>{text.rooms[id].text}</Typed>
        </p>
        {children}
      </div>
    </section>
  );
}

export function House() {
  const { lang } = useRouter();
  const text = useText();
  const house = useRef(null);

  const lastLayout = useRef(null);

  // Hebrew mirrors the house, so a language switch plays the move between sides.
  useLayoutEffect(() => {
    const follower = followBall(house.current);
    if (lastLayout.current) playSwitch(house.current, lastLayout.current, follower.getLayout());
    return () => {
      lastLayout.current = follower.getLayout();
      follower.stop();
    };
  }, [lang]);

  return (
    <div className="house" ref={house}>
      <section className="roof">
        <div className="roof-text">
          <h1>
            <span>
              <Typed>{text.firstName}</Typed>
            </span>{' '}
            <span>
              <Typed>{text.lastName}</Typed>
            </span>
          </h1>
          <p className="role">
            <Typed>{text.role}</Typed>
          </p>
          <p className="lead">
            <Typed>{text.tagline}</Typed>
          </p>
          <a className="button" href={site.resume} download>
            <Typed>{text.downloadResume}</Typed>
          </a>
        </div>
        <div data-stops="[[452,166],[192,176]]">
          <RoofScene />
        </div>
      </section>
      <Room id="work" stops={[[366, 240]]} scene={<WorkScene />}>
        <Link className="text-link" to="/bio/">
          <Typed>{text.readBio}</Typed>
        </Link>
      </Room>
      <ProjectShelf />
      {/* The ball never touches the open scroll or the book: it goes around. */}
      <Room
        id="synagogue"
        flip
        scene={<SynagogueScene />}
        stops={[
          ['side', 60],
          ['side', 380],
        ]}
      />
      <Room
        id="study"
        scene={<StudyScene />}
        stops={[
          [320, 46],
          ['side', 330],
        ]}
      >
        <ul>
          {posts
            .slice(0, 2)
            .map((post) => localize(post, lang))
            .map((post) => (
              <li key={post.slug}>
                <Link to={`/blog/${post.slug}/`}>
                  <Typed>{post.title}</Typed>
                </Link>
              </li>
            ))}
        </ul>
        <Link className="text-link" to="/blog/">
          <Typed>{text.allPosts}</Typed>
        </Link>
      </Room>
      <Room
        id="living"
        flip
        scene={<LivingScene />}
        stops={[
          [592, 70],
          [528, 318],
        ]}
      />
      <svg className="trail" aria-hidden="true">
        <path />
      </svg>
      <svg className="ball" viewBox="-23 -23 46 46" aria-hidden="true">
        <circle r="22" fill="#f28a3c" />
        <path d="M10-19.600A22 22 0 0 1-14 17Q12 12 10-19.600z" fill="#d8702a" />
        <path
          d="M-22 0H22M0-22V22M-15-16Q-3 0-15 16M15-16Q3 0 15 16"
          stroke="#40220f"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  );
}
