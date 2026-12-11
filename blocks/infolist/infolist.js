export default function decorate(block) {
  const rows = [...block.children];
  const fragment = document.createDocumentFragment();

  // A single-cell first row is treated as the list title.
  if (rows.length && rows[0].children.length === 1) {
    const title = document.createElement('strong');
    title.textContent = rows.shift().textContent.trim();
    if (title.textContent) fragment.append(title);
  }

  const ol = document.createElement('ol');
  ol.className = 'alternating-colors';

  rows.forEach((row) => {
    const [headCell, ...bodyCells] = row.children;
    if (!headCell) return;

    const li = document.createElement('li');
    const heading = headCell.textContent.trim();
    if (heading) {
      const strong = document.createElement('strong');
      strong.textContent = heading;
      li.append(strong);
    }

    bodyCells.forEach((cell) => {
      if (cell.querySelector('p')) {
        li.append(...cell.children);
      } else if (cell.textContent.trim()) {
        const p = document.createElement('p');
        p.textContent = cell.textContent.trim();
        li.append(p);
      }
    });

    if (li.children.length) ol.append(li);
  });

  fragment.append(ol);
  block.replaceChildren(fragment);
}
