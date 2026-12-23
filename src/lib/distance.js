// Levenshtein distance with the full table and one cheapest path through it.
export function compareWords(from, to) {
  const a = Array.from(from.toLowerCase());
  const b = Array.from(to.toLowerCase());
  const table = [Array.from({ length: b.length + 1 }, (_, column) => column)];

  for (let i = 1; i <= a.length; i += 1) {
    table.push([i]);
    for (let j = 1; j <= b.length; j += 1) {
      table[i].push(
        Math.min(
          table[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
          table[i - 1][j] + 1,
          table[i][j - 1] + 1
        )
      );
    }
  }

  const steps = [];
  let i = a.length;
  let j = b.length;
  while (i > 0 || j > 0) {
    const isMatch = i > 0 && j > 0 && a[i - 1] === b[j - 1];
    if (i > 0 && j > 0 && table[i][j] === table[i - 1][j - 1] + (isMatch ? 0 : 1)) {
      steps.unshift({ type: isMatch ? 'keep' : 'change', row: i, column: j, from: a[i - 1], to: b[j - 1] });
      i -= 1;
      j -= 1;
    } else if (j > 0 && table[i][j] === table[i][j - 1] + 1) {
      steps.unshift({ type: 'add', row: i, column: j, to: b[j - 1] });
      j -= 1;
    } else {
      steps.unshift({ type: 'drop', row: i, column: j, from: a[i - 1] });
      i -= 1;
    }
  }

  return { table, steps, distance: table[a.length][b.length] };
}

export function getDistance(from, to) {
  return compareWords(from, to).distance;
}
