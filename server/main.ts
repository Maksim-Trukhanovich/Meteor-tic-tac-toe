import { Meteor } from 'meteor/meteor';
import { RoomsCollection } from '/imports/api/room/rooms';
import { BoardsCollection } from '/imports/api/board/boards';
import { ROOM_STATUS } from '/imports/constants/rooms.constants';
import '/imports/api/room/rooms.methods';
import '/imports/api/board/boards.methods';

Meteor.startup(async () => {
  Meteor.publish("rooms", function () {
    const userId = this.userId;
    if (!userId) {
      return this.ready();
    }

    return RoomsCollection.find({
      $or: [
        { status: ROOM_STATUS.WAITING },
        { players: userId },
      ],
    });
  });

  Meteor.publish("boards", async function () {
    const userId = this.userId;
    if (!userId) {
      return this.ready();
    }

    const userRooms = await RoomsCollection.find({
      $or: [
        { players: userId },
        { createdBy: userId },
        { status: ROOM_STATUS.WAITING },
      ],
    }).fetchAsync();

    const roomIds = userRooms.map((room) => room._id).filter((id): id is string => !!id);

    if (roomIds.length === 0) {
      return this.ready();
    }

    return BoardsCollection.find({
      roomId: { $in: roomIds },
    });
  });
});
