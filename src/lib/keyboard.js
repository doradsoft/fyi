// The same physical keys on the US and the Israeli (SI-1452) layouts.
const latinKeys = "qwertyuiopasdfghjkl;'zxcvbnm,./";
const hebrewKeys = "/'קראטוןםפשדגכעיחלךף,זסבהנמצתץ.";

const toHebrew = new Map(Array.from(latinKeys, (key, index) => [key, hebrewKeys[index]]));
const toLatin = new Map(Array.from(hebrewKeys, (key, index) => [key, latinKeys[index]]));

// Text as it comes out when typed with the keyboard set to the other language.
export function switchLayout(text) {
  const map = /[א-ת]/.test(text) ? toLatin : toHebrew;
  return Array.from(text.toLowerCase(), (character) => map.get(character) ?? character).join('');
}
