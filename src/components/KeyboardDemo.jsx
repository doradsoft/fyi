import { useId, useState } from 'react';
import { switchLayout } from '../lib/keyboard.js';
import { useText } from '../lib/typing.jsx';

export function KeyboardDemo() {
  const id = useId();
  const text = useText();
  const [value, setValue] = useState('akuo');

  return (
    <div className="demo">
      <label htmlFor={id}>{text.demoLabel}</label>
      <div>
        <input
          id={id}
          value={value}
          maxLength={40}
          autoComplete="off"
          spellCheck="false"
          dir="auto"
          onChange={(event) => setValue(event.target.value)}
        />
        <output htmlFor={id} dir="auto">
          {switchLayout(value)}
        </output>
      </div>
    </div>
  );
}
