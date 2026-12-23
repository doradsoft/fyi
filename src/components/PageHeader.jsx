import { site } from '../data/site.js';
import { getDistance } from '../lib/distance.js';
import { useRouter } from '../lib/router.jsx';
import { Typed, useText } from '../lib/typing.jsx';
import { DistanceMap } from './DistanceMap.jsx';

// The title of the page, measured from the page the visitor came from.
export function PageHeader({ title, lead }) {
  const { previousRoute } = useRouter();
  const text = useText();
  const matches = site.nav.filter((item) => previousRoute.startsWith(item.path));
  const previousTitle = text[(matches.at(-1) ?? site.nav[0]).key];
  const from = previousTitle === title ? text.home : previousTitle;

  return (
    <header className="page-header">
      <DistanceMap key={title} from={from} to={title} />
      <div className="page-intro">
        <p className="lead">
          <Typed>{lead}</Typed>
        </p>
        <p className="muted">{text.fromTo(from, title, getDistance(from, title))}</p>
      </div>
    </header>
  );
}
