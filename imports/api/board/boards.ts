import { Mongo } from 'meteor/mongo';
import type { BoardCell } from './types';
import { PlayerSymbol } from '/imports/constants/board.constants';

export type Board = {
  _id?: string;
  roomId: string;
  cells: BoardCell[];
  currentTurn: PlayerSymbol;
  createdAt: Date;
  updatedAt: Date;
};

export const BoardsCollection = new Mongo.Collection<Board>('boards');
