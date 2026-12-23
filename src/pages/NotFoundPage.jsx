import { useEffect, useState } from 'react';
import { site } from '../data/site.js';
import { DistanceMap } from '../components/DistanceMap.jsx';
import { getDistance } from '../lib/distance.js';
import { Link, useRouter } from '../lib/router.jsx';
import { useText } from '../lib/typing.jsx';

const MAX_LETTERS = 14;

// Suggests the page whose address needs the fewest edits from the one typed.
function findClosest(route) {
  const typed = route.split('/').filter(Boolean).at(-1)?.slice(0, MAX_LETTERS) ?? '';
  const [closest] = site.nav
    .filter((item) => item.path !== '/')
    .map((item) => {
      const slug = item.path.slice(1, -1);
      return { ...item, slug, typed, distance: getDistance(typed, slug) };
    })
    .sort((a, b) => a.distance - b.distance);
  // Past this point nothing of the address survives, so it is no longer a guess.
  return closest.distance < closest.slug.length ? closest : null;
}

export function NotFoundPage() {
  const { route } = useRouter();
  const text = useText();
  // The static 404 page is built without knowing the address it will answer for.
  const [closest, setClosest] = useState(null);
  useEffect(() => setClosest(findClosest(route)), [route]);

  return (
    <section className="post-header not-found">
      <h1>{text.notFoundTitle}</h1>
      {closest ? (
        <>
          <p className="lead">{text.closest(closest.typed, closest.distance)}</p>
          <Link className="not-found-link" to={closest.path} dir="ltr">
            <DistanceMap from={closest.typed} to={closest.slug} heading="span" />
          </Link>
        </>
      ) : (
        <p className="lead">{text.notFoundText}</p>
      )}
      <Link className="text-link" to="/">
        {text.backHome}
      </Link>
    </section>
  );
}
