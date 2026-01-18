import type { BoardCell } from '../../api/board/types';
import { PlayerSymbol } from '../../constants/board.constants';

export const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

const getPlayerSymbol = (symbol: BoardCell): PlayerSymbol | null => {
  if (symbol === PlayerSymbol.X) {
    return PlayerSymbol.X;
  }
  if (symbol === PlayerSymbol.O) {
    return PlayerSymbol.O;
  }
  return null;
};

export const checkWinner = (cells: BoardCell[]): PlayerSymbol | null => {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    const symbol = cells[a];
    if (symbol === cells[b] && symbol === cells[c]) {
      return getPlayerSymbol(symbol);
    }
  }
  return null;
};

export const checkDraw = (cells: BoardCell[]) => {
  return cells.every((cell) => cell !== '');
};
