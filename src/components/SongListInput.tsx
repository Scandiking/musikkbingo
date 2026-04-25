interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SongListInput({ value, onChange }: Props) {
  const count = value
    .split('\n')
    .map(s => s.trim())
    .filter(Boolean).length;

  return (
    <div className="song-list-input">
      <label htmlFor="custom-songs" className="input-label">
        Lim inn sangene dine (én sang per linje):
      </label>
      <textarea
        id="custom-songs"
        className="song-textarea"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={'Bohemian Rhapsody — Queen\nHotel California — Eagles\nStairway to Heaven — Led Zeppelin'}
        rows={8}
        spellCheck={false}
      />
      {count > 0 && (
        <p className="song-count-info">{count} sanger registrert</p>
      )}
    </div>
  );
}
