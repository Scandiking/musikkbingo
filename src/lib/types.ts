export type BingoSquare = {
  text: string;
  isFreeSquare: boolean;
};

export type BingoCard = {
  id: string;
  gridSize: number;
  squares: BingoSquare[][];
  generatedAt: number;
};

export type SongCategory = {
  id: string;
  label: string;
  songs: string[];
};
