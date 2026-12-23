const DRAWING_WIDTH = 640;

// Drops the ball through the house as the page scrolls and lights each room it
// reaches.
export function followBall(house) {
  const ball = house.querySelector('.ball');
  const trail = house.querySelector('.trail path');
  const spots = Array.from(house.querySelectorAll('[data-stops]'));
  const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let points = [];
  let rooms = [];
  let hop = 0;
  let position = [0, 0, 1];
  let places = new Map();

  const locate = (index, t) => {
    const [fromX, fromY, fromSize] = points[index];
    const [toX, toY, toSize] = points[index + 1];
    // The first leg is the shot at the hoop, the rest are falls with a bounce.
    const lift = index === 0 ? 5.2 * hop * t * (1 - t) : 4.4 * hop * t * (1 - t) ** 2;
    return [
      fromX + (toX - fromX) * t,
      fromY + (toY - fromY) * t - lift,
      fromSize + (toSize - fromSize) * t,
    ];
  };

  const move = () => {
    const viewport = window.innerHeight;
    const houseTop = house.getBoundingClientRect().top + window.scrollY;
    const shot = Math.min(viewport * 0.22, 160);
    let index = 0;
    let t = 0;

    if (isCalm) {
      index = points.length - 2;
      t = 1;
    } else if (window.scrollY < shot) {
      t = Math.max(0, window.scrollY / shot);
    } else {
      const firstY = points[1][1];
      const lastY = points[points.length - 1][1];
      const maxScroll = document.documentElement.scrollHeight - viewport;
      const end = Math.min(maxScroll, lastY + houseTop - viewport * 0.5);
      const progress = Math.min(1, (window.scrollY - shot) / Math.max(1, end - shot));
      const y = firstY + (lastY - firstY) * progress;
      index = 1;
      while (index < points.length - 2 && y > points[index + 1][1]) index += 1;
      const span = points[index + 1][1] - points[index][1];
      // Arrives a little early, so it rests at each stop.
      t = Math.min(1, Math.max(0, (y - points[index][1]) / span) / 0.8);
    }

    position = locate(index, t);
    const [x, y, size] = position;
    ball.style.transform = `translate(${x}px, ${y}px) rotate(${(x + y) * 0.9}deg) scale(${size})`;
    for (const { element, firstStop } of rooms) {
      const isLit = isCalm || index >= firstStop || (index === firstStop - 1 && t > 0.96);
      element.classList.toggle('is-lit', isLit);
    }
  };

  const measure = () => {
    const origin = house.getBoundingClientRect();
    points = [];
    rooms = [];
    for (const element of spots) {
      const box = element.querySelector('svg').getBoundingClientRect();
      const scale = box.width / DRAWING_WIDTH;
      const parent = element.parentElement.getBoundingClientRect();
      const isOnLeft = box.left + box.right < parent.left + parent.right;
      // A pane is a quarter of a room, so the ball shrinks to fit it.
      const size = element.parentElement.classList.contains('panes') ? 0.55 : 1;
      if (element.classList.contains('room')) rooms.push({ element, firstStop: points.length });
      for (const [x, y] of JSON.parse(element.dataset.stops)) {
        let drawnX = x;
        if (x === 'side') drawnX = isOnLeft ? 618 : 22;
        if (x === 'wall') drawnX = isOnLeft ? 647 : -7;
        points.push([
          box.left - origin.left + drawnX * scale,
          box.top - origin.top + y * scale,
          size,
        ]);
      }
      hop = box.width * 0.12;
    }

    places = new Map(
      Array.from(house.querySelectorAll('.roof > *, .floor > *, .shelf li, .panes > *'), (element) => [
        element,
        element.offsetLeft,
      ]),
    );

    let path = '';
    for (let index = 0; index < points.length - 1; index += 1) {
      for (let step = 0; step <= 25; step += 1) {
        const [x, y] = locate(index, step / 25);
        path += `${path ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
    }
    trail.setAttribute('d', path);
    move();
  };

  measure();
  const resize = new ResizeObserver(measure);
  resize.observe(house);
  window.addEventListener('scroll', move, { passive: true });
  return {
    getLayout: () => ({ position, places }),
    stop: () => {
      resize.disconnect();
      window.removeEventListener('scroll', move);
    },
  };
}
