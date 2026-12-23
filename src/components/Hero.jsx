import { useState } from 'react';
import { compareWords } from '../lib/distance.js';
import { Typed, useText, useTyped } from '../lib/typing.jsx';
import { DistanceMap } from './DistanceMap.jsx';

const MAX_LETTERS = 14;
const MAX_LISTED = 4;

function describe({ steps, distance }, text) {
  if (distance === 0) return text.sameName;
  const edits = steps
    .filter((step) => step.type !== 'keep')
    .map((step) => {
      if (step.type === 'change') return text.change(step.from, step.to);
      return step.type === 'add' ? text.add(step.to) : text.drop(step.from);
    });
  const listed = edits.slice(0, MAX_LISTED);
  if (edits.length > MAX_LISTED) listed.push(text.more(edits.length - MAX_LISTED));
  return `${text.edits(distance)}: ${listed.join(', ')}.`;
}

export function Hero() {
  const text = useText();
  const typed = useTyped();
  const [name, setName] = useState('');
  const shownName = name.trim() || text.comparedName;
  const word = shownName.replace(/\s+/g, '');

  return (
    <section className="hero">
      <DistanceMap from={word} to={text.lastName} name={`${text.firstName} ${text.lastName}`}>
        <span className="map-word" aria-hidden="true">
          {Array.from(typed(text.firstName)).map((letter, index) => (
            <span key={index}>{letter}</span>
          ))}
        </span>
      </DistanceMap>
      <p className="hero-text">
        <Typed>{text.heroText}</Typed>
      </p>
      <div className="hero-form">
        <label htmlFor="visitor-name">{text.nameLabel}</label>
        <input
          id="visitor-name"
          value={name}
          maxLength={MAX_LETTERS}
          placeholder={text.namePlaceholder}
          autoComplete="off"
          spellCheck="false"
          dir="auto"
          onChange={(event) => setName(event.target.value)}
        />
        <p aria-live="polite">
          <strong>
            <bdi>{shownName}</bdi>
          </strong>{' '}
          {name.trim() || word !== text.lastName
            ? describe(compareWords(word, text.lastName), text)
            : text.edits(0)}
        </p>
      </div>
    </section>
  );
}
