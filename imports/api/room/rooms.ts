import { Mongo } from 'meteor/mongo';

export type RoomStatus = 'waiting' | 'playing' | 'finished';

export type Room = {
  _id?: string;
  name: string;
  createdBy: string;
  players: string[];
  status: RoomStatus;
  boardId?: string;
  winner?: string | 'draw';
  createdAt: Date;
  updatedAt: Date;
};

export const RoomsCollection = new Mongo.Collection<Room>('rooms');
