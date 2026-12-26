// Odd parts of a backtick split are code.
function withCode(text) {
  return text
    .split('`')
    .map((part, index) => (index % 2 === 1 ? <code key={index}>{part}</code> : part));
}

function Block({ block }) {
  switch (block.type) {
    case 'heading':
      return <h2>{block.text}</h2>;
    case 'list':
      return (
        <ul>
          {block.items.map((item, index) => (
            <li key={index}>{withCode(item)}</li>
          ))}
        </ul>
      );
    case 'callout':
      return <aside className="callout">{withCode(block.text)}</aside>;
    case 'quote':
      return (
        <blockquote>
          <p>{block.text}</p>
          {block.source && <cite>{block.source}</cite>}
        </blockquote>
      );
    case 'code':
      return (
        <pre dir="ltr" tabIndex="0">
          <code>{block.text}</code>
        </pre>
      );
    default:
      return <p>{withCode(block.text)}</p>;
  }
}

export function PostBlocks({ blocks }) {
  return blocks.map((block, index) => <Block key={index} block={block} />);
}
