import { useState } from 'react';
import type { BingoCard } from '../lib/types';
import { CATEGORIES, buildSongPool } from '../lib/categories';
import { generateCards } from '../lib/generateCard';
import BingoCardGrid from './BingoCardGrid';
import CategoryPicker from './CategoryPicker';
import SongListInput from './SongListInput';
import ManualEntryForm from './ManualEntryForm';
import AdUnit from './AdUnit';

type Mode = 'category' | 'custom' | 'manual';

function emptyGrid(size: number): string[][] {
  return Array.from({ length: size }, () => Array(size).fill(''));
}

export default function CardGenerator() {
  const [mode, setMode] = useState<Mode>('category');
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>(
    [CATEGORIES[0]?.id ?? '']
  );
  const [customSongsText, setCustomSongsText] = useState('');
  const [gridSize, setGridSize] = useState(5);
  const [hasFreeSquare, setHasFreeSquare] = useState(true);
  const [cardCount, setCardCount] = useState(1);
  const [manualSquares, setManualSquares] = useState<string[][]>(emptyGrid(5));
  const [cards, setCards] = useState<BingoCard[]>([]);
  const [error, setError] = useState<string | null>(null);

  function handleGridSizeChange(size: number) {
    setGridSize(size);
    setManualSquares(emptyGrid(size));
  }

  function handleGenerate() {
    setError(null);

    if (mode === 'manual') {
      const flat = manualSquares.flat().map(s => s.trim());
      const empty = flat.filter(s => !s).length;
      if (empty > 0) {
        setError(`Fyll inn alle ${gridSize * gridSize} ruter før du genererer.`);
        return;
      }
      const card: BingoCard = {
        id: crypto.randomUUID(),
        gridSize,
        squares: manualSquares.map(row =>
          row.map(text => ({ text: text.trim(), isFreeSquare: false }))
        ),
        generatedAt: Date.now(),
      };
      setCards([card]);
      return;
    }

    try {
      let pool: string[];
      if (mode === 'category') {
        const categoryPool = buildSongPool(selectedCategoryIds);
        const customLines = customSongsText
          .split('\n')
          .map(s => s.trim())
          .filter(Boolean);
        pool = [...new Set([...categoryPool, ...customLines])];
      } else {
        pool = customSongsText
          .split('\n')
          .map(s => s.trim())
          .filter(Boolean);
      }
      const generated = generateCards(pool, cardCount, gridSize, hasFreeSquare);
      setCards(generated);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Noe gikk galt');
    }
  }

  return (
    <div className="generator">
      <div className="generator-controls" data-no-print>
        <div className="mode-tabs">
          {(
            [
              ['category', 'Velg kategori'],
              ['custom', 'Egne sanger'],
              ['manual', 'Manuell utfylling'],
            ] as [Mode, string][]
          ).map(([m, label]) => (
            <button
              key={m}
              className={`mode-tab${mode === m ? ' mode-tab--active' : ''}`}
              onClick={() => setMode(m)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mode-content">
          {mode === 'category' && (
            <>
              <CategoryPicker
                selectedIds={selectedCategoryIds}
                onChange={setSelectedCategoryIds}
              />
              <details className="custom-songs-extra">
                <summary>Legg til egne sanger i tillegg</summary>
                <SongListInput value={customSongsText} onChange={setCustomSongsText} />
              </details>
            </>
          )}
          {mode === 'custom' && (
            <SongListInput value={customSongsText} onChange={setCustomSongsText} />
          )}
          {mode === 'manual' && (
            <ManualEntryForm
              gridSize={gridSize}
              squares={manualSquares}
              onChange={setManualSquares}
            />
          )}
        </div>

        <div className="grid-settings">
          <div className="setting-row">
            <span className="setting-label">Størrelse:</span>
            <div className="size-options">
              {([3, 4, 5] as const).map(s => (
                <button
                  key={s}
                  type="button"
                  className={`size-btn${gridSize === s ? ' size-btn--active' : ''}`}
                  onClick={() => handleGridSizeChange(s)}
                >
                  {s}×{s}
                </button>
              ))}
            </div>
          </div>

          {gridSize % 2 === 1 && mode !== 'manual' && (
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={hasFreeSquare}
                onChange={e => setHasFreeSquare(e.target.checked)}
              />
              Gratis-rute i midten
            </label>
          )}

          {mode !== 'manual' && (
            <div className="setting-row">
              <label htmlFor="card-count" className="setting-label">
                Antall kort:
              </label>
              <input
                id="card-count"
                type="number"
                className="count-input"
                min={1}
                max={50}
                value={cardCount}
                onChange={e =>
                  setCardCount(
                    Math.min(50, Math.max(1, parseInt(e.target.value) || 1))
                  )
                }
              />
            </div>
          )}
        </div>

        {error && <p className="error-msg">{error}</p>}

        <button
          type="button"
          className="btn btn--primary btn--generate"
          onClick={handleGenerate}
        >
          Generer kort
        </button>
      </div>

      {cards.length > 0 && (
        <>
          <div className="print-bar" data-no-print>
            <button
              type="button"
              className="btn btn--print"
              onClick={() => window.print()}
            >
              Skriv ut {cards.length} {cards.length === 1 ? 'kort' : 'kort'}
            </button>
            <span className="print-hint">Kun bingokortene skrives ut</span>
          </div>

          <div className="cards-output">
            {cards.map((card, i) => (
              <div key={card.id}>
                <BingoCardGrid card={card} number={i + 1} />
                {i === 1 && cards.length > 2 && (
                  <AdUnit slot="4567890123" className="ad-between-cards" />
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
