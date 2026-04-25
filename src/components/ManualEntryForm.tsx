interface Props {
  gridSize: number;
  squares: string[][];
  onChange: (squares: string[][]) => void;
}

export default function ManualEntryForm({ gridSize, squares, onChange }: Props) {
  function updateSquare(row: number, col: number, value: string) {
    const next = squares.map(r => [...r]);
    if (!next[row]) next[row] = [];
    next[row][col] = value;
    onChange(next);
  }

  const filled = squares.flat().filter(s => s.trim()).length;
  const total = gridSize * gridSize;

  return (
    <div className="manual-entry">
      <p className="input-label">Fyll inn alle {total} ruter:</p>
      <div
        className="manual-grid"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
      >
        {Array.from({ length: gridSize }, (_, r) =>
          Array.from({ length: gridSize }, (_, c) => (
            <input
              key={`${r}-${c}`}
              type="text"
              className="manual-input"
              value={squares[r]?.[c] ?? ''}
              onChange={e => updateSquare(r, c, e.target.value)}
              placeholder={`Sang ${r * gridSize + c + 1}`}
              maxLength={50}
            />
          ))
        )}
      </div>
      <p className="song-count-info">{filled} / {total} ruter fylt ut</p>
    </div>
  );
}
