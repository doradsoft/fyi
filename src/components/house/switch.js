const DURATION = 950;

// Plays a language switch: the lights go out, rooms slide to their mirrored
// side, the ball is passed across, and each room lights up again.
export function playSwitch(house, before, after) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let order = 0;
  for (const [element, left] of after.places) {
    const from = (before.places.get(element) ?? left) - left;
    const box = element.getBoundingClientRect();
    const isOnScreen = box.bottom > 0 && box.top < window.innerHeight;
    if (!isOnScreen) continue;
    const delay = order * 45;
    order += 1;

    if (from !== 0) {
      element.animate(
        { transform: [`translateX(${from}px)`, 'none'] },
        { duration: DURATION, delay, easing: 'cubic-bezier(.3, 1.35, .5, 1)', fill: 'backwards' },
      );
    }
    if (element.classList.contains('is-lit')) {
      element
        .querySelector('.dark')
        ?.animate(
          { opacity: [0, 0.8, 0.8, 0.2, 0.6, 0], offset: [0, 0.12, 0.6, 0.68, 0.74, 1] },
          { duration: DURATION + 250, delay },
        );
    }
  }

  const [fromX, fromY] = before.position;
  const [toX, toY, size] = after.position;
  const lift = Math.min(170, window.innerHeight * 0.2);
  const spin = toX < fromX ? -1 : 1;
  const frames = Array.from({ length: 21 }, (_, step) => {
    const t = step / 20;
    const x = fromX + (toX - fromX) * t;
    const y = fromY + (toY - fromY) * t - 4 * lift * t * (1 - t);
    const turn = (toX + toY) * 0.9 - spin * 540 * (1 - t);
    return { transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${size})` };
  });
  house.querySelector('.ball').animate(frames, { duration: DURATION });
  house
    .querySelector('.trail')
    .animate({ opacity: [0, 0, 1] }, { duration: DURATION + 300, easing: 'ease-in' });
}
