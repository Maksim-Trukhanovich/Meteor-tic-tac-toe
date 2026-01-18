import { Meteor } from 'meteor/meteor';
import { RoomsCollection } from './rooms';
import { BoardsCollection } from '../board/boards';
import { ROOM_STATUS } from '../../constants/rooms.constants';
import { getRoomStatusForLeave } from '../../utils/room/room.utils';
import { PlayerSymbol } from '/imports/constants/board.constants';

export const createRoom = async (name: string): Promise<string> => {
  if (!Meteor.userId()) {
    throw new Meteor.Error('not-authorized', 'You must be logged in to create a room');
  }

  if (!name || name.trim().length === 0) {
    throw new Meteor.Error('invalid-name', 'Room name cannot be empty');
  }

  const roomId = await RoomsCollection.insertAsync({
    name: name.trim(),
    createdBy: Meteor.userId()!,
    players: [],
    status: ROOM_STATUS.WAITING,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  const boardId = await BoardsCollection.insertAsync({
    roomId,
    cells: Array(9).fill(''),
    currentTurn: PlayerSymbol.X,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  await RoomsCollection.updateAsync(roomId, {
    $set: { boardId },
  });

  return roomId;
};

export const connectToRoom = async (roomId: string): Promise<void> => {
  if (!Meteor.userId()) {
    throw new Meteor.Error('not-authorized', 'You must be logged in to connect to a room');
  }

  const room = await RoomsCollection.findOneAsync({ _id: roomId });

  if (!room) {
    throw new Meteor.Error('room-not-found', 'Room not found');
  }

  if (room.players.includes(Meteor.userId()!)) {
    return;
  }

  if (room.players.length >= 2) {
    throw new Meteor.Error('room-full', 'Room is full');
  }

  if (room.status !== ROOM_STATUS.WAITING) {
    throw new Meteor.Error('room-not-available', 'Room is not available');
  }

  const newPlayers = [...room.players, Meteor.userId()!];
  const newStatus = newPlayers.length === 2 ? ROOM_STATUS.PLAYING : ROOM_STATUS.WAITING;

  await RoomsCollection.updateAsync(roomId, {
    $set: {
      players: newPlayers,
      status: newStatus,
      updatedAt: new Date(),
    },
  });
};

export const leaveRoom = async (roomId: string): Promise<void> => {
  if (!Meteor.userId()) {
    throw new Meteor.Error('not-authorized', 'You must be logged in to leave a room');
  }

  const room = await RoomsCollection.findOneAsync({ _id: roomId });

  if (!room) {
    throw new Meteor.Error('room-not-found', 'Room not found');
  }

  if (!room.players.includes(Meteor.userId()!)) {
    return;
  }

  const newPlayers = room.players.filter((playerId) => playerId !== Meteor.userId()!);
  const wasPlaying = room.status === ROOM_STATUS.PLAYING;
  const newStatus = getRoomStatusForLeave(room.status, newPlayers.length);
  const remainingPlayerId = wasPlaying && newPlayers.length === 1 ? newPlayers[0] : undefined;
  
  await RoomsCollection.updateAsync(roomId, {
    $set: {
      players: newPlayers,
      status: newStatus,
      winner: remainingPlayerId,
      updatedAt: new Date(),
    },
  });
};

export const removeRoom = async (roomId: string): Promise<void> => {
  if (!Meteor.userId()) {
    throw new Meteor.Error('not-authorized', 'You must be logged in to remove a room');
  }

  const room = await RoomsCollection.findOneAsync({ _id: roomId });

  if (!room) {
    throw new Meteor.Error('room-not-found', 'Room not found');
  }

  if (room.createdBy !== Meteor.userId()) {
    throw new Meteor.Error('not-authorized', 'Only the room creator can remove the room');
  }

  if (room.status === ROOM_STATUS.PLAYING) {
    throw new Meteor.Error('game-active', 'Cannot remove room while game is playing');
  }

  if (room.boardId) {
    await BoardsCollection.removeAsync(room.boardId);
  }

  await RoomsCollection.removeAsync(roomId);
};

Meteor.methods({
  async 'rooms.create'(name: string) {
    return await createRoom(name);
  },
  async 'rooms.connect'(roomId: string) {
    return await connectToRoom(roomId);
  },
  async 'rooms.leave'(roomId: string) {
    return await leaveRoom(roomId);
  },
  async 'rooms.remove'(roomId: string) {
    return await removeRoom(roomId);
  },
});
