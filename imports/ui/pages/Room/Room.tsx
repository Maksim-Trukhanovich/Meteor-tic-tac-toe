import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Meteor } from 'meteor/meteor';
import { useTracker, useSubscribe } from 'meteor/react-meteor-data';
import { RoomsCollection } from '../../../api/room/rooms';
import { BoardsCollection } from '../../../api/board/boards';
import { Board } from '../../features/board/Board';
import { RoomInfo } from '../../shared/RoomInfo/RoomInfo';
import { Button } from '../../shared/Button/Button';
import { ROUTES } from '/imports/constants/routes.constants';
import { ROOM_STATUS } from '/imports/constants/rooms.constants';
import { PlayerSymbol } from '/imports/constants/board.constants';

export const Room = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const userId = Meteor.userId();

  const roomsLoading = useSubscribe('rooms');
  const boardsLoading = useSubscribe('boards');

  const room = useTracker(() => RoomsCollection.find({ _id: id }).fetch()[0], [id]);
  const board = useTracker(() => BoardsCollection.find({ roomId: room?._id }).fetch()[0], [room?._id]);

 

  const handleBackToHome = () => {
    if (room?.status === ROOM_STATUS.PLAYING && userId && room?.players.includes(userId)) {
      const confirmLeave = window.confirm(
        'Warning: If you leave now, you will lose the game. Do you want to continue?'
      );
      if (!confirmLeave) {
        return;
      }
    }
    navigate(ROUTES.HOME);
  };

  useEffect(() => {
    if (!id || !userId) {
      return;
    }

    
    Meteor.call('rooms.connect', id, (err: Error | Meteor.Error) => {
        if (err) {
          console.error('Error connecting to room:', err);
        }
    });
    

    return () => {
        Meteor.call('rooms.leave', id, (err: Error | Meteor.Error) => {
          if (err) {
            console.error('Error leaving room:', err);
          }
        });
    };
    
  }, [id, userId]);

  if (roomsLoading() || boardsLoading()) {
    return <div>Loading...</div>;
  }

  if (!room) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Room not found</h1>
        <button
          onClick={handleBackToHome}
          className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const isPlayerInRoom = userId && room.players.includes(userId);
  const playerIndex = userId ? room.players.indexOf(userId) : -1;
  const playerSymbol = playerIndex === 0 ? PlayerSymbol.X : playerIndex === 1 ? PlayerSymbol.O : undefined;
  const isCreator = userId === room.createdBy;

  const handleRemoveRoom = () => {
    if (id && window.confirm('Are you sure you want to remove this room?')) {
      Meteor.call('rooms.remove', id, (err: Error | Meteor.Error) => {
        if (err) {
          alert(err.message || 'Failed to remove room');
        } else {
          navigate(ROUTES.HOME);
        }
      });
    }
  };

  const handleCellClick = (cellIndex: number) => {
    if (!board?._id) {
      return;
    }

    Meteor.call('boards.makeMove', board._id, cellIndex, (err: Error | Meteor.Error) => {
      if (err) {
        alert(err.message || 'Failed to make move');
      }
    });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">{room.name}</h1>

      <div className="mb-6">
        <RoomInfo status={room.status} playersCount={room.players.length} />

        {room.status === ROOM_STATUS.WAITING && room.players.length < 2 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <p className="text-blue-800">
              Waiting for another player to join...
            </p>
          </div>
        )}

        {room.winner && (
          <div className={`mb-4 p-4 rounded-lg ${
            room.winner === 'draw' ? 'bg-gray-100' :
            room.winner === userId ? 'bg-green-100 text-green-800' :
            'bg-red-100 text-red-800'
          }`}>
            <p className="font-bold text-lg">
              {room.winner === 'draw' ? "It's a draw!" :
               room.winner === userId ? 'You won!' : 'You lost!'}
            </p>
          </div>
        )}

        {room.status === ROOM_STATUS.PLAYING && board && (
          <Board
            board={board}
            playerSymbol={playerSymbol}
            isPlayerInRoom={!!isPlayerInRoom}
            onCellClick={handleCellClick}
            winner={room.winner}
          />
        )}
      </div>

      <div className="flex gap-4">
        <Button onClick={handleBackToHome} variant="default">
          Back to Home
        </Button>
        {isCreator && room.status !== ROOM_STATUS.PLAYING && (
          <Button onClick={handleRemoveRoom} variant="danger">
            Remove Room
          </Button>
        )}
      </div>
    </div>
  );
};
