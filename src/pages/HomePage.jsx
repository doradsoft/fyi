import { ContactRows } from '../components/ContactRows.jsx';
import { House } from '../components/house/House.jsx';
import { Typed, useText } from '../lib/typing.jsx';

export function HomePage() {
  const text = useText();

  return (
    <>
      <House />
      <div className="ground">
        <section className="band contact" aria-labelledby="contact">
          <h2 id="contact">
            <Typed>{text.contact}</Typed>
          </h2>
          <ContactRows />
        </section>
      </div>
    </>
  );
}
