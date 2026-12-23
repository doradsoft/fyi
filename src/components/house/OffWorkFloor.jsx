import { useRouter } from '../../lib/router.jsx';
import { Typed, useText } from '../../lib/typing.jsx';
import { CourtScene } from './CourtScene.jsx';
import { LivingScene } from './LivingScene.jsx';
import { SynagogueScene } from './SynagogueScene.jsx';
import { TripScene } from './TripScene.jsx';

// The ball comes down along the walls, away from the open scroll, and ends the
// day where it started: in a game.
const rooms = [
  { id: 'torah', Scene: SynagogueScene, stops: [['wall', 30]] },
  { id: 'family', Scene: LivingScene, stops: [['wall', 220]] },
  { id: 'trips', Scene: TripScene, stops: [['wall', 60]] },
  { id: 'basketball', Scene: CourtScene },
];

// The court is mirrored in Hebrew, so its hoop always faces the falling ball.
const courtStops = { en: [[300, 262]], he: [[340, 262]] };

export function OffWorkFloor() {
  const { lang } = useRouter();
  const text = useText();
  return (
    <section className="floor off-work" aria-labelledby="off-work">
      <div className="panes">
        {rooms.map(({ id, Scene, stops = courtStops[lang] }) => (
          <div key={id} className={`room ${id}`} data-stops={JSON.stringify(stops)}>
            <Scene />
          </div>
        ))}
      </div>
      <div className="caption">
        <h2 id="off-work">
          <Typed>{text.offWork.title}</Typed>
        </h2>
        <p>
          <Typed>{text.offWork.text}</Typed>
        </p>
      </div>
    </section>
  );
}
