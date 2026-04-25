import type { BingoCard } from '../lib/types';

interface Props {
  card: BingoCard;
  number: number;
}

export default function BingoCardGrid({ card, number }: Props) {
  return (
    <div className="bingo-card">
      <div className="bingo-card-header">
        <span className="bingo-card-title">MUSIKK BINGO</span>
        <span className="bingo-card-number">Kort #{number}</span>
      </div>
      <div
        className="bingo-grid"
        style={{ gridTemplateColumns: `repeat(${card.gridSize}, 1fr)` }}
      >
        {card.squares.flat().map((square, i) => (
          <div
            key={i}
            className={`bingo-square${square.isFreeSquare ? ' bingo-square--free' : ''}`}
          >
            <span className="bingo-square-text">{square.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
