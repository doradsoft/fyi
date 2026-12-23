import { LivingScene } from '../components/house/LivingScene.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Link } from '../lib/router.jsx';
import { useText } from '../lib/typing.jsx';

const EmptyRoom = () => <LivingScene isEmpty />;

export function NotFoundPage() {
  const text = useText();
  return (
    <PageHeader title={text.notFoundTitle} lead={text.notFoundText} scene={EmptyRoom} isDark>
      <Link className="text-link" to="/">
        {text.backHome}
      </Link>
    </PageHeader>
  );
}
