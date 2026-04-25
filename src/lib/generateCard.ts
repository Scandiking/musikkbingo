import type { BingoCard, BingoSquare } from './types';

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateCard(
  songs: string[],
  gridSize: number,
  hasFreeSquare: boolean
): BingoCard {
  const needed = gridSize * gridSize;
  if (songs.length < needed) {
    throw new Error(
      `Trenger minst ${needed} sanger for et ${gridSize}×${gridSize}-kort. Du har ${songs.length}.`
    );
  }

  const selected = shuffle(songs).slice(0, needed);

  const centerIndex = Math.floor(needed / 2);
  if (hasFreeSquare && gridSize % 2 === 1) {
    selected[centerIndex] = '__FREE__';
  }

  const squares: BingoSquare[][] = [];
  for (let r = 0; r < gridSize; r++) {
    squares[r] = [];
    for (let c = 0; c < gridSize; c++) {
      const text = selected[r * gridSize + c];
      squares[r][c] = {
        text: text === '__FREE__' ? 'GRATIS' : text,
        isFreeSquare: text === '__FREE__',
      };
    }
  }

  return {
    id: crypto.randomUUID(),
    gridSize,
    squares,
    generatedAt: Date.now(),
  };
}

export function generateCards(
  songs: string[],
  count: number,
  gridSize: number,
  hasFreeSquare: boolean
): BingoCard[] {
  return Array.from({ length: count }, () =>
    generateCard(songs, gridSize, hasFreeSquare)
  );
}
