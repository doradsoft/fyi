import { ContactRows } from '../components/ContactRows.jsx';
import { House } from '../components/house/House.jsx';
import { Typed, useText } from '../lib/typing.jsx';

export function HomePage() {
  const text = useText();

  return (
    <>
      <House />
      <div className="ground">
        <section className="band" aria-labelledby="contact">
          <div className="section-title">
            <h2 id="contact">
              <Typed>{text.contact}</Typed>
            </h2>
          </div>
          <ContactRows />
        </section>
      </div>
    </>
  );
}
