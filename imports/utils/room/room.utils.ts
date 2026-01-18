import { ROOM_STATUS } from '../../constants/rooms.constants';
import type { RoomStatus } from '../../api/room/rooms';

export const getRoomStatusForLeave = (
  currentStatus: RoomStatus,
  playersCount: number
): RoomStatus => {
  if (currentStatus === ROOM_STATUS.FINISHED) {
    return ROOM_STATUS.FINISHED;
  }

  const wasPlaying = currentStatus === ROOM_STATUS.PLAYING;

  if (wasPlaying && playersCount === 1) {
    return ROOM_STATUS.FINISHED;
  }

  return ROOM_STATUS.WAITING;
};
