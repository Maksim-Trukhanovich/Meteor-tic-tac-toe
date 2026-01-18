import React from 'react';
import type { RoomStatus } from '../../../api/room/rooms';
import { ROOM_STATUS } from '/imports/constants/rooms.constants';

type RoomInfoProps = {
  status: RoomStatus;
  playersCount: number;
};

export const RoomInfo = ({ status, playersCount }: RoomInfoProps) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow border border-gray-200 mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold">Status:</span>
        <span className={`px-3 py-1 rounded text-sm font-medium ${
          status === ROOM_STATUS.WAITING ? 'bg-yellow-100 text-yellow-800' :
          status === ROOM_STATUS.PLAYING ? 'bg-green-100 text-green-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {status}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <span className="font-semibold">Players:</span>
        <span className="text-gray-600">{playersCount}/2</span>
      </div>
    </div>
  );
};
