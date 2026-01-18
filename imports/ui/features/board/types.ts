import type { Board as BoardType } from '../../../api/board/boards';
import { PlayerSymbol } from '/imports/constants/board.constants';

export type BoardProps = {
  board: BoardType;
  playerSymbol?: PlayerSymbol;
  isPlayerInRoom: boolean;
  onCellClick?: (cellIndex: number) => void;
  winner?: string | 'draw';
};
