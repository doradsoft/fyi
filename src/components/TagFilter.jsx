// Filtering a handful of entries is noise, so the control appears once a list
// is long enough to need it.
const MIN_ITEMS = 8;

export function TagFilter({ label, allLabel, tags, itemCount, selected, onSelect }) {
  if (itemCount < MIN_ITEMS) return null;

  return (
    <div className="filter-bar" role="group" aria-label={label}>
      {['All', ...tags].map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => onSelect(tag)}
          aria-pressed={selected === tag}
        >
          {tag === 'All' ? allLabel : tag}
        </button>
      ))}
    </div>
  );
}
