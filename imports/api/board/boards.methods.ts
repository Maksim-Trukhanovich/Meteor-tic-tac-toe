import { Meteor } from 'meteor/meteor';
import { BoardsCollection } from './boards';
import type { BoardCell } from './types';
import { RoomsCollection } from '../room/rooms';
import { checkWinner, checkDraw } from '../../utils/board/board.utils';
import { PlayerSymbol } from '../../constants/board.constants';
import { ROOM_STATUS } from '/imports/constants/rooms.constants';

export const makeMove = async (boardId: string, cellIndex: number) => {
  if (!Meteor.userId()) {
    throw new Meteor.Error('not-authorized', 'You must be logged in to make a move');
  }

  const board = await BoardsCollection.findOneAsync({ _id: boardId });

  if (!board) {
    throw new Meteor.Error('board-not-found', 'Board not found');
  }

  const room = await RoomsCollection.findOneAsync({ _id: board.roomId });

  if (!room) {
    throw new Meteor.Error('room-not-found', 'Room not found');
  }

  if (!room.players.includes(Meteor.userId()!)) {
    throw new Meteor.Error('not-authorized', 'You must be a player in this room to make a move');
  }

  if (room.status !== 'playing') {
    throw new Meteor.Error('game-not-active', 'Game is not active');
  }

  if (room.winner) {
    throw new Meteor.Error('game-finished', 'Game is already finished');
  }

  if (cellIndex < 0 || cellIndex >= board.cells.length) {
    throw new Meteor.Error('invalid-cell', 'Invalid cell index');
  }

  if (board.cells[cellIndex] !== '') {
    throw new Meteor.Error('cell-occupied', 'Cell is already occupied');
  }

  const playerIndex = room.players.indexOf(Meteor.userId()!);
  const playerSymbol: PlayerSymbol = playerIndex === 0 ? PlayerSymbol.X : PlayerSymbol.O;

  if (board.currentTurn !== playerSymbol) {
    throw new Meteor.Error('not-your-turn', 'It is not your turn');
  }

  const newCells: BoardCell[] = [...board.cells];
  newCells[cellIndex] = playerSymbol;

  const winner = checkWinner(newCells);
  const isDraw = !winner && checkDraw(newCells);
  const nextTurn: PlayerSymbol = board.currentTurn === PlayerSymbol.X ? PlayerSymbol.O : PlayerSymbol.X;

  const updateData = {
    cells: newCells,
    currentTurn: winner || isDraw ? board.currentTurn : nextTurn,
    updatedAt: new Date(),
  };

  if (winner) {
    const winnerUserId = room.players[playerIndex];
    await RoomsCollection.updateAsync(room._id!, {
      $set: {
        status: ROOM_STATUS.FINISHED,
        winner: winnerUserId,
        updatedAt: new Date(),
      },
    });
  } else if (isDraw) {
    await RoomsCollection.updateAsync(room._id!, {
      $set: {
        status: ROOM_STATUS.FINISHED,
        winner: 'draw',
        updatedAt: new Date(),
      },
    });
  }

  await BoardsCollection.updateAsync(boardId, {
    $set: updateData,
  });
};

Meteor.methods({
  async 'boards.makeMove'(boardId: string, cellIndex: number) {
    return await makeMove(boardId, cellIndex);
  },
});
