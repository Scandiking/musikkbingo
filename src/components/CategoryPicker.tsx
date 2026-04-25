import { CATEGORIES, buildSongPool } from '../lib/categories';

interface Props {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

export default function CategoryPicker({ selectedIds, onChange }: Props) {
  const totalSongs = buildSongPool(selectedIds).length;

  function toggle(id: string) {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter(i => i !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  }

  return (
    <div className="category-picker">
      <p className="category-picker-label">Velg én eller flere kategorier:</p>
      <div className="category-grid">
        {CATEGORIES.map(cat => (
          <label
            key={cat.id}
            className={`category-chip${selectedIds.includes(cat.id) ? ' category-chip--selected' : ''}`}
          >
            <input
              type="checkbox"
              checked={selectedIds.includes(cat.id)}
              onChange={() => toggle(cat.id)}
            />
            <span>{cat.label}</span>
            <small>{cat.songs.length} sanger</small>
          </label>
        ))}
      </div>
      {totalSongs > 0 && (
        <p className="song-count-info">
          {totalSongs} unike sanger i poolen
        </p>
      )}
    </div>
  );
}
