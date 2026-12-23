const colors = ['#7fdcc0', '#eaf6f3', '#2a6fd0', '#0f3a50', '#56b9a4', '#a9cfd2'];
const WIDTH = 192;

function getBooks(seed) {
  const books = [];
  let x = 4;
  for (let i = seed; x < WIDTH - 14; i += 1) {
    const width = 12 + ((i * 7) % 9);
    books.push({ x, width, height: 44 + ((i * 13) % 20), color: colors[i % colors.length] });
    x += width + 2;
  }
  return books;
}

const shelves = [
  { x: 24, y: 98 },
  { x: 24, y: 180 },
  { x: 424, y: 98 },
  { x: 424, y: 180 },
].map((shelf) => ({ ...shelf, books: getBooks(shelf.x + shelf.y) }));

export function Shelves() {
  return shelves.map((shelf) => (
    <g key={`${shelf.x}-${shelf.y}`} transform={`translate(${shelf.x} ${shelf.y})`}>
      {shelf.books.map((book) => (
        <rect
          key={book.x}
          x={book.x}
          y={-book.height}
          width={book.width}
          height={book.height}
          fill={book.color}
        />
      ))}
      <rect width={WIDTH} height="9" fill="#0f3a50" />
    </g>
  ));
}
