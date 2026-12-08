export default function makePosition({
  activeIndex,
  aspectRatio,
  gap,
  gutter,
  screenWidth,
  numVideos,
  minVideoWidth,
}) {
  const availableWidth = screenWidth - 2 * gutter;

  const maxCols = Math.max(
    1,
    Math.min(3, Math.floor(availableWidth / (minVideoWidth + gap)))
  );
  const expandedTiles = maxCols > 1 ? 3 : 0;
  const numRows = Math.ceil((numVideos + expandedTiles) / maxCols);

  const videoWidth = Math.max(
    minVideoWidth,
    (availableWidth - (maxCols - 1) * gap) / maxCols
  );
  const videoHeight = videoWidth / aspectRatio;
  const span = maxCols > 1 ? 2 : 1;
  const activeCol = Math.min(activeIndex % maxCols, maxCols - span);
  const activeRow = Math.min(Math.floor(activeIndex / maxCols), numRows - span);

  const positions = { pos: [] };
  let nextCell = 0;

  const isExpandedCell = (cell) => {
    const col = cell % maxCols;
    const row = Math.floor(cell / maxCols);
    return (
      col >= activeCol &&
      col < activeCol + span &&
      row >= activeRow &&
      row < activeRow + span
    );
  };

  for (let index = 0; index < numVideos; index++) {
    const isActive = index === activeIndex;
    const tileSpan = isActive ? span : 1;

    while (isExpandedCell(nextCell)) {
      nextCell++;
    }

    const cell = isActive ? activeRow * maxCols + activeCol : nextCell++;
    const col = cell % maxCols;
    const row = Math.floor(cell / maxCols);
    positions.pos.push({
      x: gutter + col * (videoWidth + gap),
      y: gutter + row * (videoHeight + gap),
      width: tileSpan * videoWidth + (tileSpan - 1) * gap,
      height: tileSpan * videoHeight + (tileSpan - 1) * gap,
    });
  }

  return { positions };
}
